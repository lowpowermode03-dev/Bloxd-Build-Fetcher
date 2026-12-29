# Changed — Bundle Modifications Report (Part 015 / 100)

- **Updated at**: `2026-12-30T01:02 JST`
- **Part**: `15 / 100` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L462-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L462-L466) · [Before (L121-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L121-L129)

```diff
-     });
-     var QZ = "plus",
-       aZ = [10133, 61543, "add"],
-       sZ = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, "2b", sZ]
-     }, fZ.faPlus = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = "2b", fZ.svgPathData = sZ, fZ.aliases = aZ
+     }), bh.capitalize = function(hh) {
+       return hh.charAt(0).toUpperCase() + hh.substr(1)
+     }, bh.clamp = function(hh, bh, Bh) {
+       return Math.min(Math.max(hh, bh), Bh)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L468-L469) · [Before (L131-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L131-L294)

```diff
-   12317: (ZZ, fZ) => {
-     var QZ = "snowflake",
-       aZ = [10052, 10054],
-       sZ = "f2dc",
-       GZ = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [512, 512, aZ, sZ, GZ]
-     }, fZ.e = fZ.b
-   },
-   42183: (ZZ, fZ) => {
-     var QZ = "spade",
-       aZ = [9824],
-       sZ = "f2f4",
-       GZ = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   8573: (hh, bh, Bh) => {
+     var xh = Bh(8578);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L512-L513) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L337-L338)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   8568: (hh, bh, Bh) => {
+     hh.exports = Bh(8573)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L515) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L340)

```diff
-   8567: ZZ => {
+   8578: hh => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L518-L520) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L343-L345)

```diff
-   42942: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
+   10963: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Yh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L522-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L522-L691) · [Before (L347-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L347-L353)

```diff
-     var aZ = QZ(74);
-     const sZ = aZ.useLayoutEffect;
-     const GZ = function(ZZ) {
-       var fZ = (0, aZ.useRef)(ZZ);
-       return sZ((function() {
-         fZ.current = ZZ
-       })), fZ
+     var xh = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function hh(hh, bh) {
+           var Bh = -1;
+           return hh.some((function(hh, xh) {
+             return hh[0] === bh && (Bh = xh, !0)
+           })), Bh
+         }
+         return function() {
+           function bh() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(bh.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (154 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L693-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L693-L721) · [Before (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L355-L357)

```diff
-     var pZ = function(ZZ) {
-       var fZ = GZ(ZZ);
-       (0, aZ.useEffect)((function() {
+ 
+     function Xh(hh) {
+       return Vh ? fh(hh) ? function(hh) {
+         var bh = hh.getBBox();
+         return Kh(0, 0, bh.width, bh.height)
+       }(hh) : th(hh) : Wh
+     }
+ 
+     function Kh(hh, bh, Bh, xh) {
+       return {
+         x: hh,
+         y: bh,
+         width: Bh,
+         height: xh
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L723-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L723-L791) · [Before (L359-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L359-L476)

```diff
-           var QZ;
-           if (null != fZ.current && (QZ = fZ.current(ZZ)), ZZ.defaultPrevented && (ZZ.returnValue = ""), "string" === typeof QZ) return ZZ.returnValue = QZ, QZ
-         };
-         return window.addEventListener("beforeunload", ZZ),
-           function() {
-             window.removeEventListener("beforeunload", ZZ)
-           }
-       }), [])
-     }
-   },
-   42869: ZZ => {
-     var fZ, QZ = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       aZ = /OS X/.test(QZ),
-       sZ = /Opera/.test(QZ),
-       GZ = !/like Gecko/.test(QZ) && !sZ,
-       pZ = ZZ.exports = {
- ... (102 more removed lines; see GitHub link above)
+           var bh = hh.x,
+             Bh = hh.y,
+             xh = hh.width,
+             Vh = hh.height,
+             kh = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             Oh = Object.create(kh.prototype);
+           return nh(Oh, {
+             x: bh,
+             y: Bh,
+             width: xh,
+             height: Vh,
+             top: Bh,
+             right: bh + xh,
+             bottom: Vh + Bh,
+             left: bh
+           }), Oh
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L793-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/158.js#L793-L799) · [Before (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/158.js#L478-L482)

```diff
-     for (fZ = 58; fZ < 65; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
-     for (fZ = 48; fZ < 58; ++fZ) pZ[fZ] = fZ - 48 + "";
-     for (fZ = 65; fZ < 91; ++fZ) pZ[fZ] = String.fromCharCode(fZ);
-     for (fZ = 96; fZ < 106; ++fZ) pZ[fZ] = "<num-" + (fZ - 96) + ">";
-     for (fZ = 112; fZ < 136; ++fZ) pZ[fZ] = "F" + (fZ - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(hh) {
+       ih.prototype[hh] = function() {
+         var bh;
+         return (bh = Ch.get(this))[hh].apply(bh, arguments)
+       }
+     }));
+     const Yh = "undefined" !== typeof kh.ResizeObserver ? kh.ResizeObserver : ih
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/159.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 160];
+ export const ids = [159];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/159.js#L4)

```diff
-   8580: (ZZ, fZ, QZ) => {
+   42101: (hh, bh) => {
+     var Bh = "anchor",
+       xh = [9875],
+       Vh = "f13d",
+       kh = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     bh.c = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.e = bh.c
+   },
+   11265: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
+     });
+     var Bh = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/159.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       d: () => pZ,
-       f: () => GZ
+       c: () => Oh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/159.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/159.js#L9-L17)

```diff
-     var aZ = QZ(1514),
-       sZ = QZ(1957);
-     async function GZ(ZZ, fZ) {
-       try {
-         return await sZ.c.getGame(ZZ, fZ, !0)
-       } catch (QZ) {
-         if ((0, sZ.e)(QZ)) throw QZ;
-         return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
-       }
+     var xh = Bh(52);
+     const Vh = xh.useLayoutEffect;
+     const kh = function(hh) {
+       var bh = (0, xh.useRef)(hh);
+       return Vh((function() {
+         bh.current = hh
+       })), bh
+     };
+     var Oh = function(hh) {
+       var bh = kh(hh);
+       (0, xh.useEffect)((function() {
+         var hh = function(hh) {
+           var Bh;
+           if (null != bh.current && (Bh = bh.current(hh)), hh.defaultPrevented && (hh.returnValue = ""), "string" === typeof Bh) return hh.returnValue = Bh, Bh
+         };
+         return window.addEventListener("beforeunload", hh),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L368-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/159.js#L368-L476) · [Before (L19-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/159.js#L19-L238)

```diff
-     async function pZ(ZZ) {
-       const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === fZ.status || 403 === fZ.status) return null;
-       if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
-       return await fZ.json()
-     }
-   },
-   13607: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       g: () => rZ,
-       i: () => NZ,
- ... (204 more removed lines; see GitHub link above)
+   },
+   42813: hh => {
+     var bh, Bh = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       xh = /OS X/.test(Bh),
+       Vh = /Opera/.test(Bh),
+       kh = !/like Gecko/.test(Bh) && !Vh,
+       Oh = hh.exports = {
+         0: xh ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/159.js#L478-L482) · [Before (L240-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/159.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, CZ.g)(gZ, qZ, QZ, !1),
-           postCookies: oZ
-         },
-         matchedAt: vZ,
-         freshMs: CZ.e
-       }
-     }
+     for (bh = 58; bh < 65; ++bh) Oh[bh] = String.fromCharCode(bh);
+     for (bh = 48; bh < 58; ++bh) Oh[bh] = bh - 48 + "";
+     for (bh = 65; bh < 91; ++bh) Oh[bh] = String.fromCharCode(bh);
+     for (bh = 96; bh < 106; ++bh) Oh[bh] = "<num-" + (bh - 96) + ">";
+     for (bh = 112; bh < 136; ++bh) Oh[bh] = "F" + (bh - 111)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160];
+ export const ids = [160, 161];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8580: (ZZ, fZ, QZ) => {
+   8588: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L10) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L10)

```diff
-       d: () => pZ,
-       f: () => GZ
-     });
-     var aZ = QZ(1514),
-       sZ = QZ(1957);
+       b: () => Oh,
+       e: () => kh
+     });
+     var xh = Bh(1473),
+       Vh = Bh(1965);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L15)

```diff
-         if ((0, sZ.e)(QZ)) throw QZ;
+         if ((0, Vh.f)(Bh)) throw Bh;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L20)

```diff
-       const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
+       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L26)

```diff
-       if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
+       if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L30-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L30-L131) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L30)

```diff
-   44920: (ZZ, fZ, QZ) => {
+   13743: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Wh,
+       g: () => Zh,
+       j: () => Rh,
+       k: () => oh,
+       l: () => Th
+     });
+     var xh = Bh(395),
+       Vh = Bh(1508),
+       kh = Bh(2410);
+     const Oh = 5e3;
+ 
+     function vh(hh) {
+       return hh.code !== xh.j.REQUEST_TO_MATCHMAKING || !0 === hh.debugResult.Zh ? null : void 0 !== hh.debugResult.error ? (0, kh.e)(hh.debugResult.error) ? "unreachable" : null : hh.message === xh.l || hh.message === xh.i ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L135) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L34)

```diff
-     var aZ = QZ(8580);
+     var xh = Bh(8588);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L139-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/160.js#L139-L246) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/160.js#L38-L39)

```diff
-         packKey: async fZ => (await (0, aZ.f)(ZZ, fZ)).customTexturePackKey,
-         fetchPack: aZ.d
+         packKey: async bh => (await (0, xh.e)(hh, bh)).customTexturePackKey,
+         fetchPack: xh.b
+       }
+     }
+   },
+   56029: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       fetchGuestContext: () => Hh,
+       guestJoinTarget: () => lh,
+       guestJoinWithPack: () => fh,
+       guestPackForGame: () => th,
+       invalidateGuestTrafficCode: () => wh
+     });
+     var xh = Bh(1508),
+       Vh = Bh(1473),
+       kh = Bh(1965),
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 166, 205];
+ export const ids = [161];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8610: (ZZ, fZ, QZ) => {
+   8588: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/161.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/161.js#L6)

```diff
-       c: () => gZ,
+       b: () => Oh,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L17) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/161.js#L9-L17)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1909),
-       GZ = QZ(1509),
-       pZ = QZ(116),
-       yZ = QZ(6489),
-       rZ = QZ(1395);
- 
-     function NZ() {
-       return !(0, pZ.isMobile)()
+     var xh = Bh(1473),
+       Vh = Bh(1965);
+     async function kh(hh, bh) {
+       try {
+         return await Vh.c.getGame(hh, bh, !0)
+       } catch (Bh) {
+         if ((0, Vh.f)(Bh)) throw Bh;
+         return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L208-L878` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L39) · [Before (L208-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/161.js#L208-L878)

```diff
-         loading: QZ,
-         error: GZ,
-         setError: pZ,
-         onFiles: async function(QZ) {
-           if (!yZ.current) {
-             yZ.current = !0, sZ(!0), pZ(null);
-             try {
-               await ZZ(await (0, gZ.e)(QZ))
-             } catch (aZ) {
-               aZ instanceof IZ.e ? pZ((0, CZ.h)(fZ, aZ.translationKey, aZ.params)) : (console.error("Failed to load the shader pack", aZ), pZ(fZ("shaderPack:unexpectedError")))
-             } finally {
-               yZ.current = !1, sZ(!1)
-             }
-           }
-         }
-       }
- ... (655 more removed lines; see GitHub link above)
+         packKey: async bh => (await (0, xh.e)(hh, bh)).customTexturePackKey,
+         fetchPack: xh.b
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 294];
+ export const ids = [162, 167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   39908: (ZZ, fZ, QZ) => {
+   8624: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L6)

```diff
-       c: () => pZ
+       d: () => nh,
+       f: () => Rh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L10` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L18) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L10)

```diff
-     var aZ = QZ(74);
-     const sZ = 2e3,
-       GZ = 10;
+     var xh = Bh(52),
+       Vh = Bh(1924),
+       kh = Bh(1467),
+       Oh = Bh(87),
+       vh = Bh(6586),
+       Zh = Bh(1364);
+ 
+     function Rh() {
+       return !(0, Oh.isMobile)()
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L14-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L22-L24) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L14-L19)

```diff
-         waiting: fZ,
-         store: QZ,
-         data: pZ,
-         arrived: yZ,
-         onArrived: rZ,
-         onGaveUp: NZ
+         disabled: bh,
+         openFolderPicker: Bh,
+         onFiles: Oh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L21-L39` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L26-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L26-L48) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L21-L39)

```diff
-       const gZ = (0, aZ.useRef)({
-         arrived: yZ,
-         onArrived: rZ,
-         onGaveUp: NZ
-       });
-       gZ.current = {
-         arrived: yZ,
-         onArrived: rZ,
-         onGaveUp: NZ
-       }, (0, aZ.useEffect)((() => {
-         fZ && gZ.current.arrived(pZ) && gZ.current.onArrived()
-       }), [fZ, pZ]), (0, aZ.useEffect)((() => {
-         if (!fZ) return;
-         let ZZ, aZ = !1,
-           pZ = 0;
-         const yZ = () => {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: nh
+       } = (0, kh.D)(), oh = (0, xh.useRef)(null);
+       return (0, Zh.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Zh.jsx)("input", {
+           ref: oh,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(hh) {
+             const bh = Array.from(hh.target.files);
+             hh.target.value = "", Oh(bh)
+           }
+         }), Rh() && (0, Zh.jsx)(Vh.c, {
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L41-L47` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L50-L52) · [Before (L41-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L41-L47)

```diff
-           rZ = async () => {
-             pZ++, await QZ.refresh(), aZ || gZ.current.arrived(QZ.getState().data) || (pZ >= GZ ? gZ.current.onGaveUp() : yZ())
-           };
-         return yZ(), () => {
-           aZ = !0, clearTimeout(ZZ)
-         }
-       }), [fZ, QZ])
+           children: nh("general:chooseZip")
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L50-L52` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L55-L58) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L50-L52)

```diff
-   39601: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       EverythingMenu: () => bq
+   10869: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       g: () => Zh
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L54-L197` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L60-L62) · [Before (L54-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L54-L197)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92),
-       GZ = QZ(1422),
-       pZ = QZ(1200),
-       yZ = QZ(4573),
-       rZ = QZ(116),
-       NZ = QZ(1509),
-       gZ = QZ(2637),
-       IZ = QZ(7392),
-       CZ = QZ(1853),
-       KZ = QZ(20),
-       vZ = QZ(1364),
-       uZ = QZ(1381),
-       qZ = QZ(1900),
-       zZ = QZ(481),
-       hZ = QZ(472),
- ... (128 more removed lines; see GitHub link above)
+     var xh = Bh(1835),
+       Vh = Bh(8606),
+       kh = Bh(1364);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L199-L482` → after: `L64-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L64-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L64-L70) · [Before (L199-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L199-L482)

```diff
-         stringLength: 200,
-         userAgentLength: 500,
-         routeLength: 300,
-         breakStateLength: 500,
-         deviceLines: 12,
-         deviceLineLength: 200,
-         recentErrors: 20,
-         recentErrorMessageLength: 300,
-         recentErrorFieldLength: 100
-       },
-       ff = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
-     var Qf = QZ(39610),
-       af = QZ(459),
-       sf = QZ(1532),
-       Gf = QZ(1514),
-       pf = QZ(1428);
- ... (268 more removed lines; see GitHub link above)
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L516-L520` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L74-L76) · [Before (L516-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L516-L520)

```diff
-         kind: QZ,
-         category: aZ,
-         severity: sZ,
-         text: GZ,
-         files: pZ
+         diagnostics: bh,
+         more: Bh = 0,
+         t: xh
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L522-L601` → after: `L78-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L78-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L78-L102) · [Before (L522-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L522-L601)

```diff
-       if (!(QZ in xZ)) return "invalid";
-       if (!xZ[QZ].includes(aZ)) return "badCategory";
-       if (! function(ZZ, fZ) {
-           return void 0 === fZ || null === fZ ? "bug" !== ZZ : wZ.includes(fZ)
-         }(QZ, sZ)) return "badSeverity";
-       if (GZ.length < fZ.minTextLength) return "textTooShort";
-       if (GZ.length > fZ.maxTextLength) return "textTooLong";
-       if (pZ.length > fZ.maxFiles) return "tooManyAttachments";
-       for (const yZ of pZ) {
-         if (!fZ.contentTypes.includes(yZ.type)) return "attachmentTypeNotAllowed";
-         if (yZ.size < 1) return "invalid";
-         if (yZ.size > fZ.maxFileBytes) return "attachmentTooLarge"
-       }
-       return null
-     }
-     async function GQ(ZZ, fZ) {
- ... (64 more removed lines; see GitHub link above)
+       return (0, kh.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [bh.map(((hh, bh) => {
+           const Bh = (0, Vh.c)(hh),
+             vh = function(hh, bh) {
+               const Bh = (0, Vh.b)(null !== hh && void 0 !== hh ? hh : []);
+               if (0 === Bh.length) return null;
+               return Bh.map((hh => hh.map((hh => bh(Oh[hh]))).join(", "))).join("; ")
+             }(hh.variants, xh);
+           return (0, kh.jsxs)("li", {
+             children: [Bh && (0, kh.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Bh
+             }), hh.message, vh && (0, kh.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: xh("shaderPack:onlyIn", {
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L691` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L108-L111) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L691)

```diff
-         setApplySettingsCallback: fZ
+         className: bh,
+         label: Bh,
+         diagnostics: Vh,
+         t: Oh
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L693-L712` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L113) · [Before (L693-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L693-L712)

```diff
-       const {
-         clientEscMenuOptions: QZ
-       } = (0, KZ.p)(["clientEscMenuOptions"]), [sZ, GZ] = (0, aZ.useState)(!1), [pZ, yZ] = (0, aZ.useState)(!1), [rZ, NZ] = (0, aZ.useState)(6400), [gZ, IZ] = (0, aZ.useState)(3600), [CZ, vZ] = (0, aZ.useState)(!1), [uZ, qZ] = (0, aZ.useState)(!1);
- 
-       function zZ(ZZ) {
-         const fZ = "screenshot" === ZZ ? yZ : GZ;
-         fZ(!0);
-         const QZ = CZ ? "normals" : uZ ? "depth" : null;
-         hQ.devTools.downloadScene(ZZ, {
-           width: rZ,
-           height: gZ,
-           colouring: QZ
-         }).catch((ZZ => {
-           console.error("Couldn't download the scene", ZZ)
-         })).finally((() => {
-           fZ(!1)
- ... (4 more removed lines; see GitHub link above)
+       return 0 === Vh.length ? null : (0, kh.jsxs)(kh.Fragment, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L714-L766` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L115) · [Before (L714-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L714-L766)

```diff
-           className: "SettingBox",
-           children: [(0, nQ.jsx)("div", {
-             className: "SettingLabel",
-             children: "Console logs"
-           }), (0, nQ.jsx)(CQ.d, {
-             onClick: oQ.i,
-             children: "Open Console"
-           })]
-         }), (0, nQ.jsx)(zQ.b, {
-           label: "Disable Ambient Occlusion",
-           checked: QZ.disableAmbientOcclusion,
-           onClick: ZZ => {
-             KZ.e.setClientEscMenuOptions({
-               disableAmbientOcclusion: ZZ
-             }), fZ(zQ.i)
-           },
- ... (37 more removed lines; see GitHub link above)
+           className: bh,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L768-L862` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L117-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L117-L121) · [Before (L768-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L768-L862)

```diff
-             label: "Apply normal-based coloring",
-             checked: CZ,
-             onClick: ZZ => {
-               vZ(ZZ), ZZ && qZ(!1)
-             },
-             circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
-           }), (0, nQ.jsx)(zQ.b, {
-             label: "Apply depth-based coloring",
-             checked: uZ,
-             onClick: ZZ => {
-               qZ(ZZ), ZZ && vZ(!1)
-             },
-             circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
-           }), (0, nQ.jsxs)("div", {
-             className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
-             children: [(0, nQ.jsx)("div", {
- ... (79 more removed lines; see GitHub link above)
+             name: "triangle-exclamation"
+           }), " ", Oh(Bh)]
+         }), (0, kh.jsx)(vh, {
+           diagnostics: Vh,
+           t: Oh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L866-L881` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L125-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L125-L142) · [Before (L866-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L866-L881)

```diff
-     var EQ = QZ(4807),
-       tQ = QZ(2858),
-       iQ = QZ(2994),
-       HQ = QZ(39498),
-       PQ = QZ(1957),
-       UQ = QZ(167),
-       kQ = QZ(437),
-       VQ = QZ(4438),
-       DQ = QZ(2798),
-       YQ = QZ(7212),
-       OQ = QZ(1540),
-       FQ = QZ(5113),
-       TQ = QZ(1782),
-       RQ = QZ(4988),
-       mQ = QZ(5662),
-       lQ = QZ(5577);
+   },
+   10871: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => th,
+       d: () => fh
+     });
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(8563),
+       vh = Bh(1937),
+       Zh = Bh(1835),
+       Rh = Bh(1467),
+       nh = Bh(10877),
+       oh = Bh(6666),
+       Wh = Bh(8606),
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L885` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L146-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L146-L149) · [Before (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L885)

```diff
-         preview: fZ
+         busy: bh,
+         disabled: Bh,
+         onFiles: xh,
+         footer: Vh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L889-L1321` → after: `L153-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L153-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L153-L163) · [Before (L889-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L889-L1321)

```diff
-       } = (0, NZ.J)(), aZ = (0, mQ.c)().retiredRankRefundTextKey, sZ = (0, lQ.k)(fZ, aZ), GZ = fZ.premiumCurrency.toLocaleString();
-       return (0, nQ.jsx)(nQ.Fragment, {
-         children: QZ(aZ, {
-           time: sZ,
-           amount: GZ,
-           superFriendLimit: (0, OQ.b)([kQ.q.rank]),
-           friendLimit: (0, OQ.b)([])
-         })
-       })
-     }
- 
-     function wQ(ZZ, fZ) {
-       TQ.NotificationProvider.showAlertPopup({
-         title: ZZ,
-         textOpts: fZ,
-         confirmText: "general:ok",
- ... (417 more removed lines; see GitHub link above)
+       } = (0, Rh.D)(), {
+         getRootProps: oh,
+         getInputProps: Wh,
+         isDragActive: th,
+         open: fh
+       } = (0, Oh.b)({
+         onDrop: xh,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Bh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1324-L1582` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L166-L170) · [Before (L1324-L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1324-L1582)

```diff
-         className: "DeleteAccountSubtitle",
-         children: [QZ(fZ.message, {
-           date: sZ(fZ.erasesAt),
-           until: sZ(fZ.keptUntil),
-           reviewDate: sZ(fZ.reviewAt)
-         }), (0, nQ.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: QZ("auth:accountDeletionFooter")
-         })]
-       })
-     }
-     var ps = QZ(7708);
- 
-     function ys() {
-       const {
-         userContext: ZZ,
- ... (243 more removed lines; see GitHub link above)
+         ...oh({
+           className: kh()("ShaderPackDropZone", {
+             ActiveDrag: th,
+             Disabled: Bh
+           })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1584-L1640` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L172-L175) · [Before (L1584-L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1584-L1640)

```diff
-         VZ = vZ !== pf.NULL_USER_CONTEXT && !vZ.isLoggedIn() && 0 !== (null === kZ || void 0 === kZ ? void 0 : kZ.length),
-         [DZ, YZ] = (0, aZ.useState)([]),
-         [OZ, FZ] = (0, aZ.useState)(!1),
-         TZ = vZ.playerHasRank("youtuber"),
-         RZ = (0, aZ.useCallback)((() => PQ.c.getPlayerProfile(vZ, {
-           lowerCaseName: vZ.getPlayerName().toLowerCase()
-         }).then((ZZ => {
-           YZ(ZZ.socialLinks)
-         })).catch((ZZ => {
-           console.error("Failed to refresh social links", ZZ)
-         }))), [vZ]);
-       (0, aZ.useEffect)((() => {
-         const ZZ = setInterval(CZ, 1e3);
-         return () => {
-           clearInterval(ZZ)
-         }
- ... (41 more removed lines; see GitHub link above)
+         children: [(0, Hh.jsx)("input", {
+           ...Wh({
+             webkitdirectory: "true"
+           })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1642-L1709` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L177-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L177-L178) · [Before (L1642-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1642-L1709)

```diff
-           ref: UZ,
-           className: Aa()("AccountSettingsLockable", {
-             AccountSettingsLocked: QZ
-           }),
-           "data-pad-ignore": QZ || void 0,
-           children: [!QZ && (0, nQ.jsxs)("div", {
-             className: "SettingBox SetAccountNameDiv SmallTextLight",
-             children: [mZ, (0, nQ.jsx)(HQ.c, {})]
-           }), (0, nQ.jsx)(zQ.b, {
-             label: (() => {
-               if ((0, OQ.l)(yZ)) {
-                 const ZZ = (0, NZ.r)(pZ.code, "general:timeLeft"),
-                   fZ = (0, UQ.W)(ZZ, Date.now(), yZ + OQ.i);
-                 return `${sZ("settingsMenu:hideSocialLocation")} (${sZ("general:timeLeft",{time:fZ})})`
-               }
-               return sZ("settingsMenu:hideSocialLocation")
- ... (52 more removed lines; see GitHub link above)
+           className: "ShaderPackDropZoneBody",
+           children: [bh && (0, Hh.jsx)(vh.c, {}), !bh && (0, Hh.jsxs)(Hh.Fragment, {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1711-L1713` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L180-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L180-L182) · [Before (L1711-L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1711-L1713)

```diff
-               className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
-               children: (0, nQ.jsx)(VQ.d, {
-                 tierId: oZ.id
+               className: "ShaderPackDropZoneIcon",
+               children: (0, Hh.jsx)(Zh.b, {
+                 name: "up-from-bracket"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1715-L1762` → after: `L184-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L184-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L184-L190) · [Before (L1715-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1715-L1762)

```diff
-             }), null !== eZ && (0, nQ.jsx)(YQ.b, {
-               className: "AccountSettingsHyperRankRetired SmallTextBold",
-               until: eZ,
-               timeLeft: MZ ? XZ : void 0
-             }), (0, nQ.jsxs)("div", {
-               className: "AccountSettingsHyperRankProlongContainer",
-               children: [(0, nQ.jsxs)(CQ.k, {
-                 className: "AccountSettingsHyperRankProlong",
-                 onClick: () => {
-                   (0, Ia.t)({
-                     mode: "self",
-                     source: "accountSettings",
-                     openItem: "superRank"
-                   })
-                 },
-                 children: [(0, nQ.jsx)(VQ.g, {}), sZ(null !== eZ ? "store:upgradeToHyperRank" : cZ.getKey)]
- ... (32 more removed lines; see GitHub link above)
+             }), (0, Hh.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: nh((0, Th.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, Hh.jsx)(Th.d, {
+               disabled: Bh,
+               openFolderPicker: fh,
+               onFiles: xh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1967-L1985` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L193-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L193-L196) · [Before (L1967-L1985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1967-L1985)

```diff
-         }), (0, nQ.jsx)(zQ.b, {
-           label: QZ("settingsMenu:legacyNavigationBar"),
-           checked: sZ.legacyNavigationBar,
-           onClick: ZZ => {
-             KZ.e.setClientEscMenuOptions({
-               legacyNavigationBar: ZZ
-             })
-           },
-           circleInfoText: QZ("settingsMenu:legacyNavigationBarInfo")
-         }), (0, nQ.jsx)(zQ.b, {
-           label: QZ("newHud:setting"),
-           checked: sZ.experimentalNewHud,
-           onClick: ZZ => {
-             KZ.e.setClientEscMenuOptions({
-               experimentalNewHud: ZZ
-             }), (0, iZ.reportAnalyticsClick)({
- ... (3 more removed lines; see GitHub link above)
+         }), Vh && (0, Hh.jsx)("div", {
+           className: "ShaderPackDropZoneFooter",
+           onDrop: hh => {
+             hh.preventDefault()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L1987` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L198) · [Before (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L1987)

```diff
-           circleInfoText: QZ("newHud:settingInfo")
+           children: Vh
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16946-L16956` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L205-L206) · [Before (L16946-L16956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16946-L16956)

```diff
-         threshold: rZ,
-         suffix: NZ
-       } = aZ[aZ.length - yZ / 3], gZ = sZ / rZ, IZ = Number(1000n * (sZ % rZ) / rZ), CZ = Number(gZ) + IZ / 1e3;
-       let KZ;
-       return KZ = CZ >= 100 ? Math.floor(CZ).toString() : CZ >= 10 ? CZ.toFixed(1).replace(/\.0$/, "") : CZ.toFixed(2).replace(/\.?0+$/, ""), `${GZ}${KZ}${NZ}`
-     }
-     const GZ = aZ.map((ZZ => {
-       let {
-         threshold: fZ,
-         suffix: QZ
-       } = ZZ;
+         t: bh
+       } = (0, Rh.D)(), [Bh, Vh] = (0, xh.useState)(!1), [kh, Oh] = (0, xh.useState)(null), vh = (0, xh.useRef)(!1);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16958-L16973` → after: `L208-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L208-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L208-L221) · [Before (L16958-L16973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16958-L16973)

```diff
-         threshold: Number(fZ),
-         suffix: QZ
-       }
-     })).filter((ZZ => {
-       let {
-         threshold: fZ
-       } = ZZ;
-       return Number.isFinite(fZ)
-     }));
- 
-     function pZ(ZZ) {
-       const fZ = Math.abs(ZZ),
-         QZ = ZZ < 0 ? "-" : "";
-       for (const {
-           threshold: aZ,
-           suffix: sZ
+         loading: Bh,
+         error: kh,
+         setError: Oh,
+         onFiles: async function(Bh) {
+           if (!vh.current) {
+             vh.current = !0, Vh(!0), Oh(null);
+             try {
+               await hh(await (0, nh.b)(Bh))
+             } catch (xh) {
+               xh instanceof oh.e ? Oh((0, Wh.e)(bh, xh.translationKey, xh.params)) : (console.error("Failed to load the shader pack", xh), Oh(bh("shaderPack:unexpectedError")))
+             } finally {
+               vh.current = !1, Vh(!1)
+             }
+           }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16975-L16981` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L223) · [Before (L16975-L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16975-L16981)

```diff
-         of GZ)
-         if (fZ >= aZ) {
-           const ZZ = fZ / aZ;
-           if (ZZ >= 1e3) return `${QZ}${fZ.toExponential(2).replace("e+","e")}`;
-           let GZ;
-           return GZ = ZZ >= 100 ? Math.floor(ZZ).toString() : ZZ >= 10 ? ZZ.toFixed(1).replace(/\.0$/, "") : ZZ.toFixed(2).replace(/\.?0+$/, ""), `${QZ}${GZ}${sZ}`
-         } return `${QZ}${fZ}`
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16984` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L226) · [Before (L16984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16984)

```diff
-   39603: (ZZ, fZ, QZ) => {
+   8606: (hh, bh, Bh) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16986` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L228-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L228-L230) · [Before (L16986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16986)

```diff
-       d: () => sZ
+       b: () => vh,
+       c: () => Oh,
+       e: () => kh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16988` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L232-L233) · [Before (L16988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16988)

```diff
-     var aZ = QZ(913);
+     var xh = Bh(8612);
+     const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L16990-L16991` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L235-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L235-L239) · [Before (L16990-L16991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L16990-L16991)

```diff
-     function sZ(ZZ) {
-       return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
+     function kh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const xh = {};
+       for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
+       return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17011-L17012` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L243) · [Before (L17011-L17012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17011-L17012)

```diff
-       var fZ;
-       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
+       return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17016` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L247-L250) · [Before (L17016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17016)

```diff
-       return NZ.has(ZZ)
+       const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
+       if (0 === bh.size) return [];
+       const Bh = nh([...bh.values()]);
+       return 0 === Bh[0].length ? [] : Bh
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17020` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L254) · [Before (L17020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17020)

```diff
-       return gZ(ZZ) || IZ(ZZ)
+       return Vh.map((bh => bh(hh)))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17022` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L256) · [Before (L17022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17022)

```diff
-     const KZ = ["SuperGem", "MemberCore"];
+     const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17025-L17030` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L259-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L259-L269) · [Before (L17025-L17030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17025-L17030)

```diff
-       return KZ.includes(ZZ)
-     }
-     let uZ = null;
- 
-     function qZ() {
-       return null === uZ && (sZ.d.finish(), uZ = Object.keys(sZ.e).filter(gZ).sort(((ZZ, fZ) => Number(void 0 === sZ.e[ZZ].type) - Number(void 0 === sZ.e[fZ].type)))), uZ
+       const bh = Vh.map((bh => new Set(hh.map(bh)))),
+         Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
+         xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
+       if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
+       let kh = null;
+       for (let Oh = 0; Oh < Vh.length; Oh++) {
+         if (1 === bh[Oh].size) continue;
+         const Bh = oh(hh, Vh[Oh]).flatMap(nh);
+         (null === kh || Bh.length < kh.length) && (kh = Bh)
+       }
+       return kh
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17033-L17035` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L272-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L272-L279) · [Before (L17033-L17035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17033-L17035)

```diff
-     function zZ(ZZ) {
-       var fZ, QZ;
-       return ("GrayscaleArmour" === (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.type) || Object.hasOwn(GZ.e, ZZ)) && null !== (QZ = (0, GZ.i)(ZZ)) && void 0 !== QZ ? QZ : null
+     function oh(hh, bh) {
+       const Bh = new Map;
+       for (const Vh of hh) {
+         var xh;
+         const hh = bh(Vh);
+         Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
+       }
+       return [...Bh.values()]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17038` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L282) · [Before (L17038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17038)

```diff
-   39803: (ZZ, fZ, QZ) => {
+   10928: (hh, bh, Bh) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17040-L17043` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L284) · [Before (L17040-L17043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17040-L17043)

```diff
-       e: () => IZ,
-       g: () => pZ,
-       h: () => NZ,
-       l: () => rZ
+       e: () => Wh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17045-L17179` → after: `L286-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L286-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L286-L293) · [Before (L17045-L17179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17045-L17179)

```diff
-     var aZ = QZ(167);
-     const sZ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       GZ = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (119 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(10820),
+       kh = Bh(1467),
+       Oh = Bh(10815),
+       vh = Bh(1364);
+     const Zh = "\ue000",
+       Rh = "\ue001",
+       nh = new RegExp(`([${Zh}${Rh}])`);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17182` → after: `L296-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L296-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L296-L306) · [Before (L17182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17182)

```diff
-       return sZ.includes(ZZ)
+       let {
+         href: bh,
+         text: Bh
+       } = hh;
+       return (0, vh.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: bh,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Bh
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17186-L17187` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L310-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L310-L330) · [Before (L17186-L17187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17186-L17187)

```diff
-       var fZ;
-       return !0 === (null === ZZ || void 0 === ZZ || null === (fZ = ZZ.customAttributes) || void 0 === fZ ? void 0 : fZ.cannotEnchant)
+       let {
+         className: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), Wh = Bh("shaderPackListing:bloxdhubHelp", {
+         site: Zh,
+         docs: Rh
+       }).split(nh);
+       return (0, vh.jsx)("p", {
+         className: bh,
+         children: Wh.map(((hh, bh) => hh === Zh ? (0, vh.jsx)(oh, {
+           href: Vh.f,
+           text: Vh.d
+         }, bh) : hh === Rh ? (0, vh.jsx)(oh, {
+           href: Oh.c,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17191-L17198` → after: `L356-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L356-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L356-L405) · [Before (L17191-L17198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17191-L17198)

```diff
-       const fZ = Math.sin(ZZ / 80),
-         QZ = ZZ => {
-           if (ZZ <= 0) return 0;
-           if (ZZ > 1) return 1;
-           let fZ = 0;
-           const QZ = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let aZ = 0; aZ < QZ.length; aZ++) {
-             fZ += (aZ % 2 === 0 ? 1 : -1) * QZ[aZ] * Math.pow(ZZ, 2 + aZ) / (2 + aZ)
+       var bh, Bh, oh;
+       let {
+         existing: wh,
+         onPublished: Ch
+       } = hh;
+       const {
+         t: ih
+       } = (0, Hh.D)(), {
+         userContext: Yh,
+         isUserContextUpdating: Qh
+       } = (0, nh.e)(), [Lh, ph] = (0, xh.useState)(null), [dh, Ih] = (0, xh.useState)(0), [Jh, Sh] = (0, xh.useState)(null !== (bh = null === wh || void 0 === wh ? void 0 : wh.name) && void 0 !== bh ? bh : ""), ah = (0, xh.useRef)(Jh), Nh = (0, xh.useRef)(""), gh = hh => {
+         ah.current = hh, Sh(hh)
+       }, [Fh, sh] = (0, xh.useState)(null !== (Bh = null === wh || void 0 === wh ? void 0 : wh.description) && void 0 !== Bh ? Bh : ""), qh = (0, xh.useRef)(Fh), zh = (0, xh.useRef)(""), ch = hh => {
+         qh.current = hh, sh(hh)
+       }, [Dh, jh] = (0, xh.useState)(!1), {
+         loading: eh,
+ ... (34 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17200-L17217` → after: `L407-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L407-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L407-L494) · [Before (L17200-L17217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17200-L17217)

```diff
-           return 72 * fZ
-         },
-         aZ = .3 - .78 * fZ,
-         sZ = .5 - .78 * fZ,
-         GZ = .6 - .7 * fZ,
-         pZ = .8 - .6 * fZ;
-       let yZ = QZ(aZ),
-         rZ = QZ(sZ) - yZ,
-         NZ = QZ(GZ) - rZ - yZ,
-         gZ = QZ(pZ) - NZ - rZ - yZ;
-       aZ < .041 && (rZ /= 1 - yZ, NZ /= 1 - yZ, gZ /= 1 - yZ, yZ = 0), sZ < .041 && (yZ /= 1 - rZ, NZ /= 1 - rZ, gZ /= 1 - rZ, rZ = 0), GZ < .041 && (yZ /= 1 - NZ, rZ /= 1 - NZ, gZ /= 1 - NZ, NZ = 0), pZ < .041 && (yZ /= 1 - gZ, rZ /= 1 - gZ, NZ /= 1 - gZ, gZ = 0);
-       return {
-         commonProb: yZ,
-         uncommonProb: rZ,
-         rareProb: NZ,
-         epicProb: gZ,
- ... (2 more removed lines; see GitHub link above)
+         }), Lh && (0, mh.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, mh.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: Lh.pack.manifest.name
+           }), (0, mh.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [ih("shaderPackListing:sizeValue", {
+               kilobytes: String((0, Xh.O)(Lh.sourceBytes))
+             }), " \xb7", " ", ih("shaderPackListing:filesValue", {
+               files: String(Lh.pack.files.length)
+             })]
+           }), (0, mh.jsx)(lh, {
+             picked: Lh
+           })]
+         }), !wh && (0, mh.jsxs)(mh.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17220` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L497-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L497-L501) · [Before (L17220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17220)

```diff
-     function IZ(ZZ, fZ) {
+     function lh(hh) {
+       var bh;
+       let {
+         picked: Bh
+       } = hh;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17222-L17227` → after: `L503-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L503-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L503-L533) · [Before (L17222-L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17222-L17227)

```diff
-         min: QZ,
-         max: sZ
-       } = yZ[ZZ][fZ], GZ = aZ.d.sampleUniformIntDistribution(QZ, sZ, "includeMax");
-       return {
-         ...gZ(GZ),
-         level: GZ
+         t: xh
+       } = (0, Hh.D)(), {
+         validation: Vh
+       } = Bh;
+       if (null === Vh) return (0, mh.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: xh("shaderPackListing:publishUnchecked")
+       });
+       if (!Vh.ok) {
+         const {
+           forWarnings: hh,
+           errors: bh,
+           warnings: Bh
+         } = (0, fh.d)(Vh);
+         return (0, mh.jsxs)(mh.Fragment, {
+           children: [(0, mh.jsxs)("div", {
+ ... (15 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17231` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L555) · [Before (L17231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17231)

```diff
-   10251: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17233-L17234` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L557-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L557-L559) · [Before (L17233-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17233-L17234)

```diff
-       e: () => aZ,
-       h: () => sZ
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17236-L17237` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L561-L565) · [Before (L17236-L17237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17236-L17237)

```diff
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+     var xh = Bh(8616);
+     const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
+       strict: hh,
+       program: bh
+     })))))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17239` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L567) · [Before (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17239)

```diff
-   10380: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17242-L17250` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L570) · [Before (L17242-L17250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17242-L17250)

```diff
-       g: () => GZ
-     });
-     var aZ = QZ(10310);
-     const sZ = "Air",
-       GZ = Object.freeze(new aZ.f(sZ, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
-   },
-   39965: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ
+       shaderPackTextures: () => vh
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17252` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L572-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L572-L590) · [Before (L17252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17252)

```diff
-     const aZ = 10
+     var xh = Bh(8616);
+     let Vh = null,
+       kh = null;
+ 
+     function Oh() {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: bh,
+           textureNameToIndex: Bh,
+           textureAnimationData: kh
+         } = hh;
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+       })), kh
+     }
+ 
+     function vh() {
+ ... (3 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17254` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L592) · [Before (L17254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17254)

```diff
-   39613: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17273-L17277` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L596) · [Before (L17273-L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17273-L17277)

```diff
-       i: () => yZ,
-       k: () => pZ,
-       m: () => gZ,
-       n: () => NZ,
-       r: () => IZ
+       i: () => oh
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17279-L17286` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L598-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L598-L604) · [Before (L17279-L17286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17279-L17286)

```diff
-     var aZ = QZ(39613);
-     const sZ = "/v1/part",
-       GZ = "/v1/finish",
-       pZ = "/v1/release",
-       yZ = "/v1/relay",
-       rZ = aZ.d,
-       NZ = 6e4,
-       gZ = 15e3;
+     var xh = Bh(6306),
+       Vh = Bh(10911),
+       kh = Bh(10913),
+       Oh = Bh(10894),
+       vh = Bh(765);
+     const Zh = 100,
+       Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17289` → after: `L607-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L607-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L607-L697) · [Before (L17289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17289)

```diff
-       return Math.ceil(ZZ / 16384 * 1e3)
+       var bh;
+       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
+         xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
+       return xh ? {
+         forWarnings: xh,
+         errors: Bh,
+         warnings: []
+       } : {
+         forWarnings: xh,
+         errors: hh.errors,
+         warnings: Bh
+       }
+     }
+ 
+     function oh(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
+ ... (75 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17292-L17293` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L700) · [Before (L17292-L17293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17292-L17293)

```diff
-   39957: () => {},
-   8604: (ZZ, fZ, QZ) => {
+   8616: (hh, bh, Bh) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17295-L17296` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L702-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L702-L704) · [Before (L17295-L17296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17295-L17296)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       b: () => vh,
+       d: () => Oh,
+       g: () => xh,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17298-L17300` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L706-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L706-L708) · [Before (L17298-L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17298-L17300)

```diff
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
+       k: () => oh,
+       n: () => Vh,
+       o: () => kh,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17302-L17304` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L710-L711) · [Before (L17302-L17304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17302-L17304)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17323` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L730) · [Before (L17323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17323)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17332` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L739) · [Before (L17332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17332)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17340` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L747) · [Before (L17340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17340)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17343` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L750) · [Before (L17343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17343)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17368-L17371` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L775-L778) · [Before (L17368-L17371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17368-L17371)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
+       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
+       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
+       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L17404` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/162.js#L811) · [Before (L17404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/162.js#L17404)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 166, 205];
+ export const ids = [163, 296];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   39877: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L16345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L16345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L16345) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       e: () => aZ.h,
+       d: () => Oh
+     });
+     var xh = Bh(52);
+     const Vh = 2e3,
+       kh = 10;
+ 
+     function Oh(hh) {
+       let {
+         waiting: bh,
+         store: Bh,
+         data: Oh,
+         arrived: vh,
+         onArrived: Zh,
+         onGaveUp: Rh
+       } = hh;
+       const nh = (0, xh.useRef)({
+ ... (16324 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8` → after: `L16347-L16463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16347-L16463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16347-L16463) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L8)

```diff
-       k: () => aZ.q
+       j: () => vh,
+       l: () => oh,
+       o: () => Rh,
+       p: () => Oh,
+       r: () => th,
+       v: () => fh,
+       w: () => mh,
+       x: () => Th
+     });
+     var xh = Bh(133);
+     const Vh = "bedwarsHud:",
+       kh = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function Oh(hh) {
+       if ("" !== hh) return {
+         "--team": (0, xh.F)(hh),
+ ... (101 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L10` → after: `L16465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16465) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L10)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16` → after: `L16471-L16484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16471-L16484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16471-L16484) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L16)

```diff
-   44397: (ZZ, fZ, QZ) => {
+   10922: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Vh,
+       e: () => kh
+     });
+     var xh = Bh(34);
+     const Vh = "shaderPack";
+     async function kh() {
+       var hh;
+       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+     }
+   },
+   39456: (hh, bh, Bh) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L19` → after: `L16487-L16489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16487-L16489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16487-L16489) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L19)

```diff
-       installListedShaderPack: () => CZ
+       d: () => Rh,
+       e: () => th,
+       h: () => Hh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L21-L39` → after: `L16491-L16527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16491-L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16491-L16527) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L21-L39)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(8604),
-       GZ = QZ(1514),
-       pZ = QZ(10843),
-       yZ = QZ(8598),
-       rZ = QZ(6251),
-       NZ = QZ(6261),
-       gZ = QZ(10893),
-       IZ = QZ(10875);
-     async function CZ(ZZ) {
-       const fZ = await (0, pZ.loadPageShaderPackCompiler)();
-       if (null === fZ) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const QZ = await KZ(ZZ, fZ);
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(395),
+       Vh = Bh(1535),
+       kh = Bh(1473),
+       Oh = Bh(1391),
+       vh = Bh(2372);
+     const Zh = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function Rh(hh) {
+       return Zh[hh]
+     }
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L43-L89` → after: `L16538-L16563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16538-L16563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16538-L16563) · [Before (L43-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L43-L89)

```diff
-       const QZ = await async function(ZZ) {
-         let {
-           packId: fZ,
-           sourceHash: QZ
-         } = ZZ;
-         try {
-           const ZZ = await fetch(`${GZ.clientSideServerUrls.s3Url}/${(0,aZ.P)(fZ,QZ)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ZZ.ok) return console.error(`Failed to download shader pack ${fZ} (${ZZ.status})`), null;
-           const sZ = await ZZ.json();
-           return "object" !== typeof sZ || null === sZ ? (console.error(`Shader pack ${fZ}'s source isn't an object`), null) : sZ
-         } catch (sZ) {
-           return console.error(`Failed to download shader pack ${fZ}`, sZ), null
- ... (31 more removed lines; see GitHub link above)
+       const Bh = await oh(hh, "/index/name/update", {
+         name: bh
+       });
+       return Wh(Bh) ? Bh : "err" in Bh ? Th(Bh.err) : Bh.nameExists ? {
+         outcome: "taken"
+       } : (hh.setPlayerName(bh), {
+         outcome: "changed",
+         name: bh
+       })
+     }
+ 
+     function fh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const xh = 1 === bh ? 1 : 10 ** (bh - 1),
+         kh = String(xh + Math.floor(Bh() * (10 ** bh - xh)));
+       return `${hh.slice(0,Vh.h-bh)}${kh}`
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L91-L95` → after: `L16565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16565) · [Before (L91-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
-           packId: ZZ.packId,
-           sourceHash: ZZ.sourceHash
-         })
+         outcome: "taken"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L99` → after: `L16569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16569) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L99)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   39667: (hh, bh, Bh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L102` → after: `L16572-L16573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16572-L16573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16572-L16573) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L102)

```diff
-       shaderPackTextures: () => yZ
+       g: () => kh,
+       k: () => Oh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L104-L106` → after: `L16575-L16604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16575-L16604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16575-L16604) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L104-L106)

```diff
-     var aZ = QZ(8604);
-     let sZ = null,
-       GZ = null;
+     var xh = Bh(39549);
+     let Vh = null;
+ 
+     function kh(hh) {
+       Vh = null === hh ? null : {
+         ...hh
+       }
+     }
+ 
+     function Oh(hh) {
+       return null === Vh ? hh : {
+         horizontal: Math.min(hh.horizontal, Vh.horizontal),
+         vertical: Math.min(hh.vertical, Vh.vertical)
+       }
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L109-L116` → after: `L16607-L16608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16607-L16608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16607-L16608) · [Before (L109-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L109-L116)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: fZ,
-           textureNameToIndex: QZ,
-           textureAnimationData: GZ
-         } = ZZ;
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
-       })), GZ
+       var hh;
+       return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L120` → after: `L16612-L16628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16612-L16628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16612-L16628) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L120)

```diff
-       if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       var hh;
+       return null !== (hh = function() {
+         const hh = new URLSearchParams(window.location.search).get(kh),
+           bh = null === hh || "" === hh ? NaN : Number(hh);
+         return Number.isFinite(bh) && bh >= 0 ? Math.min(bh, Oh) : null
+       }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
+     }
+   },
+   10281: (hh, bh, Bh) => {
+     function xh(hh) {
+       let bh = kh[hh];
+       const Bh = hh.split(" ");
+       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
+         const hh = Bh.join(" "),
+           xh = Vh[hh];
+         xh && (bh = xh)
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L124` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16825) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L124)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10503: (hh, bh, Bh) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L127-L128` → after: `L16828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16828) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L127-L128)

```diff
-       e: () => KZ,
-       i: () => IZ
+       h: () => Oh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L130-L136` → after: `L16830-L17010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R16830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L16830-L17010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L16830-L17010) · [Before (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L130-L136)

```diff
-     var aZ = QZ(6268),
-       sZ = QZ(10884),
-       GZ = QZ(10893),
-       pZ = QZ(10859),
-       yZ = QZ(781);
-     const rZ = 100,
-       NZ = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const xh = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L139-L149` → after: `L17013-L17032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17013-L17032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17013-L17032) · [Before (L139-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L139-L149)

```diff
-       var fZ;
-       const QZ = null !== (fZ = ZZ.warnings) && void 0 !== fZ ? fZ : [],
-         aZ = ZZ.errors.length > 0 && 0 === ZZ.moreErrors && ZZ.errors.every((ZZ => null !== ZZ.file && NZ.some((fZ => ZZ.message.includes(fZ))) && QZ.some((fZ => fZ.file === ZZ.file && fZ.line === ZZ.line))));
-       return aZ ? {
-         forWarnings: aZ,
-         errors: QZ,
-         warnings: []
-       } : {
-         forWarnings: aZ,
-         errors: ZZ.errors,
-         warnings: QZ
+       let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof hh) {
+         if (!Number.isFinite(hh)) return "0";
+         if (Math.abs(hh) < 100) {
+           const bh = hh < 0 ? "-" : "",
+             Bh = Math.abs(hh);
+           return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         bh = BigInt(Math.floor(hh))
+       } else bh = hh;
+       const Vh = bh < 0n ? -bh : bh,
+         kh = bh < 0n ? "-" : "",
+         Oh = Vh.toString();
+       if (Oh.length <= Bh) return `${kh}${Oh}`;
+       const vh = 3 * Math.floor((Oh.length - 1) / 3);
+       if (vh < 3) return `${kh}${Oh}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L153-L169` → after: `L17057-L17062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17057-L17062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17057-L17062) · [Before (L153-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L153-L169)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yZ.B)();
-       return CZ(ZZ, ZZ.bY(fZ, (0, pZ.shaderPackTextures)()), QZ, aZ)
-     }
-     async function CZ(ZZ, fZ, QZ, sZ) {
-       if (fZ.errors.length > 0) return vZ(ZZ, fZ.errors, fZ);
-       const GZ = await
-       function(ZZ) {
-         return (0, yZ.b)(ZZ, "validate the shader pack")
-       }(sZ);
-       if (!GZ) return null;
-       if (void 0 !== QZ && (0, aZ.p)(QZ)) return vZ(ZZ, [], fZ);
-       const pZ = await async function(ZZ) {
-         try {
-           return await ZZ.requestDevice()
-         } catch (fZ) {
- ... (1 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       const bh = Math.abs(hh),
+         Bh = hh < 0 ? "-" : "";
+       for (const {
+           threshold: xh,
+           suffix: Vh
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L171-L202` → after: `L17064-L17070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17064-L17070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17064-L17070) · [Before (L171-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L171-L202)

```diff
-       }(GZ);
-       if (!pZ) return null;
-       let rZ = !1;
-       pZ.lost.then((() => {
-         rZ = !0
-       }));
-       try {
-         const QZ = await Promise.all(fZ.validationModules.map((fZ => async function(ZZ, fZ, QZ) {
-           fZ.pushErrorScope("validation");
-           const aZ = fZ.createShaderModule({
-               code: QZ.code
-             }),
-             sZ = fZ.popErrorScope(),
-             {
-               messages: GZ
-             } = await aZ.getCompilationInfo(),
- ... (16 more removed lines; see GitHub link above)
+         of kh)
+         if (bh >= xh) {
+           const hh = bh / xh;
+           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
+           let kh;
+           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
+         } return `${Bh}${bh}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L204-L218` → after: `L17072-L17101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17072-L17101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17072-L17101) · [Before (L204-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L204-L218)

```diff
-     async function KZ(ZZ, fZ) {
-       var QZ, aZ;
-       let rZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => fZ.bY((0, GZ.storedShaderPackFiles)(ZZ), (0, pZ.shaderPackTextures)());
-       if (!(0, GZ.shaderPackNeedsCheck)(ZZ, fZ) || (0, GZ.isOtherApiVersion)(ZZ) || null !== (QZ = ZZ.validation) && void 0 !== QZ && QZ.failedInGame) return ZZ;
-       const NZ = await CZ(fZ, rZ(), (0, sZ.shippedPresetOf)(ZZ), (0, yZ.B)());
-       if (!NZ) return ZZ;
-       const gZ = !1 === (null === (aZ = ZZ.validation) || void 0 === aZ ? void 0 : aZ.ok) && !ZZ.validation.fromRecheck,
-         IZ = {
-           ...ZZ,
-           validation: gZ ? NZ : {
-             ...NZ,
-             fromRecheck: !0
-           }
-         };
-       return await (0, GZ.replaceShaderPack)(ZZ, IZ, fZ) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IZ
+   },
+   39549: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Vh
+     });
+     var xh = Bh(889);
+ 
+     function Vh(hh) {
+       return [Math.max(xh.l.maxChunkHorizAddDistance, hh[0]), Math.max(xh.l.maxChunkVertAddDistance, hh[1])]
+     }
+   },
+   10266: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => fh,
+       g: () => Xh,
+       i: () => Hh,
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L221-L229` → after: `L17104-L17124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17104-L17124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17104-L17124) · [Before (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L221-L229)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       return {
-         headerVersion: (0, GZ.pageShaderPackValidationVersion)(ZZ),
-         ok: 0 === fZ.length,
-         errors: fZ.slice(0, rZ),
-         moreErrors: Math.max(0, fZ.length - rZ),
-         offInStrict: QZ.offInStrict,
-         warnings: QZ.warnings
-       }
+     function oh(hh) {
+       return Rh.has(hh)
+     }
+ 
+     function Wh(hh) {
+       return nh(hh) || oh(hh)
+     }
+     const Th = ["SuperGem", "MemberCore"];
+ 
+     function Hh(hh) {
+       return Th.includes(hh)
+     }
+     let th = null;
+ 
+     function fh() {
+       return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L232` → after: `L17127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17127) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L232)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   10274: (hh, bh, Bh) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L235` → after: `L17130-L17153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17130-L17153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17130-L17153) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L235)

```diff
-       e: () => pZ,
+       g: () => Vh
+     });
+     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10422: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Vh,
+       g: () => kh
+     });
+     var xh = Bh(10324);
+     const Vh = "Air",
+       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+   },
+   39936: (hh, bh, Bh) => {
+     Bh.d(bh, {
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L237` → after: `L17155-L17168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17155-L17168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17155-L17168) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L237)

```diff
-       l: () => uZ,
+       k: () => kh,
+       l: () => Oh
+     });
+     const xh = 4194304,
+       Vh = 16777216,
+       kh = 25,
+       Oh = 4096,
+       vh = 8192
+   },
+   39739: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh,
+       f: () => Zh,
+       i: () => Vh,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L239` → after: `L17170-L17197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17170-L17197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17170-L17197) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L239)

```diff
-       q: () => sZ,
+       o: () => Oh,
+       p: () => nh,
+       r: () => Rh,
+       s: () => oh
+     });
+     var xh = Bh(39741);
+     const Vh = "/v1/part",
+       kh = "/v1/finish",
+       Oh = "/v1/release",
+       vh = "/v1/relay",
+       Zh = xh.c,
+       Rh = 6e4,
+       nh = 15e3;
+ 
+     function oh(hh) {
+       return Math.ceil(hh / 16384 * 1e3)
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L241-L243` → after: `L17199-L17200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17199-L17200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17199-L17200) · [Before (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L241-L243)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L262` → after: `L17219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17219) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L262)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L271` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17228) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L271)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L279` → after: `L17236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17236) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L279)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L282` → after: `L17239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17239) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L282)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L307-L310` → after: `L17264-L17267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17264-L17267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17264-L17267) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L307-L310)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
+       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
+       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
+       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L343` → after: `L17300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R17300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/163.js#L17300) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/163.js#L343)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 166, 205, 206, 209];
+ export const ids = [164, 167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L8)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L10)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16-L192` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L16) · [Before (L16-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L16-L192)

```diff
-   10893: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       forgetOwnShaderPack: () => JZ,
-       forgetShaderPackActiveHint: () => tZ,
-       isOtherApiVersion: () => MZ,
-       isShaderPackActive: () => LZ,
-       loadOwnShaderPack: () => nZ,
-       pageShaderPackValidationVersion: () => XZ,
-       reconcileStoredShaderPackHint: () => EZ,
-       removeShaderPack: () => WZ,
-       removeShaderPackIf: () => SZ,
-       replaceShaderPack: () => cZ,
-       restoreOwnShaderPack: () => oZ,
-       saveShaderPack: () => zZ,
-       shaderPackNeedsCheck: () => dZ,
-       storedPackOutcome: () => eZ,
- ... (161 more removed lines; see GitHub link above)
+   44330: (hh, bh, Bh) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L195` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L19) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L195)

```diff
-       c: () => GZ
+       installListedShaderPack: () => Wh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L197-L202` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L21-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L21-L96) · [Before (L197-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L197-L202)

```diff
-     var aZ = QZ(34);
-     const sZ = "shaderPack";
-     async function GZ() {
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+     var xh = Bh(10820),
+       Vh = Bh(8616),
+       kh = Bh(1473),
+       Oh = Bh(10883),
+       vh = Bh(8612),
+       Zh = Bh(6292),
+       Rh = Bh(6304),
+       nh = Bh(10913),
+       oh = Bh(10905);
+     async function Wh(hh) {
+       const bh = await (0, Oh.loadPageShaderPackCompiler)();
+       if (null === bh) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Bh = await Th(hh, bh);
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L205` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L99) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L205)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L207` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L101) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L207)

```diff
-       e: () => pZ,
+       d: () => Oh,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L104) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L210)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L109) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L215)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L115) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L221)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L124) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L230)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L232-L233` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L126) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L232-L233)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       d: () => nh,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L235-L237` → after: `L128-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L128-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L128-L240) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L235-L237)

```diff
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
+       i: () => oh
+     });
+     var xh = Bh(6306),
+       Vh = Bh(10911),
+       kh = Bh(10913),
+       Oh = Bh(10894),
+       vh = Bh(765);
+     const Zh = 100,
+       Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function nh(hh) {
+       var bh;
+       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
+         xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
+       return xh ? {
+         forWarnings: xh,
+ ... (97 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L239-L241` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L242-L243) · [Before (L239-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L239-L241)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L262) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L260)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L271) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L269)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L279) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L277)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L282) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L280)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L305-L308` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L307-L310) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L305-L308)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
+       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
+       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
+       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/164.js#L343) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/164.js#L341)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 166, 205];
+ export const ids = [165, 167, 206, 207, 210];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L10)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L16)

```diff
-   42725: (ZZ, fZ, QZ) => {
+   10913: (hh, bh, Bh) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L18-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L18-L34) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L18-L21)

```diff
-       ShaderPackPage: () => KZ,
-       harnessShaderPackMode: () => zZ,
-       setHarnessUrlShaderPack: () => qZ,
-       shaderPackPage: () => uZ
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+       storedShaderPackFiles: () => Hh,
+       switchShaderPack: () => Kh,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L36-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L36-L53) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L23-L38)

```diff
-     var aZ = QZ(116),
-       sZ = (QZ(6246), QZ(6268)),
-       GZ = QZ(6251),
-       pZ = (QZ(8598), QZ(6240)),
-       yZ = QZ(1093),
-       rZ = QZ(10897),
-       NZ = QZ(6233),
-       gZ = QZ(6261);
-     QZ(10859);
-     const IZ = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var xh = Bh(8616),
+       Vh = Bh(8612),
+       kh = Bh(34),
+       Oh = Bh(6306),
+       vh = Bh(1052),
+       Zh = Bh(6275),
+       Rh = Bh(10922),
+       nh = Bh(10894);
+     const oh = "shaderPackOwn";
+     let Wh = null;
+ 
+     function Th(hh, bh, Bh) {
+       return {
+         manifest: hh.manifest,
+         files: (0, xh.t)(hh.files),
+         validation: bh,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L55-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L55-L133) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L40-L42)

```diff
-       },
-       CZ = {
-         status: "none"
+       }
+     }
+ 
+     function Hh(hh) {
+       return Object.keys(hh.files).map((bh => ({
+         path: bh,
+         source: hh.files[bh]
+       })))
+     }
+     let th = Promise.resolve();
+ 
+     function fh(hh) {
+       const bh = th.then(hh);
+       return th = bh.catch((() => {})), bh
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L135-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L135-L180) · [Before (L44-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L44-L142)

```diff
-     class KZ {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, pZ.g)(aZ.featureFlags.settings.canUseShaderPacks) && !(0, gZ.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), vZ().then((ZZ => {
-             ZZ && (0, yZ.h)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, yZ.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, pZ.f)(aZ.featureFlags.settings.canUseShaderPacks)
-       }
- ... (83 more removed lines; see GitHub link above)
+       if ((0, Oh.k)(hh)) return {
+         kind: "active"
+       };
+       if (Ih(hh)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Bh = hh.validation) || void 0 === Bh ? void 0 : Bh.ok) && (hh.validation.failedInGame || !hh.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === bh) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const xh = Sh(hh, bh);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L183-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L183-L189) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L145)

```diff
-       return null
+       return fh((async () => {
+         (0, vh.j)(null)
+       }))
+     }
+ 
+     function gh(hh, bh) {
+       null !== hh && ph(hh, bh) && !(0, Zh.shaderPackPresetTestStopsForcing)(hh) ? (0, vh.j)(null !== (0, Oh.o)(hh) ? "builtIn" : "active") : (0, vh.j)(null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L192) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L148)

```diff
-   10897: (ZZ, fZ, QZ) => {
+   10922: (hh, bh, Bh) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L194-L195) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L150-L151)

```diff
-       b: () => sZ,
-       c: () => GZ
+       d: () => Vh,
+       e: () => kh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L158` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L202) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L158)

```diff
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L205) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L161)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L207) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L163)

```diff
-       e: () => pZ,
+       d: () => Oh,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L210) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L166)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L215) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L171)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L221) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L177)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L230) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L186)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   8616: (hh, bh, Bh) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L188-L189` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L232-L234) · [Before (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L188-L189)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       b: () => vh,
+       d: () => Oh,
+       g: () => xh,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L191-L193` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L236-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L236-L238) · [Before (L191-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L191-L193)

```diff
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
+       k: () => oh,
+       n: () => Vh,
+       o: () => kh,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L195-L197` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L240-L241) · [Before (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L195-L197)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L216` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L260) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L216)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L225` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L269) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L225)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L233` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L277) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L233)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L236` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L280) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L236)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L261-L264` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L305-L308) · [Before (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L261-L264)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
+       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
+       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
+       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L297` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/165.js#L341) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/165.js#L297)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 205];
+ export const ids = [166, 167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L6-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L163) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L6)

```diff
-       e: () => pZ,
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
+     });
+     var xh = Bh(8616);
+     const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
+       strict: hh,
+       program: bh
+     })))))
+   },
+   42699: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       ShaderPackPage: () => Th,
+       harnessShaderPackMode: () => Xh,
+       setHarnessUrlShaderPack: () => fh,
+       shaderPackPage: () => th
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L9` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L166) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L9)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L14` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L171) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L14)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L20` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L177) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L20)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L29` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L186) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L29)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   8616: (hh, bh, Bh) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L31-L32` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L188-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L188-L190) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L31-L32)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       b: () => vh,
+       d: () => Oh,
+       g: () => xh,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L34-L36` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L192-L194) · [Before (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L34-L36)

```diff
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
+       k: () => oh,
+       n: () => Vh,
+       o: () => kh,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L38-L40` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L196-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L196-L197) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L38-L40)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L59` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L216) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L59)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L68` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L225) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L68)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L76` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L233) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L76)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L79` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L236) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L79)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L104-L107` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L261-L264) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L104-L107)

```diff
-       if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
-       if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
-       if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
-       return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
+       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
+       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
+       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
+       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L140` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/166.js#L297) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/166.js#L140)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L3)

```diff
- export const ids = [167];
+ export const ids = [167, 206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L7) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L5-L13)

```diff
-   10017: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       Graph: () => VZ,
-       debug: () => dQ,
-       default: () => tQ,
-       graphlib: () => GZ,
-       layout: () => uQ,
-       util: () => EQ,
-       version: () => Gf
+   10894: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Oh,
+       shaderPackTextures: () => vh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L15-L246` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L9-L11) · [Before (L15-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L15-L246)

```diff
-     var aZ = Object.defineProperty,
-       sZ = (ZZ, fZ, QZ) => ((ZZ, fZ, QZ) => fZ in ZZ ? aZ(ZZ, fZ, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: QZ
-       }) : ZZ[fZ] = QZ)(ZZ, "symbol" != typeof fZ ? fZ + "" : fZ, QZ),
-       GZ = {};
-     ((ZZ, fZ) => {
-       for (var QZ in fZ) aZ(ZZ, QZ, {
-         get: fZ[QZ],
-         enumerable: !0
-       })
-     })(GZ, {
-       Graph: () => VZ,
-       alg: () => zZ
- ... (216 more removed lines; see GitHub link above)
+     var xh = Bh(8616);
+     let Vh = null,
+       kh = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L248-L625` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L13-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L13-L20) · [Before (L248-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L248-L625)

```diff
-     function gZ(ZZ, fZ) {
-       void 0 !== ZZ[fZ] && !--ZZ[fZ] && delete ZZ[fZ]
-     }
- 
-     function IZ(ZZ, fZ, QZ, aZ) {
-       let sZ = "" + fZ,
-         GZ = "" + QZ;
-       if (!ZZ && sZ > GZ) {
-         let ZZ = sZ;
-         sZ = GZ, GZ = ZZ
-       }
-       return sZ + "\x01" + GZ + "\x01" + (void 0 === aZ ? "\0" : aZ)
-     }
- 
-     function CZ(ZZ, fZ) {
-       return IZ(ZZ, fZ.v, fZ.w, fZ.name)
- ... (362 more removed lines; see GitHub link above)
+     function Oh() {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: bh,
+           textureNameToIndex: Bh,
+           textureAnimationData: kh
+         } = hh;
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L629-L677` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L24-L25) · [Before (L629-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L629-L677)

```diff
-     function tZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       return fZ in aZ || (aZ[fZ] = !0, QZ || (pZ = GZ(pZ, fZ)), sZ(fZ).forEach((function(fZ) {
-         pZ = tZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
-       })), QZ && (pZ = GZ(pZ, fZ))), pZ
-     }
- 
-     function iZ(ZZ, fZ, QZ) {
-       return EZ(ZZ, fZ, QZ, (function(ZZ, fZ) {
-         return ZZ.push(fZ), ZZ
-       }), [])
-     }
- 
-     function HZ(ZZ, fZ) {
-       return iZ(ZZ, fZ, "post")
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+     function vh() {
+       if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L680-L713` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L28-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L28-L42) · [Before (L680-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L680-L713)

```diff
- 
-     function kZ(ZZ, fZ, QZ, aZ) {
-       return function(ZZ, fZ, QZ, aZ) {
-         if (void 0 === QZ) return bZ(ZZ, fZ, QZ, aZ);
-         let sZ = !1,
-           GZ = ZZ.nodes();
-         for (let pZ = 0; pZ < GZ.length; pZ++) {
-           let yZ = GZ[pZ];
-           if (void 0 === yZ) continue;
-           let rZ = aZ(yZ);
-           for (let ZZ = 0; ZZ < rZ.length; ZZ++) {
-             let fZ = rZ[ZZ];
-             if (!fZ) continue;
-             let aZ = fZ.v === yZ ? fZ.v : fZ.w;
-             QZ({
-               v: aZ,
- ... (18 more removed lines; see GitHub link above)
+   },
+   8616: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => vh,
+       d: () => Oh,
+       g: () => xh,
+       h: () => th,
+       k: () => oh,
+       n: () => Vh,
+       o: () => kh,
+       s: () => Rh,
+       t: () => nh,
+       x: () => Wh
+     });
+     const xh = 5;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L716-L737` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L45) · [Before (L716-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L716-L737)

```diff
-       let fZ = new VZ({
-         multigraph: ZZ.isMultigraph()
-       }).setGraph(ZZ.graph());
-       return ZZ.nodes().forEach((QZ => {
-         ZZ.children(QZ).length || fZ.setNode(QZ, ZZ.node(QZ))
-       })), ZZ.edges().forEach((QZ => {
-         fZ.setEdge(QZ, ZZ.edge(QZ))
-       })), fZ
-     }
- 
-     function OZ(ZZ, fZ) {
-       let QZ, aZ, sZ = ZZ.x,
-         GZ = ZZ.y,
-         pZ = fZ.x - sZ,
-         yZ = fZ.y - GZ,
-         rZ = ZZ.width / 2,
- ... (6 more removed lines; see GitHub link above)
+       return hh === xh
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L741-L771` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L49) · [Before (L741-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L741-L771)

```diff
-       let fZ = Zf(lZ(ZZ) + 1).map((() => []));
-       return ZZ.nodes().forEach((QZ => {
-         let aZ = ZZ.node(QZ),
-           sZ = aZ.rank;
-         void 0 !== sZ && (fZ[sZ] || (fZ[sZ] = []), fZ[sZ][aZ.order] = QZ)
-       })), fZ
-     }
- 
-     function TZ(ZZ, fZ, QZ, aZ) {
-       let sZ = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (sZ.rank = QZ, sZ.order = aZ), DZ(ZZ, "border", sZ, fZ)
-     }
-     var RZ = 65535;
- ... (15 more removed lines; see GitHub link above)
+       return [...hh.features]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L775-L787` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L56-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L56-L63) · [Before (L775-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L775-L787)

```diff
-       let fZ = ZZ.nodes().map((fZ => {
-         let QZ = ZZ.node(fZ).rank;
-         return void 0 === QZ ? Number.MIN_VALUE : QZ
-       }));
-       return mZ(Math.max, fZ)
-     }
- 
-     function xZ(ZZ, fZ) {
-       let QZ = Date.now();
-       try {
-         return fZ()
-       } finally {
-         console.log(ZZ + " time: " + (Date.now() - QZ) + "ms")
+       if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return "The pack has no files.";
+       const bh = [];
+       for (const [Bh, xh] of Object.entries(hh)) {
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         bh.push({
+           path: Bh,
+           source: xh
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L797-L806` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L84-L85) · [Before (L797-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L797-L806)

```diff
-       return ZZ + "" + ++jZ
-     }
- 
-     function Zf(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == fZ && (fZ = ZZ, ZZ = 0);
-       let aZ = ZZ => ZZ < fZ;
-       QZ < 0 && (aZ = ZZ => fZ < ZZ);
-       let sZ = [];
-       for (let GZ = ZZ; aZ(GZ); GZ += QZ) sZ.push(GZ);
+       const bh = {};
+       for (const Bh of hh) bh[Bh.path] = Bh.source;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L811-L842` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L90) · [Before (L811-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L811-L842)

```diff
-       let QZ = {};
-       for (let aZ of fZ) void 0 !== ZZ[aZ] && (QZ[aZ] = ZZ[aZ]);
-       return QZ
-     }
- 
-     function Qf(ZZ, fZ) {
-       let QZ;
-       return QZ = "string" == typeof fZ ? ZZ => ZZ[fZ] : fZ, Object.entries(ZZ).reduce(((ZZ, fZ) => {
-         let [aZ, sZ] = fZ;
-         return ZZ[aZ] = QZ(sZ, aZ), ZZ
-       }), {})
-     }
-     var af = "\0";
- 
-     function sf(ZZ, fZ, QZ) {
-       var aZ, sZ, GZ, pZ, yZ, rZ;
- ... (16 more removed lines; see GitHub link above)
+       return hh < bh ? -1 : hh > bh ? 1 : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L847-L985` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L94-L97) · [Before (L847-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L847-L985)

```diff
-       ZZ._prev._next = ZZ._next, ZZ._next._prev = ZZ._prev, delete ZZ._next, delete ZZ._prev
-     }
- 
-     function yf(ZZ, fZ) {
-       if ("_next" !== ZZ && "_prev" !== ZZ) return fZ
-     }
-     var rf = class {
-         constructor() {
-           sZ(this, "_sentinel");
-           let ZZ = {};
-           ZZ._next = ZZ._prev = ZZ, this._sentinel = ZZ
-         }
-         dequeue() {
-           let ZZ = this._sentinel,
-             fZ = ZZ._prev;
-           if (fZ !== ZZ) return pf(fZ), fZ
- ... (123 more removed lines; see GitHub link above)
+       const bh = new TextEncoder;
+       let Bh = 0;
+       for (const {
+           source: xh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L987-L1044` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L99) · [Before (L987-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L987-L1044)

```diff
-         let yZ = GZ;
-         return fZ && "function" == typeof fZ.node && (yZ = pZ), ZZ.sources().forEach(yZ), ZZ.nodes().forEach(yZ), QZ
-       }(ZZ, null != fZ ? fZ : null)).forEach((fZ => {
-         let QZ = ZZ.edge(fZ);
-         ZZ.removeEdge(fZ), QZ.forwardName = fZ.name, QZ.reversed = !0, ZZ.setEdge(fZ.w, fZ.v, QZ, BZ("rev"))
-       }))
-     }
- 
-     function vf(ZZ) {
-       ZZ.graph().dummyChains = [], ZZ.edges().forEach((fZ => function(ZZ, fZ) {
-         let QZ, aZ, sZ, GZ = fZ.v,
-           pZ = ZZ.node(GZ).rank,
-           yZ = fZ.w,
-           rZ = ZZ.node(yZ).rank,
-           NZ = fZ.name,
-           gZ = ZZ.edge(fZ),
- ... (42 more removed lines; see GitHub link above)
+         of hh) Bh += bh.encode(xh).byteLength;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1075-L1122` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L104-L107) · [Before (L1075-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L1075-L1122)

```diff
-       ZZ = function(ZZ) {
-         let fZ = (new VZ).setGraph(ZZ.graph());
-         return ZZ.nodes().forEach((QZ => fZ.setNode(QZ, ZZ.node(QZ)))), ZZ.edges().forEach((QZ => {
-           let aZ = fZ.edge(QZ.v, QZ.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             sZ = ZZ.edge(QZ);
-           fZ.setEdge(QZ.v, QZ.w, {
-             weight: aZ.weight + sZ.weight,
-             minlen: Math.max(aZ.minlen, sZ.minlen)
-           })
-         })), fZ
-       }(ZZ), uf(ZZ);
-       let fZ, QZ, aZ = zf(ZZ);
-       for (ef(aZ), Sf(aZ, ZZ); fZ = Xf(aZ);) QZ = df(aZ, ZZ, fZ), Ef(aZ, ZZ, fZ, QZ)
- ... (32 more removed lines; see GitHub link above)
+       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
+       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
+       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
+       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1126-L1283` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L112-L119) · [Before (L1126-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L1126-L1283)

```diff
-       arguments.length < 2 && (fZ = ZZ.nodes()[0]), Mf(ZZ, {}, 1, fZ)
-     }
- 
-     function Mf(ZZ, fZ, QZ, aZ, sZ) {
-       let GZ = QZ,
-         pZ = ZZ.node(aZ);
-       fZ[aZ] = !0;
-       let yZ = ZZ.neighbors(aZ);
-       return yZ && yZ.forEach((sZ => {
-         Object.hasOwn(fZ, sZ) || (QZ = Mf(ZZ, fZ, QZ, sZ, aZ))
-       })), pZ.low = GZ, pZ.lim = QZ++, sZ ? pZ.parent = sZ : delete pZ.parent, QZ
-     }
- 
-     function Xf(ZZ) {
-       return ZZ.edges().find((fZ => ZZ.edge(fZ).cutvalue < 0))
-     }
- ... (142 more removed lines; see GitHub link above)
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const xh = new Map;
+       bh.forEach(((hh, bh) => {
+         let {
+           numAnimStates: Bh,
+           animStartIdx: Vh
+         } = hh;
+         for (let kh = 1; kh < Bh; kh++) xh.set(Vh + kh - 1, bh)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1285-L1326` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L121-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L121-L132) · [Before (L1285-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L1285-L1326)

```diff
-       let NZ = TZ(ZZ, "_bt"),
-         gZ = TZ(ZZ, "_bb"),
-         IZ = ZZ.node(pZ);
-       ZZ.setParent(NZ, pZ), IZ.borderTop = NZ, ZZ.setParent(gZ, pZ), IZ.borderBottom = gZ, rZ.forEach((yZ => {
-         var rZ;
-         Df(ZZ, fZ, QZ, aZ, sZ, GZ, yZ);
-         let IZ = ZZ.node(yZ),
-           CZ = IZ.borderTop ? IZ.borderTop : yZ,
-           KZ = IZ.borderBottom ? IZ.borderBottom : yZ,
-           vZ = IZ.borderTop ? aZ : 2 * aZ,
-           uZ = CZ !== KZ ? 1 : sZ - (null != (rZ = GZ[pZ]) ? rZ : 0) + 1;
-         ZZ.setEdge(NZ, CZ, {
-           weight: vZ,
-           minlen: uZ,
-           nestingEdge: !0
-         }), ZZ.setEdge(KZ, gZ, {
- ... (26 more removed lines; see GitHub link above)
+       const Vh = Object.entries(hh),
+         kh = new Map;
+       for (const [th, fh] of Vh) {
+         const hh = Hh.exec(th);
+         "1" === hh?.[2] && kh.set(hh[1], fh + 1)
+       }
+       const Oh = hh => {
+           const bh = Hh.exec(hh);
+           return bh && kh.has(bh[1]) ? {
+             root: bh[1],
+             rotation: Number(bh[2]) - 1
+           } : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1328-L1664` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L134-L137) · [Before (L1328-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L1328-L1664)

```diff
-         yZ = sZ[fZ][GZ - 1],
-         rZ = DZ(ZZ, "border", pZ, QZ);
-       sZ[fZ][GZ] = rZ, ZZ.setParent(rZ, aZ), yZ && ZZ.setEdge(yZ, rZ, {
-         weight: 1
-       })
-     }
- 
-     function Ff(ZZ) {
-       var fZ;
-       let QZ = null == (fZ = ZZ.graph().rankdir) ? void 0 : fZ.toLowerCase();
-       ("bt" === QZ || "rl" === QZ) && function(ZZ) {
-         ZZ.nodes().forEach((fZ => mf(ZZ.node(fZ)))), ZZ.edges().forEach((fZ => {
-           var QZ;
-           let aZ = ZZ.edge(fZ);
-           null == (QZ = aZ.points) || QZ.forEach(mf), Object.hasOwn(aZ, "y") && mf(aZ)
-         }))
- ... (321 more removed lines; see GitHub link above)
+         vh = new Set(Vh.map((hh => {
+           let [bh] = hh;
+           return Oh(bh)?.root ?? bh
+         }))),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L1666-L2077` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L139-L141) · [Before (L1666-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L1666-L2077)

```diff
-           aZ.has(ZZ) || aZ.set(ZZ, []), aZ.get(ZZ).push(fZ)
-         };
-       for (let GZ of ZZ.nodes()) {
-         let fZ = ZZ.node(GZ);
-         if ("number" == typeof fZ.rank && sZ(fZ.rank, GZ), "number" == typeof fZ.minRank && "number" == typeof fZ.maxRank)
-           for (let ZZ = fZ.minRank; ZZ <= fZ.maxRank; ZZ++) ZZ !== fZ.rank && sZ(ZZ, GZ)
-       }
-       return fZ.map((function(fZ) {
-         return aQ(ZZ, fZ, QZ, aZ.get(fZ) || [])
-       }))
-     }
- 
-     function pQ(ZZ, fZ, QZ, aZ) {
-       let sZ = !0,
-         GZ = new VZ;
-       ZZ.forEach((function(ZZ) {
- ... (396 more removed lines; see GitHub link above)
+           const xh = hh.replace(/_?0$/, "");
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+         },
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2079-L2083` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L143-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L143-L154) · [Before (L2079-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L2079-L2083)

```diff
-       sZ.forEach((fZ => {
-         let QZ = ZZ.node(fZ);
-         QZ && QZ.rankdir && GZ[fZ] && yZ.set(fZ, (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ)))
-       }));
-       let rZ = new Set([...yZ.values()].flat()),
+       for (const [Hh, th] of Vh) Rh.set(th, Zh(Oh(Hh)?.root ?? Hh, th));
+       const nh = Vh.reduce(((hh, bh) => {
+           let [, Bh] = bh;
+           return Math.max(hh, Bh + 1)
+         }), 0),
+         oh = Array.from({
+           length: nh
+         }, ((hh, bh) => ({
+           id: bh + 1,
+           rotation: 0
+         }))),
+         Wh = new Map,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2085-L2177` → after: `L156-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L156-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L156-L180) · [Before (L2085-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L2085-L2177)

```diff
-       yZ.forEach(((fZ, QZ) => {
-         rZ.has(QZ) || NZ.set(QZ, (fZ => {
-           let QZ = [],
-             aZ = (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ));
-           for (; aZ.length > 0;) {
-             let fZ = aZ.shift();
-             QZ.push(fZ), (ZZ.children(fZ) || []).filter((ZZ => ZZ !== fZ)).forEach((ZZ => aZ.push(ZZ)))
-           }
-           return QZ
-         })(QZ))
-       }));
-       let gZ = new Set([...NZ.values()].flat()),
-         IZ = ZZ => {
-           for (let [fZ, QZ] of NZ)
-             if (QZ.includes(ZZ)) return fZ;
-           return ZZ
- ... (77 more removed lines; see GitHub link above)
+       for (const [Hh, th] of Vh) {
+         const hh = Oh(Hh),
+           bh = xh.get(th);
+         if (void 0 !== bh) {
+           const Bh = Rh.get(bh);
+           Th.set(Hh, {
+             name: Hh,
+             texture: Bh,
+             kind: "frame"
+           }), hh && !Th.has(hh.root) && Th.set(hh.root, {
+             name: hh.root,
+             texture: Bh,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2179-L2488` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L182-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L182-L203) · [Before (L2179-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L2179-L2488)

```diff
-             node: aZ,
-             parent: sZ
-           } = fZ;
-           ZZ.setNode(QZ, aZ), void 0 !== sZ && ZZ.setParent(QZ, sZ)
-         })), pZ.forEach((fZ => {
-           let {
-             edge: QZ,
-             label: aZ
-           } = fZ;
-           ZZ.setEdge(QZ, aZ)
-         })), aZ.nodes().forEach((fZ => {
-           if (fZ === QZ) return;
-           let sZ = aZ.node(fZ),
-             GZ = ZZ.node(fZ);
-           GZ && sZ && "number" == typeof sZ.x && "number" == typeof sZ.y && (GZ.x = gZ + (sZ.x - CZ), GZ.y = IZ + (sZ.y - KZ))
-         })), delete NZ._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: hh.rotation
+           }, Wh.set(Bh, bh), Th.set(Hh, {
+             name: Hh,
+             texture: Bh,
+             kind: "rotation"
+           })
+         } else Wh.set(Bh, th + 1)
+       }
+       for (const Hh of Wh.keys()) Th.delete(Hh);
+       for (const [Hh, th] of Bh) {
+         const hh = Wh.get(th);
+         void 0 === hh || Wh.has(Hh) || (Wh.set(Hh, hh), Th.delete(Hh))
+       }
+       return {
+         named: [...Wh].sort(((hh, bh) => {
+           let [Bh] = hh, [xh] = bh;
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2490-L2493` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/167.js#L205-L207) · [Before (L2490-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/167.js#L2490-L2493)

```diff
-         }))
-       }(ZZ))), {
-         graph: ZZ,
-         rawNodes: NZ
+         })),
+         aliases: [...Th.values()],
+         layers: oh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L112` → after: `L5-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L5-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L5-L102) · [Before (L4-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L112)

```diff
-     10083: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         c: () => iZ,
-         e: () => NZ,
-         f: () => CZ,
-         i: () => SZ,
-         l: () => VZ,
-         m: () => zZ,
-         q: () => IZ,
-         t: () => rZ,
-         w: () => uZ,
-         x: () => XZ
-       });
-       var aZ = QZ(10036),
-         sZ = QZ(10085);
-       const GZ = {
- ... (93 more removed lines; see GitHub link above)
+   10054: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       Graph: () => ch,
+       debug: () => IB,
+       default: () => SB,
+       graphlib: () => kh,
+       layout: () => TB,
+       util: () => JB,
+       version: () => kb
+     });
+     var xh = Object.defineProperty,
+       Vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? xh(hh, bh, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Bh
+ ... (82 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L114-L119` → after: `L104-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L104-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L104-L141) · [Before (L114-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L114-L119)

```diff
-           if (!pZ.has(fZ)) continue;
-           const JZ = CZ.flatMap((ZZ => {
-               const fZ = NZ(ZZ, uZ);
-               return null === fZ ? [] : [fZ]
-             })),
-             cZ = 0 === JZ.length ? void 0 : (null !== (qZ = QZ.calls) && void 0 !== qZ ? qZ : []).find((ZZ => ZZ.name === fZ && (0, sZ.d)(ZZ.where) === vZ && ZZ.strings.join("\n") === JZ.join("\n") && (void 0 === ZZ.line || IZ(CZ[0], ZZ.line, vZ, QZ)) && (gZ || void 0 === ZZ.line … [truncated]
+           return this.setNode(hh), this._removeFromParentsChildList(hh), this._parent[hh] = bh, this._children[bh][hh] = !0, this
+         }
+         parent(hh) {
+           if (this._isCompound) {
+             let bh = this._parent[hh];
+             if ("\0" !== bh) return bh
+           }
+         }
+         children() {
+           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let bh = this._children[hh];
+             if (bh) return Object.keys(bh)
+           } else {
+             if ("\0" === hh) return this.nodes();
+             if (this.hasNode(hh)) return []
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L121-L124` → after: `L143-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L143-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L143-L218) · [Before (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L121-L124)

```diff
-           if (void 0 !== cZ) return {
-             where: cZ.where,
-             line: null !== (oZ = cZ.line) && void 0 !== oZ ? oZ : null,
-             text: cZ.strings.join(", ")
+           let Bh;
+           return Bh = this.isDirected() ? this.successors(hh) : this.neighbors(hh), 0 === (null != (bh = null == Bh ? void 0 : Bh.length) ? bh : 0)
+         }
+         filterNodes(hh) {
+           let bh = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           bh.setGraph(this.graph()), Object.entries(this._nodes).forEach((Bh => {
+             let [xh, Vh] = Bh;
+             hh(xh) && bh.setNode(xh, Vh)
+           })), Object.values(this._edgeObjs).forEach((hh => {
+             bh.hasNode(hh.v) && bh.hasNode(hh.w) && bh.setEdge(hh, this.edge(hh))
+           }));
+           let Bh = {},
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L127` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L242-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L242-L257) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L127)

```diff
-         return null
+       };
+ 
+     function Rh(hh, bh) {
+       hh[bh] ? hh[bh]++ : hh[bh] = 1
+     }
+ 
+     function nh(hh, bh) {
+       void 0 !== hh[bh] && !--hh[bh] && delete hh[bh]
+     }
+ 
+     function oh(hh, bh, Bh, xh) {
+       let Vh = "" + bh,
+         kh = "" + Bh;
+       if (!hh && Vh > kh) {
+         let hh = Vh;
+         Vh = kh, kh = hh
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L129-L130` → after: `L259-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L259-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L259-L379) · [Before (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L129-L130)

```diff
-       const KZ = /^\s*api\.\w+\s*\(/,
-         vZ = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+       return Vh + "\x01" + kh + "\x01" + (void 0 === xh ? "\0" : xh)
+     }
+ 
+     function Wh(hh, bh) {
+       return oh(hh, bh.v, bh.w, bh.name)
+     }
+ 
+     function Th(hh) {
+       let bh = {
+           options: {
+             directed: hh.isDirected(),
+             multigraph: hh.isMultigraph(),
+             compound: hh.isCompound()
+           },
+           nodes: Hh(hh),
+           edges: th(hh)
+ ... (105 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L132-L152` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L381-L383) · [Before (L132-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L132-L152)

```diff
-       function uZ(ZZ, fZ, QZ) {
-         if (null === ZZ || ZZ.length > aZ.t) return null;
-         const sZ = ZZ.split("\n"),
-           GZ = [],
-           pZ = [];
-         let yZ = "";
-         for (const aZ of sZ) {
-           const ZZ = qZ(aZ) && !hZ(yZ) ? CZ(aZ, fZ, QZ) : null;
-           null !== ZZ && oZ(aZ, ZZ, QZ) ? GZ.push({
-             line: aZ.trim(),
-             done: ZZ
-           }) : pZ.push(aZ), "" === aZ.trim() || /^\s*\/\//.test(aZ) || (yZ = aZ)
-         }
-         const rZ = pZ.join("\n").trim(),
-           NZ = rZ.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           gZ = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(NZ);
- ... (5 more removed lines; see GitHub link above)
+     function wh(hh) {
+       let bh, Bh = {},
+         xh = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L155-L158` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L386-L387) · [Before (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L155-L158)

```diff
-         const fZ = KZ.exec(ZZ);
-         if (null === fZ) return !1;
-         const QZ = zZ(ZZ, fZ[0].length);
-         return null !== QZ && /^\s*;?\s*(?:\/\/.*)?$/.test(ZZ.slice(QZ + 1))
+         var kh, Oh;
+         xh in Bh || (Bh[xh] = !0, bh.push(xh), null == (kh = hh.successors(xh)) || kh.forEach(Vh), null == (Oh = hh.predecessors(xh)) || Oh.forEach(Vh))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L160-L171` → after: `L389-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L389-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L389-L423) · [Before (L160-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L160-L171)

```diff
- 
-       function zZ(ZZ, fZ) {
-         let QZ = 0,
-           aZ = null;
-         for (let sZ = fZ; sZ < ZZ.length; sZ++) {
-           const fZ = ZZ[sZ];
-           if (null !== aZ) "\\" === fZ ? sZ++ : fZ === aZ && (aZ = null);
-           else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
-           else if ("([{".includes(fZ)) QZ++;
-           else if (")]}".includes(fZ)) {
-             if (0 === QZ) return sZ;
-             QZ--
+       return hh.nodes().forEach((function(hh) {
+         bh = [], Vh(hh), bh.length && xh.push(bh)
+       })), xh
+     }
+     var lh = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((hh => hh.key))
+         }
+         has(hh) {
+           return hh in this._keyIndices
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L174-L198` → after: `L427-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L427-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L427-L473) · [Before (L174-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L174-L198)

```diff
-         return null
-       }
- 
-       function hZ(ZZ) {
-         const fZ = ZZ.replace(/\/\/.*$/, "").trim();
-         return vZ.test(fZ) && !/[{;]$/.test(fZ)
-       }
- 
-       function oZ(ZZ, fZ, QZ) {
-         var aZ, sZ;
-         if (!pZ.has(null !== (aZ = HZ(ZZ)) && void 0 !== aZ ? aZ : "") || null === fZ.line) return !0;
-         const GZ = gZ(ZZ),
-           yZ = DZ(null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.constants) && void 0 !== sZ ? sZ : []);
-         return null !== GZ && nZ(GZ, fZ.line, yZ)
-       }
- 
- ... (9 more removed lines; see GitHub link above)
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let hh = this._arr.pop();
+           return delete this._keyIndices[hh.key], this._heapify(0), hh.key
+         }
+         decrease(hh, bh) {
+           let Bh = this._keyIndices[hh];
+           if (void 0 === Bh) throw new Error(`Key not found: ${hh}`);
+           let xh = this._arr[Bh].priority;
+           if (bh > xh) throw new Error(`New priority is greater than current priority. Key: ${hh} Old: ${xh} New: ${bh}`);
+           this._arr[Bh].priority = bh, this._decrease(Bh)
+         }
+         _heapify(hh) {
+           let bh = this._arr,
+             Bh = 2 * hh,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L200-L205` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L475-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L475-L485) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L200-L205)

```diff
-         for (let gZ = 1; gZ < Math.max(ZZ.length, pZ.length); gZ++) {
-           var IZ, CZ;
-           const fZ = null !== (IZ = ZZ[gZ]) && void 0 !== IZ ? IZ : yZ[gZ],
-             aZ = null !== (CZ = pZ[gZ]) && void 0 !== CZ ? CZ : yZ[gZ];
-           if (void 0 === fZ || void 0 === aZ) return !1;
-           if ((!GZ || null === NZ(fZ, QZ)) && rZ(fZ) !== rZ(aZ)) return !1
+         for (hh.nodes().forEach((function(hh) {
+             let Bh = hh === bh ? 0 : Number.POSITIVE_INFINITY;
+             Oh[hh] = {
+               distance: Bh,
+               predecessor: ""
+             }, vh.add(hh, Bh)
+           })); vh.size() > 0;) {
+           Vh = vh.removeMin();
+           let hh = Oh[Vh];
+           if (!hh || hh.distance === Number.POSITIVE_INFINITY) break;
+           kh = hh, xh(Vh).forEach(Zh)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L207-L252` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L487-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L487-L504) · [Before (L207-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L207-L252)

```diff
-         return !0
-       }
-       const JZ = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         cZ = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         bZ = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         AZ = /`([^`\n]+)`/g,
-         WZ = 1e3;
- 
-       function SZ(ZZ, fZ) {
-         if (null === fZ || void 0 === fZ || ZZ.length > WZ || !ZZ.includes("api.")) return null;
-         const QZ = new Set([...ZZ.matchAll(sZ.c)].map((ZZ => {
- ... (30 more removed lines; see GitHub link above)
+         return Oh
+       }(hh, String(bh), Bh || Ch, xh || function(bh) {
+         var Bh;
+         return null != (Bh = hh.outEdges(bh)) ? Bh : []
+       })
+     }
+ 
+     function Yh(hh, bh, Bh) {
+       return hh.nodes().reduce((function(xh, Vh) {
+         return xh[Vh] = ih(hh, Vh, bh, Bh), xh
+       }), {})
+     }
+ 
+     function Qh(hh) {
+       let bh = 0,
+         Bh = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L255-L278` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L507-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L507-L530) · [Before (L255-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L255-L278)

```diff
-         var fZ, QZ;
-         if (null === ZZ || void 0 === ZZ) return null;
-         const aZ = (null !== (fZ = ZZ.calls) && void 0 !== fZ ? fZ : []).flatMap((ZZ => {
-             let {
-               name: fZ,
-               strings: QZ,
-               where: aZ
-             } = ZZ;
-             return "onPlayerJoin" !== (0, sZ.d)(aZ) || void 0 === QZ[0] ? [] : "giveItem" === fZ ? [QZ[0]] : "applyEffect" === fZ ? [`the ${QZ[0]} effect`] : []
-           })),
-           GZ = (null !== (QZ = ZZ.messages) && void 0 !== QZ ? QZ : []).filter((ZZ => {
-             let {
-               where: fZ
-             } = ZZ;
-             return "onPlayerJoin" === (0, sZ.d)(fZ)
-           })).slice(0, eZ).map((ZZ => {
- ... (8 more removed lines; see GitHub link above)
+         var vh;
+         let Zh = xh[Oh] = {
+           onStack: !0,
+           lowlink: bh,
+           index: bh++
+         };
+         if (Bh.push(Oh), null == (vh = hh.successors(Oh)) || vh.forEach((function(hh) {
+             if (hh in xh) {
+               let bh = xh[hh];
+               null != bh && bh.onStack && (Zh.lowlink = Math.min(Zh.lowlink, bh.index))
+             } else {
+               kh(hh);
+               let bh = xh[hh];
+               bh && (Zh.lowlink = Math.min(Zh.lowlink, bh.lowlink))
+             }
+           })), Zh.lowlink === Zh.index) {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L281` → after: `L537-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L537-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L537-L583) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L281)

```diff
-       function dZ(ZZ) {
+     function Lh(hh) {
+       return Qh(hh).filter((function(bh) {
+         var Bh;
+         let xh = bh[0];
+         return !!xh && (bh.length > 1 || 1 === bh.length && (null != (Bh = hh.outEdges(xh, xh)) ? Bh : []).length > 0)
+       }))
+     }
+     var ph = () => 1;
+ 
+     function dh(hh, bh, Bh) {
+       return function(hh, bh, Bh) {
+         let xh = {},
+           Vh = hh.nodes();
+         return Vh.forEach((function(hh) {
+           let kh = {};
+           xh[hh] = kh, kh[hh] = {
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L283` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L585-L590) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L283)

```diff
-         return ZZ.length <= 1 ? null !== (fZ = ZZ[0]) && void 0 !== fZ ? fZ : "" : `${ZZ.slice(0,-1).join(", ")} and ${ZZ[ZZ.length-1]}`
+         return null != (Bh = hh.outEdges(bh)) ? Bh : []
+       })
+     }
+     var Ih = class extends Error {
+       constructor(hh) {
+         super(hh), this.name = "CycleException"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L285` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L592) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L285)

```diff
-       const EZ = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+     };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L287-L288` → after: `L594-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L594-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L594-L611) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L287-L288)

```diff
-       function tZ(ZZ) {
-         return new Set(ZZ.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((ZZ => "" === ZZ || EZ.has(ZZ) ? [] : /^(?:minutes?|mins?)$/.test(ZZ) ? ["min"] : /^(?:seconds?|secs?)$/.test(ZZ) ? ["sec"] : [ZZ.length > 3 && ZZ … [truncated]
+     function Jh(hh) {
+       let bh = {},
+         Bh = {},
+         xh = [];
+       if (hh.sinks().forEach((function Vh(kh) {
+           var Oh;
+           if (kh in Bh) throw new Ih;
+           kh in bh || (Bh[kh] = !0, bh[kh] = !0, null == (Oh = hh.predecessors(kh)) || Oh.forEach(Vh), delete Bh[kh], xh.push(kh))
+         })), Object.keys(bh).length !== hh.nodeCount()) throw new Ih;
+       return xh
+     }
+ 
+     function Sh(hh) {
+       try {
+         Jh(hh)
+       } catch (bh) {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L291-L296` → after: `L616-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L616-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L616-L653) · [Before (L291-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L291-L296)

```diff
-       function iZ(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const aZ = tZ(ZZ),
-           sZ = tZ(fZ);
-         return aZ.size >= 2 && aZ.size >= QZ * sZ.size && [...aZ].every((ZZ => sZ.has(ZZ)))
-       }
+     function ah(hh, bh, Bh, xh, Vh) {
+       Array.isArray(bh) || (bh = [bh]);
+       let kh = bh => {
+           var Bh;
+           return null != (Bh = hh.isDirected() ? hh.successors(bh) : hh.neighbors(bh)) ? Bh : []
+         },
+         Oh = {};
+       return bh.forEach((function(bh) {
+         if (!hh.hasNode(bh)) throw new Error("Graph does not have node: " + bh);
+         Vh = Nh(hh, bh, "post" === Bh, Oh, kh, xh, Vh)
+       })), Vh
+     }
+ 
+     function Nh(hh, bh, Bh, xh, Vh, kh, Oh) {
+       return bh in xh || (xh[bh] = !0, Bh || (Oh = kh(Oh, bh)), Vh(bh).forEach((function(bh) {
+         Oh = Nh(hh, bh, Bh, xh, Vh, kh, Oh)
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L299-L300` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L656-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L656-L661) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L299-L300)

```diff
-         var fZ, QZ;
-         return void 0 === ZZ ? null : null !== (fZ = null === (QZ = /\bapi\.(\w+)/.exec(ZZ)) || void 0 === QZ ? void 0 : QZ[1]) && void 0 !== fZ ? fZ : null
+         let Bh = hh.v === xh ? hh.w : hh.v,
+           Vh = Oh.priority(Bh);
+         if (void 0 !== Vh) {
+           let vh = bh(hh);
+           vh < Vh && (kh[Bh] = xh, Oh.decrease(Bh, vh))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L302-L320` → after: `L663-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L663-L674) · [Before (L302-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L302-L320)

```diff
-       const PZ = .7,
-         UZ = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         kZ = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function VZ(ZZ, fZ, QZ, pZ, gZ) {
-         var IZ, KZ;
-         if (null === ZZ || null === fZ || null === gZ || void 0 === gZ || ZZ.length > aZ.t) return null;
-         const vZ = (null !== (IZ = gZ.messages) && void 0 !== IZ ? IZ : []).filter((ZZ => !ZZ.text.includes("\u2026"))),
-           uZ = DZ(gZ.constants),
-           qZ = [];
-         for (const aZ of ZZ.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const fZ = aZ[1],
-             QZ = Object.hasOwn(GZ, fZ) ? GZ[fZ] : void 0,
-             sZ = void 0 === QZ ? null : rZ(ZZ, aZ.index + aZ[0].length),
-             pZ = null === sZ || void 0 === QZ ? null : NZ(sZ[QZ], uZ);
-           null !== pZ && qZ.push({
- ... (3 more removed lines; see GitHub link above)
+       if (0 === hh.nodeCount()) return Vh;
+       hh.nodes().forEach((function(hh) {
+         Oh.add(hh, Number.POSITIVE_INFINITY), Vh.setNode(hh)
+       }));
+       let Rh = hh.nodes()[0];
+       void 0 !== Rh && Oh.decrease(Rh, 0);
+       let nh = !1;
+       for (; Oh.size() > 0;) {
+         if (xh = Oh.removeMin(), xh in kh) Vh.setEdge(xh, kh[xh]);
+         else {
+           if (nh) throw new Error("Input graph is not connected: " + hh);
+           nh = !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L322-L357` → after: `L676-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L676-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L676-L697) · [Before (L322-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L322-L357)

```diff
-         if (/\breplace\b/i.test(fZ)) {
-           var zZ, hZ, oZ;
-           const ZZ = null === (zZ = /`([^`\n]+)`/.exec(fZ)) || void 0 === zZ || null === (hZ = zZ[1]) || void 0 === hZ ? void 0 : hZ.replace(/\s+/g, " ").trim(),
-             QZ = void 0 === ZZ ? void 0 : vZ.find((fZ => void 0 !== fZ.line && fZ.line.replace(/\s+/g, " ").trim() === ZZ));
-           return void 0 !== QZ && 1 === qZ.length && HZ(QZ.line) === qZ[0].name && iZ(qZ[0].text, QZ.text, PZ) && yZ(qZ[0].text) !== yZ(QZ.text) ? {
-             kind: "sameWords",
-             where: QZ.where,
-             line: null !== (oZ = QZ.line) && void 0 !== oZ ? oZ : null,
-             text: QZ.text
-           } : null
-         }
-         const nZ = new Set(gZ.callbacks.map((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return fZ
- ... (20 more removed lines; see GitHub link above)
+         null == (Bh = hh.nodeEdges(xh)) || Bh.forEach(vh)
+       }
+       return Vh
+     }
+ 
+     function zh(hh, bh, Bh, xh) {
+       return function(hh, bh, Bh, xh) {
+         if (void 0 === Bh) return ih(hh, bh, Bh, xh);
+         let Vh = !1,
+           kh = hh.nodes();
+         for (let Oh = 0; Oh < kh.length; Oh++) {
+           let vh = kh[Oh];
+           if (void 0 === vh) continue;
+           let Zh = xh(vh);
+           for (let hh = 0; hh < Zh.length; hh++) {
+             let bh = Zh[hh];
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L360-L361` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L701-L702) · [Before (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L360-L361)

```diff
-         const WZ = bZ.find((ZZ => void 0 !== ZZ.line && /\bapi\.sendMessage\b/.test(ZZ.line))),
-           SZ = UZ.test(`${null!==QZ&&void 0!==QZ?QZ:""}\n${pZ}`);
+         return ih(hh, bh, Bh, xh)
+       }(hh, bh, Bh, null != xh ? xh : bh => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L363-L393` → after: `L704-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L704-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L704-L736) · [Before (L363-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L363-L393)

```diff
-         if ("onPlayerJoin" === cZ && void 0 !== WZ && SZ && qZ.some((ZZ => {
-             let {
-               name: fZ
-             } = ZZ;
-             return "sendMessage" === fZ
-           }))) return {
-           kind: "secondMessage",
-           where: WZ.where,
-           line: null !== (LZ = WZ.line) && void 0 !== LZ ? LZ : null,
-           text: WZ.text
-         };
-         const eZ = (null !== (KZ = gZ.calls) && void 0 !== KZ ? KZ : []).filter((ZZ => "giveItem" === ZZ.name && (0, sZ.d)(ZZ.where) === cZ && void 0 !== ZZ.strings[0]));
-         return kZ.test(null !== QZ && void 0 !== QZ ? QZ : "") && ZZ.split("\n").some((ZZ => /\bapi\.giveItem\s*\(/.test(ZZ) && null !== CZ(ZZ, fZ, gZ, !0))) && eZ.length > 0 ? {
-           kind: "gives",
-           where: cZ,
-           items: [...new Set(eZ.map((ZZ => ZZ.strings[0])))]
- ... (15 more removed lines; see GitHub link above)
+         return null != (Bh = hh.outEdges(bh)) ? Bh : []
+       })
+     }
+     var ch = Zh;
+ 
+     function Dh(hh, bh, Bh, xh) {
+       let Vh = xh;
+       for (; hh.hasNode(Vh);) Vh = uh(xh);
+       return Bh.dummy = bh, hh.setNode(Vh, Bh), Vh
+     }
+ 
+     function jh(hh) {
+       let bh = new ch({
+         multigraph: hh.isMultigraph()
+       }).setGraph(hh.graph());
+       return hh.nodes().forEach((Bh => {
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L395-L408` → after: `L738-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L738-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L738-L769) · [Before (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L395-L408)

```diff
-     },
-     10085: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         b: () => sZ,
-         c: () => aZ,
-         d: () => GZ,
-         g: () => pZ,
-         j: () => yZ
-       });
-       const aZ = /\b(?:on[A-Z]\w*|tick)\b/g,
-         sZ = /tick|loop|update/i;
- 
-       function GZ(ZZ) {
-         return ZZ.split(" > ")[0].trim()
+     }
+ 
+     function Gh(hh) {
+       let bh = hb(Uh(hh) + 1).map((() => []));
+       return hh.nodes().forEach((Bh => {
+         let xh = hh.node(Bh),
+           Vh = xh.rank;
+         void 0 !== Vh && (bh[Vh] || (bh[Vh] = []), bh[Vh][xh.order] = Bh)
+       })), bh
+     }
+ 
+     function yh(hh, bh, Bh, xh) {
+       let Vh = {
+         width: 0,
+         height: 0
+       };
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L410-L412` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L771-L787) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L410-L412)

```diff
- 
-       function pZ(ZZ) {
-         return ZZ.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((ZZ => ZZ.split(">").map((ZZ => ZZ.trim()))))
+       return hh(...bh)
+     }
+ 
+     function Uh(hh) {
+       let bh = hh.nodes().map((bh => {
+         let Bh = hh.node(bh).rank;
+         return void 0 === Bh ? Number.MIN_VALUE : Bh
+       }));
+       return rh(Math.max, bh)
+     }
+ 
+     function Ah(hh, bh) {
+       let Bh = Date.now();
+       try {
+         return bh()
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L414-L415` → after: `L789-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L789-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L789-L913) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L414-L415)

```diff
- 
-       function yZ(ZZ) {
+     }
+ 
+     function Mh(hh, bh) {
+       return bh()
+     }
+     var Eh = 0;
+ 
+     function uh(hh) {
+       return hh + "" + ++Eh
+     }
+ 
+     function hb(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == bh && (bh = hh, hh = 0);
+       let xh = hh => hh < bh;
+       Bh < 0 && (xh = hh => bh < hh);
+ ... (109 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L417-L443` → after: `L915-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L915-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L915-L960) · [Before (L417-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L417-L443)

```diff
-         const QZ = ZZ.trim(),
-           aZ = null === (fZ = /^\((.*)\)$/.exec(QZ)) || void 0 === fZ ? void 0 : fZ[1];
-         if (void 0 === aZ) return QZ;
-         let sZ = 0;
-         for (const GZ of aZ)
-           if (sZ += "(" === GZ ? 1 : ")" === GZ ? -1 : 0, sZ < 0) return QZ;
-         return aZ.trim()
-       }
-     },
-     10075: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         b: () => WZ,
-         c: () => SZ
-       });
-       var aZ = QZ(10036),
-         sZ = QZ(8460);
- ... (11 more removed lines; see GitHub link above)
+         let Vh, kh = [],
+           Oh = bh[bh.length - 1],
+           vh = bh[0];
+         for (; hh.nodeCount();) {
+           for (; Vh = vh.dequeue();) ob(hh, bh, Bh, Vh);
+           for (; Vh = Oh.dequeue();) ob(hh, bh, Bh, Vh);
+           if (hh.nodeCount())
+             for (let Oh = bh.length - 2; Oh > 0; --Oh)
+               if (Vh = null == (xh = bh[Oh]) ? void 0 : xh.dequeue(), Vh) {
+                 kh = kh.concat(ob(hh, bh, Bh, Vh, !0) || []);
+                 break
+               }
+         }
+         return kh
+       }(Bh.graph, Bh.buckets, Bh.zeroIdx).flatMap((bh => hh.outEdges(bh.v, bh.w) || []))
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L445-L460` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L962-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L962-L965) · [Before (L445-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L445-L460)

```diff
-       function KZ(ZZ, fZ, QZ) {
-         let aZ = 0,
-           sZ = fZ;
-         for (; sZ >= 0 && sZ < ZZ.length; sZ += QZ) {
-           const fZ = ZZ[sZ],
-             GZ = 1 === QZ ? ")]}" : "([{";
-           if ((1 === QZ ? "([{" : ")]}").includes(fZ)) aZ++;
-           else if (GZ.includes(fZ)) {
-             if (0 === aZ) break;
-             aZ--
-           } else if (0 === aZ) {
-             const aZ = 1 === QZ ? ZZ.slice(sZ, sZ + 2) : ZZ.slice(sZ - 1, sZ + 1),
-               GZ = ">" === fZ && "=" === ZZ[sZ - 1];
-             if ("&&" === aZ || "||" === aZ || "?:,;".includes(fZ) || "=" === fZ && "<=" !== aZ && ">=" !== aZ || GZ) break;
-             if ("!" === fZ && -1 === QZ && "=" !== ZZ[sZ + 1]) return null
-           }
+         function kh(bh) {
+           Object.hasOwn(Vh, bh) || (Vh[bh] = !0, xh[bh] = !0, hh.outEdges(bh).forEach((hh => {
+             Object.hasOwn(xh, hh.w) ? Bh.push(hh) : kh(hh.w)
+           })), delete xh[bh])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L479-L481` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L968-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L968-L973) · [Before (L479-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L479-L481)

```diff
-       function hZ(ZZ) {
-         return ZZ.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
+         function Oh(kh) {
+           var vh;
+           Object.hasOwn(Vh, kh) || (Vh[kh] = !0, xh[kh] = !0, null == (vh = hh.outEdges(kh)) || vh.forEach((Vh => {
+             var vh, Zh;
+             Object.hasOwn(xh, Vh.w) || (null == (vh = bh.node(kh)) ? void 0 : vh.rank) > (null == (Zh = bh.node(Vh.w)) ? void 0 : Zh.rank) && function(hh, bh, Bh) {
+               let xh = new Set;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L483-L491` → after: `L975-L1190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L975-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L975-L1190) · [Before (L483-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L483-L491)

```diff
-       function oZ(ZZ) {
-         const fZ = hZ(ZZ);
-         return /^(?:cost|price)$/.test(fZ.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(fZ[0]) || /^(?:needed|required)$/.test(fZ.at(-1)) ? {
-           bigger: "bigger = players need more",
-           smaller: "smaller = players need less"
-         } : null
+               function Vh(bh) {
+                 var kh;
+                 if (hh.sources().includes(bh)) return !0;
+                 xh.add(bh);
+                 for (let Oh of null != (kh = hh.inEdges(bh)) ? kh : [])
+                   if ((Oh.v !== Bh.v || Oh.w !== Bh.w) && !xh.has(Oh.v) && Vh(Oh.v)) return !0;
+                 return !1
+               }
+               return Vh(bh)
+             }(hh, Vh.w, Vh) ? Bh.push(Vh) : Oh(Vh.w)
+           })), delete xh[kh])
+         }
+         let vh = kh;
+         return bh && "function" == typeof bh.node && (vh = Oh), hh.sources().forEach(vh), hh.nodes().forEach(vh), Bh
+       }(hh, null != bh ? bh : null)).forEach((bh => {
+         let Bh = hh.edge(bh);
+ ... (200 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L493-L507` → after: `L1192-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1192-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1192-L1216) · [Before (L493-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L493-L507)

```diff
-       const nZ = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const JZ = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         cZ = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function bZ(ZZ, fZ, QZ) {
-         let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           pZ = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (fZ.length > gZ) return null;
-         if (aZ) return {
-           hint: `a bigger ${ZZ} makes \`${fZ}\` true later, so it lasts longer`,
-           ...vZ
-         };
-         const yZ = `a bigger ${ZZ} makes \`${fZ}\` true ${QZ?"more":"less"} often`,
+     };
+     var gb = tb;
+ 
+     function Fb(hh) {
+       ib(hh)
+     }
+     var sb = function(hh) {
+       let bh = function(hh) {
+           let bh = {},
+             Bh = 0;
+ 
+           function xh(Vh) {
+             let kh = Bh;
+             hh.children(Vh).forEach(xh), bh[Vh] = {
+               low: kh,
+               lim: Bh++
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L509-L514` → after: `L1218-L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1218-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1218-L1229) · [Before (L509-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L509-L514)

```diff
-             var sZ, GZ;
-             if (null === fZ || ! function(ZZ) {
-                 const fZ = hZ(ZZ);
-                 return fZ.includes("void") || fZ.includes("height") || "y" === fZ.at(-1) && fZ.some((ZZ => cZ.test(ZZ)))
-               }(ZZ) || !JZ.test(fZ)) return null;
-             const [pZ, yZ] = aZ ? ["sooner", "later"] : ["later", "sooner"], rZ = null !== QZ && /^-?\d+(?:\.\d+)?$/.test(QZ.trim()) ? Number(QZ) : null, NZ = null !== (sZ = null === QZ || void 0 === QZ || null === (GZ = QZ.trim().split(".")[1]) || void 0 === GZ ? void 0 : GZ.len … [truncated]
+             let Vh, kh = [],
+               Oh = [],
+               vh = Math.min(bh[Bh].low, bh[xh].low),
+               Zh = Math.max(bh[Bh].lim, bh[xh].lim);
+             Vh = Bh;
+             do {
+               Vh = hh.parent(Vh), kh.push(Vh)
+             } while (Vh && (bh[Vh].low > vh || Zh > bh[Vh].lim));
+             let Rh = Vh,
+               nh = xh;
+             for (;
+               (nh = hh.parent(nh)) !== Rh;) Oh.push(nh);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L516-L518` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1231-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1231-L1232) · [Before (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L516-L518)

```diff
-               bigger: `higher = players are caught ${pZ}`,
-               smaller: `lower = players are caught ${yZ}`,
-               example: IZ
+               path: kh.concat(Oh.reverse()),
+               lca: Rh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L520-L529` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1234-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1234-L1244) · [Before (L520-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L520-L529)

```diff
-           }(ZZ, sZ, GZ, QZ !== pZ);
-         var NZ;
-         return null === rZ ? QZ && null !== sZ && zZ.test(sZ) ? {
-           hint: yZ,
-           ...qZ
-         } : {
-           hint: yZ,
-           ...null !== (NZ = oZ(ZZ)) && void 0 !== NZ ? NZ : {
-             bigger: null,
-             smaller: null
+           }(hh, bh, Vh.v, Vh.w),
+           Oh = kh.path,
+           vh = kh.lca,
+           Zh = 0,
+           Rh = Oh[Zh],
+           nh = !0;
+         for (; Bh !== Vh.w;) {
+           if (xh = hh.node(Bh), nh) {
+             for (;
+               (Rh = Oh[Zh]) !== vh && hh.node(Rh).maxRank < xh.rank;) Zh++;
+             Rh === vh && (nh = !1)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L531-L534` → after: `L1246-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1246-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1246-L1250) · [Before (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L531-L534)

```diff
-         } : {
-           hint: `${yZ}: ${rZ.bigger}${rZ.example}`,
-           bigger: rZ.bigger,
-           smaller: rZ.smaller
+           if (!nh) {
+             for (; Zh < Oh.length - 1 && hh.node(Oh[Zh + 1]).minRank <= xh.rank;) Zh++;
+             Rh = Oh[Zh]
+           }
+           void 0 !== Rh && hh.setParent(Bh, Rh), Bh = hh.successors(Bh)[0]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L536` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1252-L1253) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L536)

```diff
-       }
+       }))
+     };
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L538-L570` → after: `L1255-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1255-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1255-L1258) · [Before (L538-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L538-L570)

```diff
-       function AZ(ZZ, fZ) {
-         const QZ = (0, aZ.e)(ZZ);
-         if (function(ZZ, fZ) {
-             const QZ = new RegExp(`^\\s*${(0,aZ.e)(ZZ)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...fZ.matchAll(/\bsetTimeout\s*\(/g)].some((ZZ => {
-               const aZ = function(ZZ, fZ) {
-                 let QZ = 0,
-                   aZ = null,
-                   sZ = -1;
-                 for (let GZ = fZ; GZ < ZZ.length; GZ++) {
-                   const fZ = ZZ[GZ];
-                   if (null !== aZ) "\\" === fZ ? GZ++ : fZ === aZ && (aZ = null);
-                   else if ('"' === fZ || "'" === fZ || "`" === fZ) aZ = fZ;
-                   else if ("([{".includes(fZ)) QZ++;
-                   else if (")]}".includes(fZ)) {
-                     if (0 === QZ) return -1 === sZ ? null : ZZ.slice(sZ + 1, GZ);
- ... (17 more removed lines; see GitHub link above)
+     function qb(hh) {
+       let bh = Dh(hh, "root", {}, "_root"),
+         Bh = function(hh) {
+           let bh = {};
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L572` → after: `L1260-L1288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1260-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1260-L1288) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L572)

```diff
-       function WZ(ZZ, fZ) {
+           function Bh(xh, Vh) {
+             let kh = hh.children(xh);
+             kh && kh.length && kh.forEach((hh => Bh(hh, Vh + 1))), bh[xh] = Vh
+           }
+           return hh.children(xb).forEach((hh => Bh(hh, 1))), bh
+         }(hh),
+         xh = Object.values(Bh),
+         Vh = rh(Math.max, xh) - 1,
+         kh = 2 * Vh + 1;
+       hh.graph().nestingRoot = bh, hh.edges().forEach((bh => hh.edge(bh).minlen *= kh));
+       let Oh = function(hh) {
+         return hh.edges().reduce(((bh, Bh) => bh + hh.edge(Bh).weight), 0)
+       }(hh) + 1;
+       hh.children(xb).forEach((xh => {
+         zb(hh, bh, kh, Oh, Vh, Bh, xh)
+       })), hh.graph().nodeRankFactor = kh
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L574-L593` → after: `L1290-L1448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1290-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1290-L1448) · [Before (L574-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L574-L593)

```diff
-         return null !== (QZ = function(ZZ, fZ, QZ) {
-           const GZ = `${(0,aZ.e)(ZZ)}(?![\\w$])`,
-             gZ = ZZ => (0, sZ.h)(ZZ, new RegExp(GZ), sZ.o).length > 0;
-           for (const aZ of (0, sZ.h)(fZ, new RegExp(GZ, "g"), sZ.o)) {
-             const GZ = fZ.slice(0, aZ.index),
-               vZ = fZ.slice(aZ.index + ZZ.length),
-               uZ = (0, sZ.h)(GZ, pZ, (0, sZ.k)("<>=!"))[0];
-             if (void 0 !== uZ && rZ.test(vZ)) {
-               const aZ = uZ[1],
-                 sZ = KZ(fZ, GZ.length - uZ[0].length - 1, -1);
-               if (null !== sZ && !gZ(sZ)) {
-                 const fZ = aZ.startsWith(">") && CZ(ZZ) && IZ.test(sZ);
-                 return bZ(ZZ, `${sZ} ${aZ} ${ZZ}`, aZ.startsWith("<"), fZ, sZ, QZ, nZ.test(vZ))
-               }
-             }
-             const qZ = yZ.exec(vZ);
- ... (4 more removed lines; see GitHub link above)
+         zb(hh, bh, Bh, xh, Vh, kh, vh);
+         let oh = hh.node(vh),
+           Wh = oh.borderTop ? oh.borderTop : vh,
+           Th = oh.borderBottom ? oh.borderBottom : vh,
+           Hh = oh.borderTop ? xh : 2 * xh,
+           th = Wh !== Th ? 1 : Vh - (null != (Zh = kh[Oh]) ? Zh : 0) + 1;
+         hh.setEdge(Rh, Wh, {
+           weight: Hh,
+           minlen: th,
+           nestingEdge: !0
+         }), hh.setEdge(Th, nh, {
+           weight: Hh,
+           minlen: th,
+           nestingEdge: !0
+         })
+       })), hh.parent(Oh) || hh.setEdge(bh, Rh, {
+ ... (143 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L645-L651` → after: `L1452-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1452-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1452-L1496) · [Before (L645-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L645-L651)

```diff
-         function vZ(ZZ) {
-           var fZ, QZ, aZ, sZ;
-           const GZ = rZ(ZZ, 1 / 0);
-           if ("" === GZ) return "empty";
-           const pZ = null !== (fZ = null === (QZ = GZ.match(IZ)) || void 0 === QZ ? void 0 : QZ.length) && void 0 !== fZ ? fZ : 0,
-             yZ = null !== (aZ = null === (sZ = GZ.match(KZ)) || void 0 === sZ ? void 0 : sZ.length) && void 0 !== aZ ? aZ : 0;
-           return pZ > 0 && (CZ.test(GZ) ? pZ >= yZ : pZ >= 2 && pZ > yZ) ? "updateNotes" : "description"
+           function xh(bh) {
+             return Bh => {
+               Bh.in.push(bh), 0 === --Bh.indegree && hh.push(Bh)
+             }
+           }
+           for (; hh.length;) {
+             let Vh = hh.pop();
+             bh.push(Vh), Vh.in.reverse().forEach(Bh(Vh)), Vh.out.forEach(xh(Vh))
+           }
+           return bh.filter((hh => !hh.merged)).map((hh => bb(hh, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Bh).filter((hh => !hh.indegree)))
+     }
+ 
+     function Eb(hh, bh, Bh, xh, Vh) {
+       let kh = {},
+         Oh = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L653-L655` → after: `L1498-L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1498-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1498-L1562) · [Before (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L653-L655)

```diff
- 
-         function uZ(ZZ) {
-           return `game-text-${ZZ}`
+       }(vh, Oh, !!Zh));
+       for (let [Xh, Kh] of Object.entries(kh)) {
+         let hh = nh.findIndex((hh => hh.vs[0] === Xh));
+         nh.splice(hh + 1, 0, Kh)
+       }
+       th = ub(Wh, oh, th), nh.forEach((hh => {
+         th += hh.vs.length, Wh.push(hh.vs), Th += hh.barycenter * hh.weight, Hh += hh.weight, th = ub(Wh, oh, th)
+       }));
+       let fh = {
+         vs: Wh.flat(1)
+       };
+       return Hh && (fh.barycenter = Th / Hh, fh.weight = Hh), fh
+     }
+ 
+     function ub(hh, bh, Bh) {
+       let xh;
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L657-L661` → after: `L1564-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1564-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1564-L1595) · [Before (L657-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L657-L661)

```diff
- 
-         function qZ() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       }));
+       let Yh = Mb(ih, Bh);
+       ! function(hh, bh) {
+         hh.forEach((hh => {
+           hh.vs = hh.vs.flatMap((hh => bh[hh] ? bh[hh].vs : hh))
+         }))
+       }(Yh, Ch);
+       let Qh = {},
+         Lh = !1;
+       for (let dh = 0; dh < Yh.length; dh++)
+         for (let bh = dh + 1; bh < Yh.length; bh++)
+           if (Yh[dh] && Yh[bh] && null != (kh = Yh[dh]) && kh.barycenter && null != (Oh = Yh[bh]) && Oh.barycenter && (null == (vh = Yh[dh]) ? void 0 : vh.barycenter) === Yh[bh].barycenter) {
+             let Bh = null != (Rh = null == (Zh = Yh[dh]) ? void 0 : Zh.vs[0]) ? Rh : "",
+               xh = null != (oh = null == (nh = Yh[bh]) ? void 0 : nh.vs[0]) ? oh : "",
+               Vh = hh.node(Bh),
+               kh = hh.node(xh);
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L663-L668` → after: `L1597-L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1597-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1597-L1639) · [Before (L663-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L663-L668)

```diff
-         const zZ = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function hZ(ZZ, fZ) {
-           let QZ = fZ;
-           for (let aZ = ""; QZ !== aZ;) aZ = QZ, QZ = QZ.replace(zZ, "");
-           return `<${ZZ}>\n${QZ}\n</${ZZ}>`
+       }
+       return Object.defineProperty(ph, "result", {
+         value: ph,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(ph, "usedBias", {
+         value: Lh,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), ph
+     }
+ 
+     function bB(hh, bh, Bh, xh) {
+       xh || (xh = hh.nodes());
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L670-L681` → after: `L1641-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1641-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1641-L1661) · [Before (L670-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L670-L681)

```diff
-         const oZ = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           nZ = .15,
-           JZ = 100,
-           cZ = "Messages my game sends";
+       })), kh
+     }
+ 
+     function BB(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof bh.customOrder) return void bh.customOrder(hh, BB);
+       let xh = Uh(hh),
+         Vh = xB(hh, hb(1, xh + 1), "inEdges"),
+         kh = xB(hh, hb(xh - 1, -1, -1), "outEdges"),
+         Oh = rb(hh, Bh);
+       if (kB(hh, Oh), bh.disableOptimalOrderHeuristic) return;
+       let vh, Zh = Number.POSITIVE_INFINITY,
+         Rh = bh.constraints || [];
+       for (let nh = 0, oh = 0; oh < 4; ++nh, ++oh) {
+         VB(nh % 2 ? Vh : kh, nh % 4 >= 2, Rh, Bh), Oh = Gh(hh);
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L683-L706` → after: `L1663-L1695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1663-L1695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1663-L1695) · [Before (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L683-L706)

```diff
-         function bZ(ZZ) {
-           return ZZ.map((ZZ => {
-                 let {
-                   text: fZ,
-                   where: QZ,
-                   line: aZ
-                 } = ZZ;
-                 return void 0 === aZ ? `- ${QZ}: ${JSON.stringify(gZ(fZ,JZ))}` : `- ${QZ}, current line ${sZ=aZ,sZ.includes("`")?`\`\` ${sZ} \`\``: `\`${sZ}\``
-               }
-               `;var sZ}))}const AZ=/[<>*/%+]|-\s*[\w(]|[!=]==?/,WZ=.2;function SZ(ZZ){return ZZ>=1e3?Math.round(ZZ/100)/10+"k":String(ZZ)}function LZ(ZZ,fZ){return ZZ.length>fZ?`
-               $ {
-                 NZ(ZZ, fZ - 2)
-               }
-               \u2026.
-               `:ZZ}function eZ(ZZ,fZ,QZ){const aZ=[];let sZ=0;for(const[GZ,pZ]of ZZ.entries()){const yZ=ZZ.length-GZ-1,rZ=yZ>0?QZ(yZ).length+1:0;if(sZ+pZ.length+1+rZ>fZ){const sZ=ZZ.length-GZ;return 0===aZ.length&&QZ(sZ).length>fZ?[]:[...aZ,QZ(sZ)]}aZ.push(pZ),sZ+=pZ.length+1}ret … [truncated]
-               $ {
- ... (8 more removed lines; see GitHub link above)
+     function xB(hh, bh, Bh) {
+       let xh = new Map,
+         Vh = (hh, bh) => {
+           xh.has(hh) || xh.set(hh, []), xh.get(hh).push(bh)
+         };
+       for (let kh of hh.nodes()) {
+         let bh = hh.node(kh);
+         if ("number" == typeof bh.rank && Vh(bh.rank, kh), "number" == typeof bh.minRank && "number" == typeof bh.maxRank)
+           for (let hh = bh.minRank; hh <= bh.maxRank; hh++) hh !== bh.rank && Vh(hh, kh)
+       }
+       return bh.map((function(bh) {
+         return bB(hh, bh, Bh, xh.get(bh) || [])
+       }))
+     }
+ 
+     function VB(hh, bh, Bh, xh) {
+ ... (17 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L708-L712` → after: `L1697-L1740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1697-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1697-L1740) · [Before (L708-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L708-L712)

```diff
-               `:"";return`
-               $ {
-                 rZ
-               }($ {
-                   QZ
+             }))
+           }(hh, kh, vh.vs)
+       }))
+     }
+ 
+     function kB(hh, bh) {
+       Object.values(bh).forEach((bh => bh.forEach(((bh, Bh) => hh.node(bh).order = Bh))))
+     }
+ 
+     function OB(hh, bh, Bh) {
+       if (bh > Bh) {
+         let hh = bh;
+         bh = Bh, Bh = hh
+       }
+       let xh = hh[bh];
+       xh || (hh[bh] = xh = {}), xh[Bh] = !0
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L714-L715` → after: `L1742-L1747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1742-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1742-L1747) · [Before (L714-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L714-L715)

```diff
-                 $ {
-                   GZ || pZ ? "" : ", not in my code yet"
+                 if (Oh && (Rh += Bh ? Oh : -Oh), Oh = void 0, Rh += (vh.dummy ? bh : hh) / 2, Rh += (Zh.dummy ? bh : hh) / 2, Rh += Zh.width / 2, Object.hasOwn(Zh, "labelpos")) switch (Zh.labelpos.toLowerCase()) {
+                   case "l":
+                     Oh = Zh.width / 2;
+                     break;
+                   case "r":
+                     Oh = -Zh.width / 2
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L717-L748` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1749) · [Before (L717-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L717-L748)

```diff
-                 $ {
-                   NZ
-                 })`})),rZ=QZ?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
-               Code goes in the callback
-               for what it does, naming its parameters as here: $ {
-                 yZ.join(", ")
-               }.$ {
-                 rZ
-               }
-               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
-               t parse / ;
- 
-               function PZ(ZZ) {
-                 return ZZ.omitted.some((ZZ => HZ.test(ZZ)))
-               }
-               const UZ = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), kZ = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, VZ = /snapshot|balance|heartbeat|periodic|autosave/i;
- ... (16 more removed lines; see GitHub link above)
+                 return Oh && (Rh += Bh ? Oh : -Oh), Rh
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L750-L789` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1751-L1761) · [Before (L750-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L750-L789)

```diff
- 
-               function OZ(ZZ, fZ, QZ) {
-                 var sZ;
-                 let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fZ.length;
-                 const yZ = ZZ => Math.floor(QZ * oZ[ZZ]),
-                   rZ = [],
-                   NZ = ZZ.sources.map((ZZ => `${ZZ.name} (${SZ(ZZ.chars)} characters)`)),
-                   IZ = `Code: ${SZ(ZZ.totalChars)} characters, ${ZZ.codeBlockCount} code block${1===ZZ.codeBlockCount?"":"s"}, ${ZZ.style}. Largest: ${NZ.join(", ")}.`;
-                 rZ.push(LZ(IZ, yZ("sources")));
-                 const CZ = new Map;
-                 for (const aZ of ZZ.events) {
-                   var KZ;
-                   const ZZ = aZ.isLiteralType ? aZ.eventType : `(${aZ.eventType})`;
-                   CZ.set(ZZ, [...null !== (KZ = CZ.get(ZZ)) && void 0 !== KZ ? KZ : [], aZ])
-                 }
-                 const vZ = new Map([...CZ].map((ZZ => {
- ... (24 more removed lines; see GitHub link above)
+             }(kh.nodesep, kh.edgesep, xh);
+           return bh.forEach((bh => {
+             let xh;
+             bh.forEach((bh => {
+               let kh = Bh[bh];
+               if (void 0 !== kh) {
+                 if (Vh.setNode(kh), void 0 !== xh) {
+                   let vh = Bh[xh];
+                   if (void 0 !== vh) {
+                     let Bh = Vh.edge(vh, kh);
+                     Vh.setEdge(vh, kh, Math.max(Oh(hh, bh, xh), Bh || 0))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L975-L978` → after: `L1771-L1826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1771-L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1771-L1826) · [Before (L975-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L975-L978)

```diff
-               function rZ(ZZ) {
-                 const fZ = new Map;
-                 for (const {
-                     name: GZ
+       function Zh(hh, bh) {
+         let Bh = Oh.nodes().slice(),
+           xh = {},
+           Vh = Bh.pop();
+         for (; Vh;) {
+           if (xh[Vh]) hh(Vh);
+           else {
+             xh[Vh] = !0, Bh.push(Vh);
+             for (let hh of bh(Vh)) Bh.push(hh)
+           }
+           Vh = Bh.pop()
+         }
+       }
+       return Zh((function(hh) {
+         let bh = Oh.inEdges(hh);
+         kh[hh] = bh ? bh.reduce(((hh, bh) => {
+ ... (40 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L980-L1008` → after: `L1828-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1828-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1828-L1852) · [Before (L980-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L980-L1008)

```diff
-                   of ZZ) {
-                   var QZ, aZ, sZ;
-                   const ZZ = null !== (QZ = null === (aZ = yZ(GZ)) || void 0 === aZ ? void 0 : aZ.key) && void 0 !== QZ ? QZ : GZ;
-                   fZ.set(ZZ, (null !== (sZ = fZ.get(ZZ)) && void 0 !== sZ ? sZ : 0) + 1)
-                 }
-                 return fZ
-               }
- 
-               function NZ(ZZ, fZ) {
-                 var QZ;
-                 const aZ = null === (QZ = yZ(ZZ)) || void 0 === QZ ? void 0 : QZ.key;
-                 return void 0 !== aZ && 1 === fZ.get(aZ) ? aZ : null
-               }
- 
-               function gZ(ZZ) {
-                 const fZ = ZZ.trim();
- ... (13 more removed lines; see GitHub link above)
+                 }(hh, bh),
+                 nh = Rh ? hh.node(Rh).order : Oh;
+               (Rh || bh === vh) && (xh.slice(kh, Zh + 1).forEach((bh => {
+                 let xh = hh.predecessors(bh);
+                 xh && xh.forEach((xh => {
+                   let kh = hh.node(xh),
+                     Oh = kh.order;
+                   (Oh < Vh || nh < Oh) && (!kh.dummy || !hh.node(bh).dummy) && OB(Bh, xh, bh)
+                 }))
+               })), kh = Zh + 1, Vh = nh)
+             })), xh
+           })), Bh
+         }(hh, xh), function(hh, bh) {
+           let Bh = {};
+ 
+           function xh(bh, xh, Vh, kh, Oh) {
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1010-L1085` → after: `L1854-L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1854-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1854-L1866) · [Before (L1010-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L1010-L1085)

```diff
- 
-               function CZ(ZZ) {
-                 return null === ZZ || void 0 === ZZ ? null : new Map(ZZ.constants.flatMap((ZZ => {
-                   const fZ = IZ(ZZ);
-                   return null === fZ ? [] : [
-                     [ZZ.name, fZ]
-                   ]
-                 })))
-               }
- 
-               function KZ(ZZ) {
-                 const fZ = IZ(ZZ);
-                 if (null === fZ) return null;
-                 const QZ = yZ(ZZ.name);
-                 return `current line \`${fZ}\`${null===QZ?"":` inside \`${QZ.object}\``}`
-               }
- ... (60 more removed lines; see GitHub link above)
+             }))
+           }
+           return bh.length && bh.reduce((function(bh, Bh) {
+             let Vh = -1,
+               kh = -1,
+               Oh = 0;
+             return Bh.forEach(((vh, Zh) => {
+               if ("border" === hh.node(vh).dummy) {
+                 let bh = hh.predecessors(vh);
+                 if (bh && bh.length) {
+                   let vh = bh[0];
+                   if (void 0 === vh) return;
+                   kh = hh.node(vh).order, xh(Bh, Oh, Zh, Vh, kh), Oh = Zh, Vh = kh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1088-L1188` → after: `L1869-L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1869-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1869-L1915) · [Before (L1088-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L1088-L1188)

```diff
- 
-               function bZ(ZZ, fZ) {
-                 return ZZ === fZ || fZ.startsWith(`${ZZ}.`)
-               }
-             }, 10036: (ZZ, fZ, QZ) => {
-               QZ.d(fZ, {
-                 A: () => cZ,
-                 B: () => qZ,
-                 E: () => oZ,
-                 G: () => JZ,
-                 H: () => hZ,
-                 K: () => IZ,
-                 N: () => NZ,
-                 Q: () => KZ,
-                 b: () => vZ,
-                 d: () => yZ,
- ... (85 more removed lines; see GitHub link above)
+               xh(Bh, Oh, Bh.length, kh, bh.length)
+             })), Bh
+           })), Bh
+         }(hh, xh)),
+         kh = {};
+       ["u", "d"].forEach((Oh => {
+         Bh = "u" === Oh ? xh : Object.values(xh).reverse(), ["l", "r"].forEach((xh => {
+           "r" === xh && (Bh = Bh.map((hh => Object.values(hh).reverse())));
+           let vh = function(hh, bh, Bh, xh, Vh) {
+               let kh = {},
+                 Oh = {},
+                 vh = {};
+               return bh.forEach((hh => {
+                 hh.forEach(((hh, bh) => {
+                   kh[hh] = hh, Oh[hh] = hh, vh[hh] = bh
+                 }))
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1191-L1193` → after: `L1961-L2600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R1961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L1961-L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/168.js#L1961-L2600) · [Before (L1191-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/168.js#L1191-L1193)

```diff
-           };
-           Object.freeze(modules);
-           for (const ZZ in modules) Object.freeze(modules[ZZ]);
+             let Oh = Object.values(hh).map((hh => {
+               let bh = hh[xh];
+               return void 0 !== bh ? bh : 0
+             })).sort(((hh, bh) => hh - bh));
+             return ((null != (Vh = Oh[1]) ? Vh : 0) + (null != (kh = Oh[2]) ? kh : 0)) / 2
+           })) : {}
+         }(kh, hh.graph().align)
+     }
+ 
+     function nB(hh, bh, Bh) {
+       var xh;
+       if (!Bh) return !1;
+       let Vh = null == (xh = bh.node(hh)) ? void 0 : xh.edgeObj;
+       if (!Vh || bh.node(hh).edgeLabel.reversed) return !1;
+       let kh = Bh.indexOf(null == Vh ? void 0 : Vh.v),
+         Oh = Bh.indexOf(null == Vh ? void 0 : Vh.w);
+ ... (624 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L189` → after: `L4-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L1193) · [Before (L4-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L189)

```diff
-   10057: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
- ... (170 more removed lines; see GitHub link above)
+     10110: (hh, bh, Bh) => {
+       Bh.d(bh, {
+         A: () => th,
+         C: () => Jh,
+         e: () => gh,
+         h: () => Rh,
+         k: () => Wh,
+         n: () => Lh,
+         r: () => ch,
+         t: () => Xh,
+         u: () => oh,
+         x: () => Zh
+       });
+       var xh = Bh(10073),
+         Vh = Bh(10112);
+       const kh = {
+ ... (1174 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   11001: (ZZ, fZ, QZ) => {
+   10093: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L7)

```diff
-       e: () => pZ,
-       f: () => yZ
+       e: () => xh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L159-L177` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L9-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/170.js#L9-L47) · [Before (L159-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/170.js#L159-L177)

```diff
-         timeout: {
-           ok: "retry_ok:timeout",
-           failed: "retry_failed:timeout",
-           unreadable: "retry_skipped_flag_unreadable:timeout"
-         },
-         network: {
-           ok: "retry_ok:network",
-           failed: "retry_failed:network",
-           unreadable: "retry_skipped_flag_unreadable:network"
-         },
-         matchmake: {
-           ok: "retry_ok:matchmake",
-           failed: "retry_failed:matchmake",
-           unreadable: "retry_skipped_flag_unreadable:matchmake"
-         },
-         place_gone: {
- ... (3 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L180-L864` → after: `L50-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L50-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/170.js#L50-L155) · [Before (L180-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/170.js#L180-L864)

```diff
-       wZ = new Set([...PZ.c, "seat_timeout"]);
- 
-     function jZ(ZZ, fZ) {
-       if (!ZZ.isError() || fZ.direct || fZ.review) return null;
-       const {
-         code: QZ,
-         debugResult: aZ
-       } = ZZ.asError(), {
-         GZ: GZ,
-         gameRefused: pZ,
-         rematch: yZ,
-         gameServerUnreachable: rZ,
-         joinFailure: NZ,
-         error: gZ
-       } = aZ;
-       return !0 === GZ || !0 === pZ || !0 === yZ ? null : QZ === sZ.n.REQUEST_TO_MATCHMAKING ? (0, lZ.b)(gZ) && !fZ.updateRejoin && !0 !== aZ.serverWaitEnded ? "matchmake" : null : QZ !== sZ.n.CONNECT_TO_GAME_SERVER || void 0 === NZ ? null : "refused" === NZ.at ? NZ.code === FZ.d … [truncated]
- ... (669 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L866-L1082` → after: `L157-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L157-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/170.js#L157-L184) · [Before (L866-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/170.js#L866-L1082)

```diff
-       report: NZ.L,
-       enabled: !(0, GZ.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: ZZ => new Promise((fZ => {
-         setTimeout(fZ, ZZ)
-       })),
-       sleep: yZ.d,
-       seatLegs: rZ.g
-     })
-   },
-   42741: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => CZ,
-       h: () => gZ,
-       l: () => KZ,
- ... (201 more removed lines; see GitHub link above)
+       spectatingPlayer: null,
+       lightingOverride: null,
+       skyLightColourOverride: null,
+       ambientLightColourOverride: null,
+       visionMinLightColour: null,
+       heldLightColourOverride: null,
+       heldLightRangeOverride: null,
+       heldLightConeAngleOverride: null,
+       dayNightSunOpacity: null,
+       dayNightMoonOpacity: null,
+       dayNightStarOpacity: null,
+       hideCoordinates: !1,
+       canRecordReplays: !0,
+       groundArrowPath: null,
+       _aura: 0,
+       _shield: 0,
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   10131: (ZZ, fZ, QZ) => {
+   11026: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L7) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L8)

```diff
-       g: () => GZ
+       i: () => Zh
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L10-L14` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L15) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L10-L14)

```diff
-     var aZ = QZ(1149);
-     class sZ extends Error {
-       constructor(ZZ) {
-         super("The game server didn't answer in time"), this.leg = ZZ, this.name = "SeatRequestTimedOut"
-       }
+     var xh = Bh(1772),
+       Vh = Bh(87);
+     const kh = "AW-16469618203",
+       Oh = !(0, Vh.isMobileApp)() && !xh.c;
+ 
+     function vh() {
+       Oh && window.gtag("config", kh)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L16-L64` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L17-L21) · [Before (L16-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L16-L64)

```diff
-     const GZ = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const ZZ of this.waiting) ZZ()
-       }
-       remove() {
-         this.count--
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Zh() {
+       Oh && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${kh}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L67` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L24) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L67)

```diff
-   42048: (ZZ, fZ, QZ) => {
+   42727: (hh, bh, Bh) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L70-L71` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L28) · [Before (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L70-L71)

```diff
-       f: () => sZ,
-       h: () => GZ
+       g: () => vh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L73-L74` → after: `L30-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L30-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L30-L42) · [Before (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L73-L74)

```diff
-     const aZ = 1024,
-       sZ = 1024 * aZ;
+     let xh = !1;
+     const Vh = [];
+ 
+     function kh() {
+       return xh
+     }
+ 
+     function Oh(hh) {
+       if (xh === hh) return !1;
+       xh = hh;
+       for (const bh of Vh) bh();
+       return !0
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L77` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L45) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L77)

```diff
-       return (ZZ / sZ).toFixed(1)
+       Vh.push(hh)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L80` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L48) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L80)

```diff
-   42326: (ZZ, fZ, QZ) => {
+   42707: (hh, bh, Bh) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L83-L87` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L51) · [Before (L83-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L83-L87)

```diff
-       d: () => rZ,
-       f: () => yZ,
-       j: () => pZ,
-       k: () => NZ,
-       o: () => gZ
+       e: () => kh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L99` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L53-L54) · [Before (L89-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L89-L99)

```diff
-     var aZ = QZ(913);
-     const sZ = 32 * QZ(42048).f,
-       GZ = 6144,
-       pZ = 4608,
-       yZ = 512,
-       rZ = function() {
-         const ZZ = CZ(aZ.h.maxChunkHorizAddDistance + 1, aZ.h.maxChunkVertAddDistance + 1);
-         let fZ = ZZ;
-         for (; IZ(fZ) < ZZ;) fZ++;
-         return fZ
-       }();
+     var xh = Bh(42716);
+     let Vh = 0;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L102` → after: `L57-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L57-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L57-L62) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L102)

```diff
-       return Math.floor(sZ * ZZ / GZ)
+       Vh++;
+       const bh = (0, xh.d)(),
+         Bh = () => {
+           bh(), Vh--
+         };
+       return hh.then(Bh, Bh), hh
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L106-L114` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L77-L82) · [Before (L106-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L106-L114)

```diff
-       const fZ = IZ(ZZ);
-       let QZ = aZ.h.maxChunkHorizAddDistance,
-         sZ = aZ.h.maxChunkVertAddDistance;
-       if (CZ(QZ + 1, sZ + 1) <= fZ) return null;
-       for (; CZ(QZ + 1, sZ + 1) > fZ && (QZ > 0 || sZ > 0);) QZ > sZ ? QZ-- : sZ--;
-       return {
-         horizontal: QZ,
-         vertical: sZ
-       }
+       var bh;
+       return !0 !== (null === hh || void 0 === hh ? void 0 : hh.saveData) && !/2g$/.test(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.effectiveType) && void 0 !== bh ? bh : "")
+     }
+ 
+     function kh() {
+       return Vh(navigator.connection)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L118` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L86-L88) · [Before (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L118)

```diff
-       return ZZ - Math.floor(ZZ / 6)
+       return function(hh, bh, Bh) {
+         return void 0 !== hh && Vh(hh) && "cellular" !== hh.type && (Bh || void 0 !== bh && bh > 0 && bh <= xh)
+       }(navigator.connection, navigator.hardwareConcurrency, hh)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L122-L128` → after: `L170-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L170-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L170-L235) · [Before (L122-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L122-L128)

```diff
-       const QZ = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && fZ >= 2 && ZZ >= 2.5,
-         aZ = Math.max(ZZ, fZ);
-       let sZ = 0;
-       for (let GZ = -aZ; GZ <= aZ; GZ++)
-         for (let pZ = -aZ; pZ <= aZ; pZ++)
-           for (let yZ = -aZ; yZ <= aZ; yZ++) KZ(ZZ, fZ, GZ, QZ && 1 === Math.abs(pZ) ? 0 : pZ, yZ) && sZ++;
-       return sZ
+       if (!hh.isError() || bh.direct || bh.review) return null;
+       const {
+         code: Bh,
+         debugResult: xh
+       } = hh.asError(), {
+         Zh: kh,
+         gameRefused: Oh,
+         rematch: vh,
+         gameServerUnreachable: Zh,
+         joinFailure: Rh,
+         error: nh
+       } = xh;
+       return !0 === kh || !0 === Oh || !0 === vh ? null : Bh === Vh.j.REQUEST_TO_MATCHMAKING ? (0, Uh.e)(nh) && !bh.updateRejoin && !0 !== xh.serverWaitEnded ? "matchmake" : null : Bh !== Vh.j.CONNECT_TO_GAME_SERVER || void 0 === Rh ? null : "refused" === Rh.at ? Rh.code === Gh.e … [truncated]
+     }
+     const uh = {
+       readFlag: () => (0, rh.p)(yh.j, {
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L132-L133` → after: `L239-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L239-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L239-L244) · [Before (L132-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L132-L133)

```diff
-       const GZ = QZ * QZ + sZ * sZ;
-       return ZZ === fZ ? GZ + aZ * aZ <= ZZ * ZZ : ZZ > fZ ? Math.abs(aZ) <= fZ && GZ + aZ * aZ <= ZZ * ZZ : GZ <= ZZ * ZZ && GZ + aZ * aZ <= fZ * fZ
+       const kh = Vb(hh);
+       !(0, wh.K)(kh) && (0, ch.g)() && Nh.c.getLobbyKnownPlayers(Bh, bh, kh).then((hh => {
+         !0 !== (null === xh || void 0 === xh ? void 0 : xh.aborted) && (0, ch.h)(hh.knownPlayers, Vh)
+       })).catch((hh => {
+         console.warn("Couldn't read the lobby's friends and network players", hh), !0 !== (null === xh || void 0 === xh ? void 0 : xh.aborted) && (0, ch.h)([], Vh)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L155` → after: `L248-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L248-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L248-L299) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L155)

```diff
-       return "footprint" !== ZZ && "gcPressure" !== ZZ
+       return hh instanceof lh.i ? hh.getLobbyName() : hh
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+     const kb = 1e4;
+ 
+     function Ob(hh, bh, Bh, kh) {
+       let Oh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         vh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Oh,
+         Zh = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         Rh = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, dh.i)();
+       const nh = performance.now();
+       return (0, jh.e)(async function(hh, bh, Bh, kh) {
+         let Oh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L159` → after: `L303-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L303-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L303-L306) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L159)

```diff
-       return CZ(ZZ) ? "wasm memory was refused" : "gcPressure" === ZZ ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       const bh = gh.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(hh);
+       return bh.isError() ? xh.c.errorWithCode(bh.asError().message, Vh.j.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : xh.c.value(bh.getValue())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L161-L165` → after: `L308-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L308-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L308-L313) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L161-L165)

```diff
-     const vZ = 2 * aZ.f,
-       uZ = 4 * aZ.f,
-       qZ = 35 * aZ.f + vZ + uZ,
-       zZ = 6.5 * aZ.f,
-       hZ = 132.5 * aZ.e;
+     window.leaveGame = () => {
+       (0, ah.k)("/")
+     };
+     var Zb = Bh(2678),
+       Rb = Bh(2226),
+       nb = Bh(5840);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L168-L169` → after: `L316-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L316-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L316-L374) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L168-L169)

```diff
-       const fZ = zZ + (0, sZ.k)(ZZ) + ZZ * hZ;
-       return Math.ceil((2 * qZ + fZ) / GZ) * GZ
+       const bh = document.activeElement;
+       "click" === hh.type && 0 === hh.detail || (0, Rb.o)(hh) || "inGame" !== kh.d.get("gameState") || bh instanceof HTMLElement && bh.matches("button, [role=button], [role=switch], [role=checkbox]") && !bh.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+         var hh;
+         if (document.activeElement !== bh) return;
+         const Bh = bh.closest(".GameBackgroundScreen");
+         if (null === Bh) return void bh.blur();
+         const xh = null !== (hh = (0, nb.i)(bh, "y", Bh)) && void 0 !== hh ? hh : Bh,
+           Vh = xh.hasAttribute("tabindex");
+         Vh || (xh.tabIndex = -1), xh.style.outline = "none";
+         const kh = hh => {
+           " " === hh.key && hh.target === xh && hh.preventDefault()
+         };
+         xh.addEventListener("keydown", kh), xh.focus({
+           preventScroll: !0
+         });
+         document.addEventListener("mousedown", (() => {
+ ... (43 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L182` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L378-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L378-L381) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L182)

```diff
-       return ZZ >= sZ.c ? nZ : JZ
+       (0, Yb.e)(), Lb || (0, Cb.d)({
+         step: "skip",
+         reason: hh
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L186-L187` → after: `L384-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L384-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L384-L394) · [Before (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L186-L187)

```diff
-     function AZ(ZZ, fZ, QZ) {
-       return ZZ + fZ + bZ > QZ
+     function Sb() {
+       (0, Oh.e)() ? Jb("join_first"): (0, Qb.importClientLoad)().then((async hh => {
+         if ((0, Oh.e)()) return void Jb("join_first");
+         Lb = !0, (0, ib.g)("prefetch");
+         const bh = hh.startLoadAheadOfJoin(pb());
+         (0, lb.h)((() => {
+           (0, Oh.e)() || hh.probeWebgl2AheadOfJoin()
+         })), await bh, (0, Yb.e)(), (0, lb.h)(Ib)
+       }), (hh => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", hh), Jb("chunk_failed")
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L207` → after: `L396-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L396-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L396-L436) · [Before (L189-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L207)

```diff
-     const WZ = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? ZZ => {
-         requestIdleCallback(ZZ)
-       } : null
-     };
-     class SZ {
-       constructor(ZZ, fZ, QZ) {
-         let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WZ;
-         this.memory = ZZ, this.readPeakStoredChunks = fZ, this.onError = QZ, this.clock = aZ, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(ZZ, fZ, QZ) {
-         this.shedding = {
- ... (3 more removed lines; see GitHub link above)
+     var ab = Bh(1123),
+       Nb = Bh(1238),
+       gb = Bh(1391);
+ 
+     function Fb() {
+       gb.userContextManager.getCurrentUserContext().then((hh => {
+         hh.markTrafficCodeWanted()
+       }), (() => {}))
+     }
+     let sb = null;
+ 
+     function qb(hh, bh) {
+       (sb ??= (0, rh.p)(yh.L).then((hh => !0 === hh), (() => !1)), sb).then((async Bh => {
+         if (!Bh || !bh()) return;
+         const xh = await (0, Qb.loadWasmPlay)();
+         bh() && xh.loadGameAheadOfCode(hh, bh)
+ ... (25 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L210-L214` → after: `L650-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L650-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L650-L669) · [Before (L210-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L210-L214)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
-       }
-       get shedCount() {
-         return this.sheds
+     }((async function(hh, bh) {
+       let {
+         place: Bh,
+         userContext: kh,
+         direct: Oh,
+         matchedAt: vh,
+         rematch: Zh
+       } = hh;
+       const Rh = Oh ? 1 / 0 : vh;
+       let nh;
+       try {
+         nh = await (0, Qb.loadWasmPlay)()
+       } catch (oh) {
+         return console.error("The wasm client did not load:", oh), (0, ah.p)({
+           websocketUrl: null
+         }), xh.c.errorWithCode(String(oh), Vh.j.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L216-L217` → after: `L671-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L671-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L671-L725) · [Before (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L216-L217)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       return nh.playWasmGame({
+         userContext: kh,
+         place: Bh,
+         matchedAt: Rh,
+         rematch: Zh
+       }, bh)
+     }));
+ 
+     function Gb() {
+       return (0, Qb.loadWasmPlay)().catch((() => {})), eb(...arguments)
+     }
+   },
+   10143: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Hh,
+       h: () => wh,
+ ... (39 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L219-L220` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L727-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L727-L731) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L219-L220)

```diff
-       setFootprint(ZZ) {
-         this.footprint = ZZ
+     }
+     async function mh(hh) {
+       if (!hh.ok) {
+         const bh = await hh.text().catch((() => ""));
+         return 403 === hh.status && bh === xh.e ? "ipv6Refused" : "other"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L222-L227` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L733-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L733-L738) · [Before (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L222-L227)

```diff
-       setGcPressure(ZZ) {
-         this.gcPressure = {
-           highEpisode: ZZ,
-           shedEpisode: null,
-           nextAt: null
-         }
+       const bh = await hh.json().catch((() => null));
+       return "object" === typeof bh && null !== bh && Number.isFinite(bh.version) ? "ours" : "other"
+     }
+     const wh = new class {
+       constructor(hh) {
+         this.deps = hh, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L229-L232` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L740-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L740-L741) · [Before (L229-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L229-L232)

```diff
-       setCeiling(ZZ) {
-         this.ceilingBytes = ZZ, this.call((() => {
-           this.memory.setCeiling(ZZ)
-         }), void 0)
+       hostFor(hh) {
+         return (0, xh.o)(hh) && this.holdsAlias() ? (0, xh.f)(hh) : hh
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L234-L236` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L743-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L743-L747) · [Before (L234-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L234-L236)

```diff
-       ceilingMayRefuse(ZZ, fZ) {
-         var QZ;
-         return AZ(this.memory.memoryBytes(), ZZ, null !== (QZ = this.ceilingBytes) && void 0 !== QZ ? QZ : fZ)
+       async afterJoinFailed(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const Vh = Xh(hh);
+         return (0, xh.k)(Vh) ? await this.afterAliasJoinFailed(Vh, bh, Bh) : void 0 !== bh.gameServerUnreachable && this.checksJoinsTo(Vh) && this.settle(await this.check(Vh)) ? "reroute" : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L238` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L749) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L238)

```diff
-       reserveAtJoin(ZZ) {
+       afterAttemptFailed(hh, bh) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L240-L241` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L751) · [Before (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L240-L241)

```diff
-           targetBytes: fZ,
-           leastBytes: QZ
+           joinFailure: Bh
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L243-L299` → after: `L753-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L753-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L753-L770) · [Before (L243-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L243-L299)

```diff
-         const aZ = this.memory.memoryBytes(),
-           sZ = aZ + QZ,
-           GZ = Math.max(fZ + (this.ballastOn() ? gZ : 0), sZ),
-           pZ = this.call((() => this.memory.reserveUpFront(GZ) ? "target" : GZ > sZ && this.memory.reserveUpFront(sZ) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== pZ) {
-           const ZZ = "least" === pZ ? `took ${sZ} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${GZ} bytes was refused at ${aZ} bytes; ${ZZ}`)
-         }
-         return this.joinReserveTaken = pZ, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== pZ && this.shedFor("joinReserve"), "none" !== pZ
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const ZZ = this.clock.now(),
-           fZ = null !== this.stepsHeldUntil && ZZ >= this.stepsHeldUntil;
-         if (fZ && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
- ... (41 more removed lines; see GitHub link above)
+         this.deps.enabled && void 0 !== Bh && "refused" !== Bh.at && (0, xh.o)(Xh(hh)) && this.deps.report("game_server_route", `direct_join_failed:${Bh.at}`, Bh.code)
+       }
+       async afterEarlySilence(hh, bh) {
+         const Bh = Xh(hh),
+           Vh = this.stored();
+         if ((0, xh.k)(Bh) && "cloudflare" === (null === Vh || void 0 === Vh ? void 0 : Vh.route) && Vh.until - this.deps.now() <= Th && this.deps.storage.removeItem(th), !this.deps.enabled || !(0, xh.o)(Bh)) return null;
+         const kh = (0, xh.f)(Bh),
+           Oh = this.probeHost(kh, 4e3);
+         if (await this.deps.silenceSwitchOff()) return null;
+         const {
+           answer: vh
+         } = await Oh;
+         return "ours" !== vh ? "none" === vh ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", bh), fh(hh, kh))
+       }
+       afterCarried(hh) {
+         this.deps.report("game_server_route", "early_silence_carried", hh), "cloudflare" !== this.heldRoute() && this.store({
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L302-L304` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4...build/preprod.bloxd.io/vzkonn.8dead62b#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L773-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/171.js#L773-L774) · [Before (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/0ec4bca7dc4c10b604a4b0068ff2889f82e4ccd4/bundles/preprod.bloxd.io/chunks/js/171.js#L302-L304)

```diff
-       workerGone(ZZ) {
-         const fZ = this.workers.get(ZZ);
-         fZ && (fZ.gone = !0)
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
```
