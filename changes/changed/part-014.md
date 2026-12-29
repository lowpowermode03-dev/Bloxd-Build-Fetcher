# Changed — Bundle Modifications Report (Part 014 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `14 / 97` (**323** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L434-L441` → after: `L983-L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L983-L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L983-L1032) · [Before (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L434-L441)

```diff
-     function eZ(ZZ) {
-       for (var fZ = 1; fZ < arguments.length; fZ++) {
-         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
-         fZ % 2 ? LZ(Object(QZ), !0).forEach((function(fZ) {
-           MZ(ZZ, fZ, QZ[fZ])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : LZ(Object(QZ)).forEach((function(fZ) {
-           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
-         }))
+     function Db(hh, bh) {
+       let {
+         visible: Bh,
+         fading: xh
+       } = bh;
+       const {
+         milestones: Vh,
+         rolledOver: kh,
+         barPosition: Oh
+       } = hh, vh = Vh.length - 1, Zh = Math.max(0, vh - (Bh - 1)), Rh = 0 === Zh ? 0 : Vh[Zh - 1].payoutUsd, nh = 0 === Zh ? 0 : Vh[Zh - 1].barSuperGems, oh = Bh + xh, Wh = [];
+       for (let ih = Zh, Yh = Rh; Wh.length < oh; ih++) {
+         var Th, Hh;
+         const hh = ih < Vh.length ? Vh[ih] : null;
+         Yh = null !== (Th = null === hh || void 0 === hh ? void 0 : hh.payoutUsd) && void 0 !== Th ? Th : gb(Yh);
+         const bh = ih < vh ? "reached" : ih === vh ? "next" : "ahead",
+           xh = Math.max(0, Wh.length + 1 - Bh);
+ ... (34 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L446-L452` → after: `L1036-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1036-L1037) · [Before (L446-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L446-L452)

```diff
-     function MZ(ZZ, fZ, QZ) {
-       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
-         value: QZ,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ZZ[fZ] = QZ, ZZ
+     function jb(hh) {
+       return hh < 1e4 ? hh.toLocaleString() : (0, zb.d)(hh)
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L455-L478` → after: `L1042-L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1042-L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1042-L1062) · [Before (L455-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L455-L478)

```diff
-     function XZ(ZZ, fZ) {
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return ZZ
-       }(ZZ) || function(ZZ, fZ) {
-         var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
-         if (null == QZ) return;
-         var aZ, sZ, GZ = [],
-           pZ = !0,
-           yZ = !1;
-         try {
-           for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
-         } catch (rZ) {
-           yZ = !0, sZ = rZ
-         } finally {
-           try {
-             pZ || null == QZ.return || QZ.return()
- ... (8 more removed lines; see GitHub link above)
+     function yb(hh) {
+       let {
+         line: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), xh = function(hh) {
+         return null !== hh.priceSuperGems && hh.barSuperGems < hh.priceSuperGems ? hh.priceSuperGems : null
+       }(bh);
+       return (0, Ih.jsxs)("span", {
+         className: Hb()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== xh && bh.barSuperGems <= 0
+         }),
+         children: [(0, Ih.jsx)(Xb.n, {}), null !== xh && (0, Ih.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: xh.toLocaleString()
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L482-L485` → after: `L1066-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1066-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1066-L1071) · [Before (L482-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L482-L485)

```diff
-       if (ZZ) {
-         if ("string" === typeof ZZ) return EZ(ZZ, fZ);
-         var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
-         return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? EZ(ZZ, fZ) : void 0
+       var Bh, xh;
+       switch (bh.kind) {
+         case "adjustment":
+           return null !== (Bh = bh.note) && void 0 !== Bh ? Bh : hh("creatorPayout:lineAdjustment");
+         case "superGemSale":
+           return null !== (xh = bh.productName) && void 0 !== xh ? xh : bh.sku
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L489-L492` → after: `L1118-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1118-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1118-L1124) · [Before (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L489-L492)

```diff
-     function EZ(ZZ, fZ) {
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
-       return aZ
+     function Mb(hh) {
+       let {
+         children: bh
+       } = hh;
+       return (0, Ih.jsx)(Ih.Fragment, {
+         children: (0, db.b)() && bh
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L494-L516` → after: `L1126-L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1126-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1126-L1194) · [Before (L494-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L494-L516)

```diff
-     var tZ = "file-invalid-type",
-       iZ = "file-too-large",
-       HZ = "file-too-small",
-       PZ = "too-many-files",
-       UZ = function(ZZ) {
-         ZZ = Array.isArray(ZZ) && 1 === ZZ.length ? ZZ[0] : ZZ;
-         var fZ = Array.isArray(ZZ) ? "one of ".concat(ZZ.join(", ")) : ZZ;
-         return {
-           code: tZ,
-           message: "File type must be ".concat(fZ)
-         }
-       },
-       kZ = function(ZZ) {
-         return {
-           code: iZ,
-           message: "File is larger than ".concat(ZZ, " ").concat(1 === ZZ ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Eb(hh, bh, Bh) {
+       return (0, Ih.jsx)(rb, {
+         line: hh,
+         isOwn: Bh
+       }, bh)
+     }
+ 
+     function ub(hh) {
+       let {
+         progress: bh,
+         isOwn: Bh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)(), [vh, Zh] = (0, xh.useState)(!1), {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L519-L520` → after: `L1197-L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1197-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1197-L1198) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L519-L520)

```diff
-         code: PZ,
-         message: "Too many files"
+         visible: 3,
+         fading: 1
```

#### 36. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L523-L525` → after: `L1236-L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1236-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1236-L1334) · [Before (L523-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L523-L525)

```diff
-     function YZ(ZZ, fZ) {
-       var QZ = "application/x-moz-file" === ZZ.type || (0, WZ.e)(ZZ, fZ);
-       return [QZ, QZ ? null : UZ(fZ)]
+     function vB(hh) {
+       let {
+         track: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), {
+         milestones: xh,
+         fill: Vh,
+         filled: vh,
+         startUsd: Zh,
+         fadeFrom: Rh,
+         nextUsd: nh
+       } = bh, oh = xh.length, Wh = {
+         transform: `translateX(${0===vh?"-100%":`max(${100*(vh-1)}%, -100% + ${xB}px)`})`
+       };
+ ... (83 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L528-L536` → after: `L1337-L1393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1337-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1337-L1393) · [Before (L528-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L528-L536)

```diff
-     function OZ(ZZ, fZ, QZ) {
-       if (FZ(ZZ.size))
-         if (FZ(fZ) && FZ(QZ)) {
-           if (ZZ.size > QZ) return [!1, kZ(QZ)];
-           if (ZZ.size < fZ) return [!1, VZ(fZ)]
-         } else {
-           if (FZ(fZ) && ZZ.size < fZ) return [!1, VZ(fZ)];
-           if (FZ(QZ) && ZZ.size > QZ) return [!1, kZ(QZ)]
-         } return [!0, null]
+     function ZB(hh) {
+       let {
+         progress: bh,
+         joined: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, kh.D)(), Vh = Db(bh, (0, oh.k)(Rh.p) ? kB : VB), {
+         fill: vh,
+         unlockedUsd: nh
+       } = Vh;
+       return (0, Ih.jsxs)(Ih.Fragment, {
+         children: [(0, Ih.jsx)(vB, {
+           track: Vh
+         }), Bh && (0, Ih.jsxs)("div", {
+           className: "CreatorPayoutFoot",
+ ... (41 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L540` → after: `L1397-L1437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1397-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1397-L1437) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L540)

```diff
-       return void 0 !== ZZ && null !== ZZ
+       let {
+         isOwn: bh,
+         joined: Bh,
+         state: xh
+       } = hh;
+       const {
+         t: Vh
+       } = (0, kh.D)();
+       let Zh = cb;
+       return Bh && (Zh = "loaded" === xh.status ? xh.data : null), (0, Ih.jsxs)(Qh.c, {
+         level: 2,
+         surface: "panel",
+         as: "section",
+         className: "StudioMonetiseSection StudioMonetisePayout",
+         children: [(0, Ih.jsxs)("div", {
+           className: "CreatorPayoutTitleRow",
+ ... (25 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L544` → after: `L1441-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1441-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1441-L1487) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L544)

```diff
-       return "function" === typeof ZZ.isPropagationStopped ? ZZ.isPropagationStopped() : "undefined" !== typeof ZZ.cancelBubble && ZZ.cancelBubble
+       var bh;
+       let {
+         load: {
+           state: Bh,
+           loadingMore: Vh,
+           loadMore: Oh,
+           onProduct: vh,
+           onDeleted: Zh
+         }
+       } = hh;
+       const {
+         t: Rh
+       } = (0, kh.D)(), nh = (0, rh.c)(), oh = "loaded" === Bh.status ? Bh.data : null, Wh = (0, xh.useMemo)((() => null === oh ? [] : Eh(oh)), [oh]), Th = (0, Ah.e)(Wh), Hh = (0, xh.useMemo)((() => ({
+         onProduct: vh,
+         onDeleted: Zh
+       })), [vh, Zh]), th = null !== (bh = null === oh || void 0 === oh ? void 0 : oh.cursor) && void 0 !== bh ? bh : null;
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L548-L550` → after: `L1491-L1665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1491-L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1491-L1665) · [Before (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L548-L550)

```diff
-       return ZZ.dataTransfer ? Array.prototype.some.call(ZZ.dataTransfer.types, (function(ZZ) {
-         return "Files" === ZZ || "application/x-moz-file" === ZZ
-       })) : !!ZZ.target && !!ZZ.target.files
+       let {
+         dbId: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, kh.D)(), Vh = (0, fh.l)(), {
+         userContext: Kh
+       } = (0, nh.e)(), mh = (0, Hh.x)(bh, {
+         refresh: !0
+       }), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), Yh = (0, xh.useRef)(null), Qh = () => {
+         Yh.current ??= Hh.f.prefetch(Kh)
+       };
+       (0, xh.useEffect)((() => () => {
+         var hh;
+         null === (hh = Yh.current) || void 0 === hh || hh.call(Yh)
+       }), []);
+ ... (159 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L554` → after: `L1679-L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1679-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1679-L1701) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L554)

```diff
-       ZZ.preventDefault()
+       let {
+         children: bh,
+         className: Bh,
+         padDefaultFocus: Vh = !1,
+         onScrolledToEnd: Zh
+       } = hh;
+       const Rh = (0, xh.useRef)(null),
+         {
+           after: nh
+         } = (0, Oh.k)(Rh, "y");
+       return (0, xh.useEffect)((() => {
+         nh || null === Zh || void 0 === Zh || Zh()
+       }), [nh, Zh]), (0, vh.jsx)("div", {
+         ref: Rh,
+         className: kh()("ScrollToEndText", Bh, {
+           ScrollToEndTextMoreBelow: nh
+ ... (7 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L557-L563` → after: `L1891-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1891-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1891-L1911) · [Before (L557-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L557-L563)

```diff
-     function lZ() {
-       for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-       return function(ZZ) {
-         for (var QZ = arguments.length, aZ = new Array(QZ > 1 ? QZ - 1 : 0), sZ = 1; sZ < QZ; sZ++) aZ[sZ - 1] = arguments[sZ];
-         return fZ.some((function(fZ) {
-           return !TZ(ZZ) && fZ && fZ.apply(void 0, [ZZ].concat(aZ)), TZ(ZZ)
-         }))
+     function Vh(hh) {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L568` → after: `L1937-L1949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1937-L1949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1937-L1949) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L568)

```diff
-       return "audio/*" === ZZ || "video/*" === ZZ || "image/*" === ZZ || "text/*" === ZZ || /\w+\/[-+.\w]+/g.test(ZZ)
+       const bh = Math.abs(hh),
+         Bh = hh < 0 ? "-" : "";
+       for (const {
+           threshold: xh,
+           suffix: Vh
+         }
+         of kh)
+         if (bh >= xh) {
+           const hh = bh / xh;
+           if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
+           let kh;
+           return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
+         } return `${Bh}${bh}`
```

#### 44. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L572` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1977) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(ZZ)
+       return hh.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 45. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L580-L586` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1981) · [Before (L580-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L580-L586)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return Gf(ZZ)
-       }(ZZ) || function(ZZ) {
-         if ("undefined" !== typeof Symbol && null != ZZ[Symbol.iterator] || null != ZZ["@@iterator"]) return Array.from(ZZ)
-       }(ZZ) || sf(ZZ) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return hh.replace(/\$/g, "\\$")
```

#### 46. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L590-L612` → after: `L1986-L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1986-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1986-L1992) · [Before (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L590-L612)

```diff
-       return function(ZZ) {
-         if (Array.isArray(ZZ)) return ZZ
-       }(ZZ) || function(ZZ, fZ) {
-         var QZ = null == ZZ ? null : "undefined" !== typeof Symbol && ZZ[Symbol.iterator] || ZZ["@@iterator"];
-         if (null == QZ) return;
-         var aZ, sZ, GZ = [],
-           pZ = !0,
-           yZ = !1;
-         try {
-           for (QZ = QZ.call(ZZ); !(pZ = (aZ = QZ.next()).done) && (GZ.push(aZ.value), !fZ || GZ.length !== fZ); pZ = !0);
-         } catch (rZ) {
-           yZ = !0, sZ = rZ
-         } finally {
-           try {
-             pZ || null == QZ.return || QZ.return()
-           } finally {
- ... (7 more removed lines; see GitHub link above)
+       Zh.lastIndex = bh;
+       const Bh = Zh.exec(hh);
+       return Bh.index + Bh[0].length
+     }
+ 
+     function nh(hh) {
+       return (0, xh.z)(hh, /\s+/g, (0, xh.s)(".!?")).flatMap((hh => hh.split("\n")))
```

#### 47. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L616-L620` → after: `L1996-L2000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1996-L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L1996-L2000) · [Before (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L616-L620)

```diff
-       if (ZZ) {
-         if ("string" === typeof ZZ) return Gf(ZZ, fZ);
-         var QZ = Object.prototype.toString.call(ZZ).slice(8, -1);
-         return "Object" === QZ && ZZ.constructor && (QZ = ZZ.constructor.name), "Map" === QZ || "Set" === QZ ? Array.from(ZZ) : "Arguments" === QZ || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(QZ) ? Gf(ZZ, fZ) : void 0
-       }
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
+       const xh = [...hh.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((hh => hh.index)),
+         Vh = xh.filter((hh => hh < bh)),
+         kh = xh.find((hh => hh >= Bh));
+       return [0 === Vh.length ? 0 : Vh.at(-1) + 1, void 0 === kh ? hh.length : kh + 1]
```

#### 48. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L624-L626` → after: `L2004-L2005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2004-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2004-L2005) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L624-L626)

```diff
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
-       return aZ
+       const Bh = hh.charCodeAt(bh - 1);
+       return hh.slice(0, bh > 0 && bh < hh.length && Bh >= 55296 && Bh <= 56319 ? bh - 1 : bh)
```

#### 49. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L630-L637` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2009) · [Before (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L630-L637)

```diff
-       var QZ = Object.keys(ZZ);
-       if (Object.getOwnPropertySymbols) {
-         var aZ = Object.getOwnPropertySymbols(ZZ);
-         fZ && (aZ = aZ.filter((function(fZ) {
-           return Object.getOwnPropertyDescriptor(ZZ, fZ).enumerable
-         }))), QZ.push.apply(QZ, aZ)
-       }
-       return QZ
+       return `${bh}${hh.replace(/\\/g,"\\\\").split(bh).join(`\\${bh}`)}${bh}`
```

#### 50. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L641-L649` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2013) · [Before (L641-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L641-L649)

```diff
-       for (var fZ = 1; fZ < arguments.length; fZ++) {
-         var QZ = null != arguments[fZ] ? arguments[fZ] : {};
-         fZ % 2 ? pf(Object(QZ), !0).forEach((function(fZ) {
-           rf(ZZ, fZ, QZ[fZ])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ZZ, Object.getOwnPropertyDescriptors(QZ)) : pf(Object(QZ)).forEach((function(fZ) {
-           Object.defineProperty(ZZ, fZ, Object.getOwnPropertyDescriptor(QZ, fZ))
-         }))
-       }
-       return ZZ
+       return hh.charAt(0).toUpperCase() + hh.slice(1)
```

#### 51. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L652-L658` → after: `L2016-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2016-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2016-L2017) · [Before (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L652-L658)

```diff
-     function rf(ZZ, fZ, QZ) {
-       return fZ in ZZ ? Object.defineProperty(ZZ, fZ, {
-         value: QZ,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : ZZ[fZ] = QZ, ZZ
+     function th(hh) {
+       return Math.round(hh).toLocaleString("en-US")
```

#### 52. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L662-L674` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2026) · [Before (L662-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L662-L674)

```diff
-       if (null == ZZ) return {};
-       var QZ, aZ, sZ = function(ZZ, fZ) {
-         if (null == ZZ) return {};
-         var QZ, aZ, sZ = {},
-           GZ = Object.keys(ZZ);
-         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || (sZ[QZ] = ZZ[QZ]);
-         return sZ
-       }(ZZ, fZ);
-       if (Object.getOwnPropertySymbols) {
-         var GZ = Object.getOwnPropertySymbols(ZZ);
-         for (aZ = 0; aZ < GZ.length; aZ++) QZ = GZ[aZ], fZ.indexOf(QZ) >= 0 || Object.prototype.propertyIsEnumerable.call(ZZ, QZ) && (sZ[QZ] = ZZ[QZ])
-       }
-       return sZ
+       return fh(hh).filter((hh => hh.length >= Xh && !/\d/.test(hh))).map((hh => `${hh} ${bh}`))
```

#### 53. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L753-L1076` → after: `L2029-L2030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2029-L2030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2029-L2030) · [Before (L753-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L753-L1076)

```diff
-     function Kf() {
-       var ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         fZ = yf(yf({}, If), ZZ),
-         QZ = fZ.accept,
-         sZ = fZ.disabled,
-         GZ = fZ.getFilesFromEvent,
-         pZ = fZ.maxSize,
-         yZ = fZ.minSize,
-         rZ = fZ.multiple,
-         NZ = fZ.maxFiles,
-         gZ = fZ.onDragEnter,
-         IZ = fZ.onDragLeave,
-         CZ = fZ.onDragOver,
-         KZ = fZ.onDrop,
-         vZ = fZ.onDropAccepted,
-         uZ = fZ.onDropRejected,
- ... (308 more removed lines; see GitHub link above)
+     function mh(hh) {
+       return hh.split(/[\s:_]+/).filter((hh => "" !== hh)).map(Oh).join("[`:_\\s]+")
```

#### 54. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1079-L1112` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2033-L2034) · [Before (L1079-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L1079-L1112)

```diff
-     function vf(ZZ, fZ) {
-       switch (fZ.type) {
-         case "focus":
-           return yf(yf({}, ZZ), {}, {
-             isFocused: !0
-           });
-         case "blur":
-           return yf(yf({}, ZZ), {}, {
-             isFocused: !1
-           });
-         case "openDialog":
-           return yf(yf({}, Cf), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
-           return yf(yf({}, ZZ), {}, {
- ... (18 more removed lines; see GitHub link above)
+     function wh(hh) {
+       return fh(hh.split(".").pop())
```

#### 55. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L1115` → after: `L2037-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2037-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/154.js#L2037-L2049) · [Before (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/154.js#L1115)

```diff
-     function uf() {}
+     function lh(hh) {
+       return hh.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function Ch(hh) {
+       let bh = null;
+       return () => {
+         const Bh = bh ??= hh();
+         return Bh.catch((() => {
+           bh === Bh && (bh = null)
+         })), Bh
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L5-L42` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L4-L14) · [Before (L5-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L5-L42)

```diff
-   9788: function(ZZ, fZ, QZ) {
-     var aZ;
-     ! function() {
-       var sZ, GZ = 1e9,
-         pZ = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         yZ = !0,
-         rZ = "[DecimalError] ",
-         NZ = rZ + "Invalid argument: ",
-         gZ = rZ + "Exponent out of range: ",
-         IZ = Math.floor,
- ... (22 more removed lines; see GitHub link above)
+   8582: (hh, bh) => {
+     bh.b = function(hh, bh) {
+       if (hh && bh) {
+         var Bh = Array.isArray(bh) ? bh : bh.split(","),
+           xh = hh.name || "",
+           Vh = (hh.type || "").toLowerCase(),
+           kh = Vh.replace(/\/.*$/, "");
+         return Bh.some((function(hh) {
+           var bh = hh.trim().toLowerCase();
+           return "." === bh.charAt(0) ? xh.toLowerCase().endsWith(bh) : bh.endsWith("/*") ? kh === bh.replace(/\/.*$/, "") : Vh === bh
+         }))
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L196` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L27-L33) · [Before (L45-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L45-L196)

```diff
-       function nZ(ZZ) {
-         var fZ, QZ, aZ, sZ = ZZ.length - 1,
-           GZ = "",
-           pZ = ZZ[0];
-         if (sZ > 0) {
-           for (GZ += pZ, fZ = 1; fZ < sZ; fZ++)(QZ = 7 - (aZ = ZZ[fZ] + "").length) && (GZ += WZ(QZ)), GZ += aZ;
-           (QZ = 7 - (aZ = (pZ = ZZ[fZ]) + "").length) && (GZ += WZ(QZ))
-         } else if (0 === pZ) return "0";
-         for (; pZ % 10 === 0;) pZ /= 10;
-         return GZ + pZ
-       }
-       zZ.absoluteValue = zZ.abs = function() {
-         var ZZ = new this.constructor(this);
-         return ZZ.s && (ZZ.s = 1), ZZ
-       }, zZ.comparedTo = zZ.cmp = function(ZZ) {
-         var fZ, QZ, aZ, sZ, GZ = this;
- ... (136 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh, xh) {
+       return new(Bh || (Bh = Promise))((function(Vh, kh) {
+         function Oh(hh) {
+           try {
+             Zh(xh.next(hh))
+           } catch (bh) {
+             kh(bh)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L232-L253` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L37-L41) · [Before (L232-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L232-L253)

```diff
-         function QZ(ZZ, fZ, QZ) {
-           for (var aZ = 0; QZ--;) ZZ[QZ] -= aZ, aZ = ZZ[QZ] < fZ[QZ] ? 1 : 0, ZZ[QZ] = aZ * vZ + ZZ[QZ] - fZ[QZ];
-           for (; !ZZ[0] && ZZ.length > 1;) ZZ.shift()
-         }
-         return function(aZ, sZ, GZ, pZ) {
-           var yZ, NZ, gZ, IZ, CZ, KZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, AZ, WZ, SZ, LZ, MZ = aZ.constructor,
-             XZ = aZ.s == sZ.s ? 1 : -1,
-             dZ = aZ.d,
-             EZ = sZ.d;
-           if (!aZ.s) return new MZ(aZ);
-           if (!sZ.s) throw Error(rZ + "Division by zero");
-           for (NZ = aZ.e - sZ.e, SZ = EZ.length, AZ = dZ.length, qZ = (uZ = new MZ(XZ)).d = [], gZ = 0; EZ[gZ] == (dZ[gZ] || 0);) ++gZ;
-           if (EZ[gZ] > (dZ[gZ] || 0) && --NZ, (nZ = null == GZ ? GZ = MZ.precision : pZ ? GZ + (bZ(aZ) - bZ(sZ)) + 1 : GZ) < 0) return new MZ(0);
-           if (nZ = nZ / 7 + 2 | 0, gZ = 0, 1 == SZ)
-             for (IZ = 0, EZ = EZ[0], nZ++;
-               (gZ < AZ || IZ) && nZ--; gZ++) JZ = IZ * vZ + (dZ[gZ] || 0), qZ[gZ] = JZ / EZ | 0, IZ = JZ % EZ | 0;
- ... (6 more removed lines; see GitHub link above)
+         function vh(hh) {
+           try {
+             Zh(xh.throw(hh))
+           } catch (bh) {
+             kh(bh)
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L259-L272` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L45-L49) · [Before (L259-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L259-L272)

```diff
-       function cZ(ZZ, fZ) {
-         var QZ, aZ, GZ, pZ, rZ, NZ = 0,
-           IZ = 0,
-           KZ = ZZ.constructor,
-           vZ = KZ.precision;
-         if (bZ(ZZ) > 16) throw Error(gZ + bZ(ZZ));
-         if (!ZZ.s) return new KZ(sZ);
-         for (null == fZ ? (yZ = !1, rZ = vZ) : rZ = fZ, pZ = new KZ(.03125); ZZ.abs().gte(.1);) ZZ = ZZ.times(pZ), IZ += 5;
-         for (rZ += Math.log(CZ(2, IZ)) / Math.LN10 * 2 + 5 | 0, QZ = aZ = GZ = new KZ(sZ), KZ.precision = rZ;;) {
-           if (aZ = eZ(aZ.times(ZZ), rZ), QZ = QZ.times(++NZ), nZ((pZ = GZ.plus(JZ(aZ, QZ, rZ))).d).slice(0, rZ) === nZ(GZ.d).slice(0, rZ)) {
-             for (; IZ--;) GZ = eZ(GZ.times(GZ), rZ);
-             return KZ.precision = vZ, null == fZ ? (yZ = !0, eZ(GZ, vZ)) : GZ
-           }
-           GZ = pZ
+         function Zh(hh) {
+           var bh;
+           hh.done ? Vh(hh.value) : (bh = hh.value, bh instanceof Bh ? bh : new Bh((function(hh) {
+             hh(bh)
+           }))).then(Oh, vh)
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L274-L279` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L51-L53) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L274-L279)

```diff
-       }
- 
-       function bZ(ZZ) {
-         for (var fZ = 7 * ZZ.e, QZ = ZZ.d[0]; QZ >= 10; QZ /= 10) fZ++;
-         return fZ
-       }
+         Zh((xh = xh.apply(hh, bh || [])).next())
+       }))
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L281-L284` → after: `L55-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L55-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L55-L71) · [Before (L281-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L281-L284)

```diff
-       function AZ(ZZ, fZ, QZ) {
-         if (fZ > ZZ.LN10.sd()) throw yZ = !0, QZ && (ZZ.precision = QZ), Error(rZ + "LN10 precision limit exceeded");
-         return eZ(new ZZ(ZZ.LN10), fZ)
-       }
+     function vh(hh, bh) {
+       var Bh, xh, Vh, kh, Oh = {
+         label: 0,
+         sent: function() {
+           if (1 & Vh[0]) throw Vh[1];
+           return Vh[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return kh = {
+         next: vh(0),
+         throw: vh(1),
+         return: vh(2)
+       }, "function" === typeof Symbol && (kh[Symbol.iterator] = function() {
+         return this
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L287-L304` → after: `L74-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L74-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L74-L126) · [Before (L287-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L287-L304)

```diff
-         for (var fZ = ""; ZZ--;) fZ += "0";
-         return fZ
-       }
- 
-       function SZ(ZZ, fZ) {
-         var QZ, aZ, GZ, pZ, NZ, gZ, IZ, CZ, KZ, vZ = 1,
-           uZ = ZZ,
-           qZ = uZ.d,
-           zZ = uZ.constructor,
-           hZ = zZ.precision;
-         if (uZ.s < 1) throw Error(rZ + (uZ.s ? "NaN" : "-Infinity"));
-         if (uZ.eq(sZ)) return new zZ(0);
-         if (null == fZ ? (yZ = !1, CZ = hZ) : CZ = fZ, uZ.eq(10)) return null == fZ && (yZ = !0), AZ(zZ, CZ);
-         if (CZ += 10, zZ.precision = CZ, aZ = (QZ = nZ(qZ)).charAt(0), pZ = bZ(uZ), !(Math.abs(pZ) < 15e14)) return IZ = AZ(zZ, CZ + 2, hZ).times(pZ + ""), uZ = SZ(new zZ(aZ + "." + QZ.slice(1)), CZ - 10).plus(IZ), zZ.precision = hZ, null == fZ ? (yZ = !0, eZ(uZ, hZ)) : uZ;
-         for (; aZ < 7 && 1 != aZ || 1 == aZ && QZ.charAt(1) > 3;) aZ = (QZ = nZ((uZ = uZ.times(ZZ)).d)).charAt(0), vZ++;
-         for (pZ = bZ(uZ), aZ > 1 ? (uZ = new zZ("0." + QZ), pZ++) : uZ = new zZ(aZ + "." + QZ.slice(1)), gZ = NZ = uZ = JZ(uZ.minus(sZ), uZ.plus(sZ), CZ), KZ = eZ(uZ.times(uZ), CZ), GZ = 3;;) {
- ... (2 more removed lines; see GitHub link above)
+         return function(Zh) {
+           return function(vh) {
+             if (Bh) throw new TypeError("Generator is already executing.");
+             for (; kh && (kh = 0, vh[0] && (Oh = 0)), Oh;) try {
+               if (Bh = 1, xh && (Vh = 2 & vh[0] ? xh.return : vh[0] ? xh.throw || ((Vh = xh.return) && Vh.call(xh), 0) : xh.next) && !(Vh = Vh.call(xh, vh[1])).done) return Vh;
+               switch (xh = 0, Vh && (vh = [2 & vh[0], Vh.value]), vh[0]) {
+                 case 0:
+                 case 1:
+                   Vh = vh;
+                   break;
+                 case 4:
+                   return Oh.label++, {
+                     value: vh[1],
+                     done: !1
+                   };
+                 case 5:
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L308-L330` → after: `L132-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L132-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L132-L142) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L308-L330)

```diff
-       function LZ(ZZ, fZ) {
-         var QZ, aZ, sZ;
-         for ((QZ = fZ.indexOf(".")) > -1 && (fZ = fZ.replace(".", "")), (aZ = fZ.search(/e/i)) > 0 ? (QZ < 0 && (QZ = aZ), QZ += +fZ.slice(aZ + 1), fZ = fZ.substring(0, aZ)) : QZ < 0 && (QZ = fZ.length), aZ = 0; 48 === fZ.charCodeAt(aZ);) ++aZ;
-         for (sZ = fZ.length; 48 === fZ.charCodeAt(sZ - 1);) --sZ;
-         if (fZ = fZ.slice(aZ, sZ)) {
-           if (sZ -= aZ, QZ = QZ - aZ - 1, ZZ.e = IZ(QZ / 7), ZZ.d = [], aZ = (QZ + 1) % 7, QZ < 0 && (aZ += 7), aZ < sZ) {
-             for (aZ && ZZ.d.push(+fZ.slice(0, aZ)), sZ -= 7; aZ < sZ;) ZZ.d.push(+fZ.slice(aZ, aZ += 7));
-             aZ = 7 - (fZ = fZ.slice(aZ)).length
-           } else aZ -= sZ;
-           for (; aZ--;) fZ += "0";
-           if (ZZ.d.push(+fZ), yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + QZ)
-         } else ZZ.s = 0, ZZ.e = 0, ZZ.d = [0];
-         return ZZ
-       }
- 
-       function eZ(ZZ, fZ, QZ) {
- ... (7 more removed lines; see GitHub link above)
+     function Zh(hh, bh) {
+       var Bh = "function" === typeof Symbol && hh[Symbol.iterator];
+       if (!Bh) return hh;
+       var xh, Vh, kh = Bh.call(hh),
+         Oh = [];
+       try {
+         for (;
+           (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
+       } catch (vh) {
+         Vh = {
+           error: vh
```

#### 9. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L332-L345` → after: `L144-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L144-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L144-L242) · [Before (L332-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L332-L345)

```diff
-         if (void 0 !== QZ && (rZ = KZ / (GZ = CZ(10, pZ - sZ - 1)) % 10 | 0, NZ = fZ < 0 || void 0 !== zZ[uZ + 1] || KZ % GZ, NZ = QZ < 4 ? (rZ || NZ) && (0 == QZ || QZ == (ZZ.s < 0 ? 3 : 2)) : rZ > 5 || 5 == rZ && (4 == QZ || NZ || 6 == QZ && (aZ > 0 ? sZ > 0 ? KZ / CZ(10, pZ -  … [truncated]
-         if (0 == aZ ? (zZ.length = uZ, GZ = 1, uZ--) : (zZ.length = uZ + 1, GZ = CZ(10, 7 - aZ), zZ[uZ] = sZ > 0 ? (KZ / CZ(10, pZ - sZ) % CZ(10, sZ) | 0) * GZ : 0), NZ)
-           for (;;) {
-             if (0 == uZ) {
-               (zZ[0] += GZ) == vZ && (zZ[0] = 1, ++ZZ.e);
-               break
-             }
-             if (zZ[uZ] += GZ, zZ[uZ] != vZ) break;
-             zZ[uZ--] = 0, GZ = 1
-           }
-         for (aZ = zZ.length; 0 === zZ[--aZ];) zZ.pop();
-         if (yZ && (ZZ.e > qZ || ZZ.e < -qZ)) throw Error(gZ + bZ(ZZ));
-         return ZZ
-       }
+       } finally {
+         try {
+           xh && !xh.done && (Bh = kh.return) && Bh.call(kh)
+         } finally {
+           if (Vh) throw Vh.error
+         }
+       }
+       return Oh
+     }
+ 
+     function Rh(hh, bh, Bh) {
+       if (Bh || 2 === arguments.length)
+         for (var xh, Vh = 0, kh = bh.length; Vh < kh; Vh++) !xh && Vh in bh || (xh || (xh = Array.prototype.slice.call(bh, 0, Vh)), xh[Vh] = bh[Vh]);
+       return hh.concat(xh || Array.prototype.slice.call(bh))
+     }
+     Object.create;
+ ... (83 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L367` → after: `L244-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L244-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L244-L255) · [Before (L347-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L347-L367)

```diff
-       function MZ(ZZ, fZ) {
-         var QZ, aZ, sZ, GZ, pZ, rZ, NZ, gZ, IZ, CZ, KZ = ZZ.constructor,
-           uZ = KZ.precision;
-         if (!ZZ.s || !fZ.s) return fZ.s ? fZ.s = -fZ.s : fZ = new KZ(ZZ), yZ ? eZ(fZ, uZ) : fZ;
-         if (NZ = ZZ.d, CZ = fZ.d, aZ = fZ.e, gZ = ZZ.e, NZ = NZ.slice(), pZ = gZ - aZ) {
-           for ((IZ = pZ < 0) ? (QZ = NZ, pZ = -pZ, rZ = CZ.length) : (QZ = CZ, aZ = gZ, rZ = NZ.length), pZ > (sZ = Math.max(Math.ceil(uZ / 7), rZ) + 2) && (pZ = sZ, QZ.length = 1), QZ.reverse(), sZ = pZ; sZ--;) QZ.push(0);
-           QZ.reverse()
-         } else {
-           for ((IZ = (sZ = NZ.length) < (rZ = CZ.length)) && (rZ = sZ), sZ = 0; sZ < rZ; sZ++)
-             if (NZ[sZ] != CZ[sZ]) {
-               IZ = NZ[sZ] < CZ[sZ];
-               break
-             } pZ = 0
-         }
-         for (IZ && (QZ = NZ, NZ = CZ, CZ = QZ, fZ.s = -fZ.s), rZ = NZ.length, sZ = CZ.length - rZ; sZ > 0; --sZ) NZ[rZ++] = 0;
-         for (sZ = CZ.length; sZ > pZ;) {
- ... (5 more removed lines; see GitHub link above)
+     function oh(hh, bh) {
+       var Bh = function(hh) {
+         var bh = hh.name;
+         if (bh && -1 !== bh.lastIndexOf(".") && !hh.type) {
+           var Bh = bh.split(".").pop().toLowerCase(),
+             xh = nh.get(Bh);
+           xh && Object.defineProperty(hh, "type", {
+             value: xh,
+             writable: !1,
+             configurable: !1,
+             enumerable: !0
+           })
```

#### 11. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L369-L371` → after: `L257-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L257-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L257-L266) · [Before (L369-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L369-L371)

```diff
-         for (; 0 === NZ[--rZ];) NZ.pop();
-         for (; 0 === NZ[0]; NZ.shift()) --aZ;
-         return NZ[0] ? (fZ.d = NZ, fZ.e = aZ, yZ ? eZ(fZ, uZ) : fZ) : new KZ(0)
+         return hh
+       }(hh);
+       if ("string" !== typeof Bh.path) {
+         var xh = hh.webkitRelativePath;
+         Object.defineProperty(Bh, "path", {
+           value: "string" === typeof bh ? bh : "string" === typeof xh && xh.length > 0 ? xh : hh.name,
+           writable: !1,
+           configurable: !1,
+           enumerable: !0
+         })
```

#### 12. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L374-L379` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L272-L274) · [Before (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L374-L379)

```diff
-       function XZ(ZZ, fZ, QZ) {
-         var aZ, sZ = bZ(ZZ),
-           GZ = nZ(ZZ.d),
-           pZ = GZ.length;
-         return fZ ? (QZ && (aZ = QZ - pZ) > 0 ? GZ = GZ.charAt(0) + "." + GZ.slice(1) + WZ(aZ) : pZ > 1 && (GZ = GZ.charAt(0) + "." + GZ.slice(1)), GZ = GZ + (sZ < 0 ? "e" : "e+") + sZ) : sZ < 0 ? (GZ = "0." + WZ(-sZ - 1) + GZ, QZ && (aZ = QZ - pZ) > 0 && (GZ += WZ(aZ))) : sZ >=  … [truncated]
-       }
+     function Th(hh) {
+       return "object" === typeof hh && null !== hh
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L381-L383` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L276-L280) · [Before (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L381-L383)

```diff
-       function dZ(ZZ, fZ) {
-         if (ZZ.length > fZ) return ZZ.length = fZ, !0
-       }
+     function Hh(hh) {
+       return Kh(hh.target.files).map((function(hh) {
+         return oh(hh)
+       }))
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L385-L399` → after: `L282-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L282-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L282-L297) · [Before (L385-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L385-L399)

```diff
-       function EZ(ZZ) {
-         if (!ZZ || "object" !== typeof ZZ) throw Error(rZ + "Object expected");
-         var fZ, QZ, aZ, sZ = ["precision", 1, GZ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (fZ = 0; fZ < sZ.length; fZ += 3)
-           if (void 0 !== (aZ = ZZ[QZ = sZ[fZ]])) {
-             if (!(IZ(aZ) === aZ && aZ >= sZ[fZ + 1] && aZ <= sZ[fZ + 2])) throw Error(NZ + QZ + ": " + aZ);
-             this[QZ] = aZ
-           } if (void 0 !== (aZ = ZZ[QZ = "LN10"])) {
-           if (aZ != Math.LN10) throw Error(NZ + QZ + ": " + aZ);
-           this[QZ] = new this(aZ)
-         }
-         return this
-       }
-       pZ = function ZZ(fZ) {
-         var QZ, aZ, sZ;
+     function th(hh) {
+       return Oh(this, void 0, void 0, (function() {
+         return vh(this, (function(bh) {
+           switch (bh.label) {
+             case 0:
+               return [4, Promise.all(hh.map((function(hh) {
+                 return hh.getFile()
+               })))];
+             case 1:
+               return [2, bh.sent().map((function(hh) {
+                 return oh(hh)
+               }))]
+           }
+         }))
+       }))
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L401-L412` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L299-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L299-L313) · [Before (L401-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L401-L412)

```diff
-         function GZ(ZZ) {
-           var fZ = this;
-           if (!(fZ instanceof GZ)) return new GZ(ZZ);
-           if (fZ.constructor = GZ, ZZ instanceof GZ) return fZ.s = ZZ.s, fZ.e = ZZ.e, void(fZ.d = (ZZ = ZZ.d) ? ZZ.slice() : ZZ);
-           if ("number" === typeof ZZ) {
-             if (0 * ZZ !== 0) throw Error(NZ + ZZ);
-             if (ZZ > 0) fZ.s = 1;
-             else {
-               if (!(ZZ < 0)) return fZ.s = 0, fZ.e = 0, void(fZ.d = [0]);
-               ZZ = -ZZ, fZ.s = -1
-             }
-             return ZZ === ~~ZZ && ZZ < 1e7 ? (fZ.e = 0, void(fZ.d = [ZZ])) : LZ(fZ, ZZ.toString())
+     function fh(hh, bh) {
+       return Oh(this, void 0, void 0, (function() {
+         var Bh;
+         return vh(this, (function(xh) {
+           switch (xh.label) {
+             case 0:
+               return hh.items ? (Bh = Kh(hh.items).filter((function(hh) {
+                 return "file" === hh.kind
+               })), "drop" !== bh ? [2, Bh] : [4, Promise.all(Bh.map(mh))]) : [3, 2];
+             case 1:
+               return [2, Xh(wh(xh.sent()))];
+             case 2:
+               return [2, Xh(Kh(hh.files).map((function(hh) {
+                 return oh(hh)
+               })))]
```

#### 16. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L414-L435` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L315-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L315-L317) · [Before (L414-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L414-L435)

```diff
-           if ("string" !== typeof ZZ) throw Error(NZ + ZZ);
-           if (45 === ZZ.charCodeAt(0) ? (ZZ = ZZ.slice(1), fZ.s = -1) : fZ.s = 1, !KZ.test(ZZ)) throw Error(NZ + ZZ);
-           LZ(fZ, ZZ)
-         }
-         if (GZ.prototype = zZ, GZ.ROUND_UP = 0, GZ.ROUND_DOWN = 1, GZ.ROUND_CEIL = 2, GZ.ROUND_FLOOR = 3, GZ.ROUND_HALF_UP = 4, GZ.ROUND_HALF_DOWN = 5, GZ.ROUND_HALF_EVEN = 6, GZ.ROUND_HALF_CEIL = 7, GZ.ROUND_HALF_FLOOR = 8, GZ.clone = ZZ, GZ.config = GZ.set = EZ, void 0 === fZ & … [truncated]
-           for (sZ = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], QZ = 0; QZ < sZ.length;) fZ.hasOwnProperty(aZ = sZ[QZ++]) || (fZ[aZ] = this[aZ]);
-         return GZ.config(fZ), GZ
-       }(pZ), pZ.default = pZ.Decimal = pZ, sZ = new pZ(1), void 0 === (aZ = function() {
-         return pZ
-       }.call(fZ, QZ, fZ, ZZ)) || (ZZ.exports = aZ)
-     }()
-   },
-   9383: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8860)(QZ(8696), "DataView");
-     ZZ.exports = aZ
-   },
- ... (6 more removed lines; see GitHub link above)
+         }))
+       }))
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L438-L443` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L320-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L320-L322) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L438-L443)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
-         var aZ = ZZ[fZ];
-         this.set(aZ[0], aZ[1])
-       }
+       return hh.filter((function(hh) {
+         return -1 === Wh.indexOf(hh.name)
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L455-L457` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L326-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L326-L327) · [Before (L455-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L455-L457)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
+       if (null === hh) return [];
+       for (var bh = [], Bh = 0; Bh < hh.length; Bh++) {
```

#### 19. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L459` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L329) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L459)

```diff
-         this.set(aZ[0], aZ[1])
+         bh.push(xh)
```

#### 20. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L476-L481` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L335-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L335-L337) · [Before (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L476-L481)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.clear(); ++fZ < QZ;) {
-         var aZ = ZZ[fZ];
-         this.set(aZ[0], aZ[1])
-       }
+       if ("function" !== typeof hh.webkitGetAsEntry) return lh(hh);
+       var bh = hh.webkitGetAsEntry();
+       return bh && bh.isDirectory ? ih(bh) : lh(hh)
```

#### 21. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L499-L501` → after: `L341-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L341-L343) · [Before (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L499-L501)

```diff
-       var fZ = -1,
-         QZ = null == ZZ ? 0 : ZZ.length;
-       for (this.__data__ = new aZ; ++fZ < QZ;) this.add(ZZ[fZ])
+       return hh.reduce((function(hh, bh) {
+         return Rh(Rh([], Zh(hh), !1), Zh(Array.isArray(bh) ? wh(bh) : [bh]), !1)
+       }), [])
```

#### 22. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L514-L550` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L347-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L347-L350) · [Before (L514-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L514-L550)

```diff
-       var fZ = this.__data__ = new aZ(ZZ);
-       this.size = fZ.size
-     }
-     NZ.prototype.clear = sZ, NZ.prototype.delete = GZ, NZ.prototype.get = pZ, NZ.prototype.has = yZ, NZ.prototype.set = rZ, ZZ.exports = NZ
-   },
-   8743: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8696).Symbol;
-     ZZ.exports = aZ
-   },
-   9254: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8696).Uint8Array;
-     ZZ.exports = aZ
-   },
-   9399: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8860)(QZ(8696), "WeakMap");
-     ZZ.exports = aZ
- ... (21 more removed lines; see GitHub link above)
+       var bh = hh.getAsFile();
+       if (!bh) return Promise.reject("".concat(hh, " is not a File"));
+       var Bh = oh(bh);
+       return Promise.resolve(Bh)
```

#### 23. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L552-L559` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L352-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L352-L358) · [Before (L552-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L552-L559)

```diff
-   },
-   9289: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = 0, GZ = []; ++QZ < aZ;) {
-         var pZ = ZZ[QZ];
-         fZ(pZ, QZ, ZZ) && (GZ[sZ++] = pZ)
-       }
-       return GZ
+ 
+     function Ch(hh) {
+       return Oh(this, void 0, void 0, (function() {
+         return vh(this, (function(bh) {
+           return [2, hh.isDirectory ? ih(hh) : Yh(hh)]
+         }))
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L561-L565` → after: `L360-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L360-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L360-L394) · [Before (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L561-L565)

```diff
-   },
-   9608: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9611);
-     ZZ.exports = function(ZZ, fZ) {
-       return !!(null == ZZ ? 0 : ZZ.length) && aZ(ZZ, fZ, 0) > -1
+ 
+     function ih(hh) {
+       var bh = hh.createReader();
+       return new Promise((function(hh, Bh) {
+         var xh = [];
+         ! function Vh() {
+           var kh = this;
+           bh.readEntries((function(bh) {
+             return Oh(kh, void 0, void 0, (function() {
+               var kh, Oh, Zh;
+               return vh(this, (function(vh) {
+                 switch (vh.label) {
+                   case 0:
+                     if (bh.length) return [3, 5];
+                     vh.label = 1;
+                   case 1:
+ ... (19 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L567-L572` → after: `L396-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L396-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L396-L409) · [Before (L567-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L567-L572)

```diff
-   },
-   9635: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ) {
-       for (var aZ = -1, sZ = null == ZZ ? 0 : ZZ.length; ++aZ < sZ;)
-         if (QZ(fZ, ZZ[aZ])) return !0;
-       return !1
+ 
+     function Yh(hh) {
+       return Oh(this, void 0, void 0, (function() {
+         return vh(this, (function(bh) {
+           return [2, new Promise((function(bh, Bh) {
+             hh.file((function(Bh) {
+               var xh = oh(Bh, hh.fullPath);
+               bh(xh)
+             }), (function(hh) {
+               Bh(hh)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L574-L592` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L411-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L411-L420) · [Before (L574-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L574-L592)

```diff
-   },
-   9306: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9311),
-       sZ = QZ(9144),
-       GZ = QZ(8778),
-       pZ = QZ(9317),
-       yZ = QZ(9108),
-       rZ = QZ(9326),
-       NZ = Object.prototype.hasOwnProperty;
-     ZZ.exports = function(ZZ, fZ) {
-       var QZ = GZ(ZZ),
-         gZ = !QZ && sZ(ZZ),
-         IZ = !QZ && !gZ && pZ(ZZ),
-         CZ = !QZ && !gZ && !IZ && rZ(ZZ),
-         KZ = QZ || gZ || IZ || CZ,
-         vZ = KZ ? aZ(ZZ.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var Qh = Bh(8582);
+ 
+     function Lh(hh) {
+       return function(hh) {
+         if (Array.isArray(hh)) return ah(hh)
+       }(hh) || function(hh) {
+         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
+       }(hh) || Sh(hh) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L594-L597` → after: `L422-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L422-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L422-L430) · [Before (L594-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L594-L597)

```diff
-   },
-   9016: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length, sZ = Array(aZ); ++QZ < aZ;) sZ[QZ] = fZ(ZZ[QZ], QZ, ZZ);
+ 
+     function ph(hh, bh) {
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L600-L603` → after: `L433-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L433-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L433-L442) · [Before (L600-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L600-L603)

```diff
-   },
-   9135: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = fZ.length, sZ = ZZ.length; ++QZ < aZ;) ZZ[sZ + QZ] = fZ[QZ];
+ 
+     function dh(hh) {
+       for (var bh = 1; bh < arguments.length; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? ph(Object(Bh), !0).forEach((function(bh) {
+           Ih(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : ph(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
+         }))
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L606-L632` → after: `L445-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L445-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L445-L447) · [Before (L606-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L606-L632)

```diff
-   },
-   9247: ZZ => {
-     ZZ.exports = function(ZZ, fZ) {
-       for (var QZ = -1, aZ = null == ZZ ? 0 : ZZ.length; ++QZ < aZ;)
-         if (fZ(ZZ[QZ], QZ, ZZ)) return !0;
-       return !1
-     }
-   },
-   9687: ZZ => {
-     ZZ.exports = function(ZZ) {
-       return ZZ.split("")
-     }
-   },
-   8943: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8946);
-     ZZ.exports = function(ZZ, fZ) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Ih(hh, bh, Bh) {
+       return bh in hh ? Object.defineProperty(hh, bh, {
```

#### 30. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L635` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L452) · [Before (L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L635)

```diff
-       }) : ZZ[fZ] = QZ
+       }) : hh[bh] = Bh, hh
```

#### 31. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L637-L649` → after: `L454-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L454-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L454-L478) · [Before (L637-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L637-L649)

```diff
-   },
-   9471: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9477),
-       sZ = QZ(9493)(aZ);
-     ZZ.exports = sZ
-   },
-   9847: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9471);
-     ZZ.exports = function(ZZ, fZ) {
-       var QZ = !0;
-       return aZ(ZZ, (function(ZZ, aZ, sZ) {
-         return QZ = !!fZ(ZZ, aZ, sZ)
-       })), QZ
+ 
+     function Jh(hh, bh) {
+       return function(hh) {
+         if (Array.isArray(hh)) return hh
+       }(hh) || function(hh, bh) {
+         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
+         if (null == Bh) return;
+         var xh, Vh, kh = [],
+           Oh = !0,
+           vh = !1;
+         try {
+           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
+         } catch (Zh) {
+           vh = !0, Vh = Zh
+         } finally {
+           try {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L651-L659` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L480-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L480-L485) · [Before (L651-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L651-L659)

```diff
-   },
-   9756: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8735);
-     ZZ.exports = function(ZZ, fZ, QZ) {
-       for (var sZ = -1, GZ = ZZ.length; ++sZ < GZ;) {
-         var pZ = ZZ[sZ],
-           yZ = fZ(pZ);
-         if (null != yZ && (void 0 === rZ ? yZ === yZ && !aZ(yZ) : QZ(yZ, rZ))) var rZ = yZ,
-           NZ = pZ
+ 
+     function Sh(hh, bh) {
+       if (hh) {
+         if ("string" === typeof hh) return ah(hh, bh);
+         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
+         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? ah(hh, bh) : void 0
```

#### 33. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L663-L19343` → after: `L494-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L494-L497) · [Before (L663-L19343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L663-L19343)

```diff
-   },
-   9617: ZZ => {
-     ZZ.exports = function(ZZ, fZ, QZ, aZ) {
-       for (var sZ = ZZ.length, GZ = QZ + (aZ ? 1 : -1); aZ ? GZ-- : ++GZ < sZ;)
-         if (fZ(ZZ[GZ], GZ, ZZ)) return GZ;
-       return -1
-     }
-   },
-   9130: (ZZ, fZ, QZ) => {
-     var aZ = QZ(9135),
-       sZ = QZ(9140);
-     ZZ.exports = function ZZ(fZ, QZ, GZ, pZ, yZ) {
-       var rZ = -1,
-         NZ = fZ.length;
-       for (GZ || (GZ = sZ), yZ || (yZ = []); ++rZ < NZ;) {
-         var gZ = fZ[rZ];
- ... (18665 more removed lines; see GitHub link above)
+     var Nh = "file-invalid-type",
+       gh = "file-too-large",
+       Fh = "file-too-small",
+       sh = "too-many-files",
```

#### 34. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19346-L19347` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L502-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L502-L503) · [Before (L19346-L19347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19346-L19347)

```diff
-           top: ZZ.top + window.scrollY - document.documentElement.clientTop,
-           left: ZZ.left + window.scrollX - document.documentElement.clientLeft
+           code: Nh,
+           message: "File type must be ".concat(bh)
```

#### 35. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19438-L19441` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L508-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L508-L509) · [Before (L19438-L19441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19438-L19441)

```diff
-           xmin: pZ,
-           xmax: yZ,
-           a: IZ,
-           b: (aZ - IZ * QZ) / fZ
+           code: gh,
+           message: "File is larger than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
```

#### 36. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19551-L19625` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L514-L515) · [Before (L19551-L19625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19551-L19625)

```diff
-           x: ZZ + Math.cos(-yZ * aZ) * QZ,
-           y: fZ + Math.sin(-yZ * aZ) * QZ
-         }
-       },
-       gZ = function(ZZ, fZ) {
-         var QZ = ZZ.x,
-           aZ = ZZ.y,
-           sZ = fZ.cx,
-           GZ = fZ.cy,
-           pZ = function(ZZ, fZ) {
-             var QZ = ZZ.x,
-               aZ = ZZ.y,
-               sZ = fZ.x,
-               GZ = fZ.y;
-             return Math.sqrt(Math.pow(QZ - sZ, 2) + Math.pow(aZ - GZ, 2))
-           }({
- ... (59 more removed lines; see GitHub link above)
+           code: Fh,
+           message: "File is smaller than ".concat(hh, " ").concat(1 === hh ? "byte" : "bytes")
```

#### 37. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19705-L19715` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L518-L520) · [Before (L19705-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19705-L19715)

```diff
-       bZ = function(ZZ) {
-         return "string" === typeof ZZ ? ZZ : ZZ ? ZZ.displayName || ZZ.name || "Component" : ""
-       },
-       AZ = null,
-       WZ = null,
-       SZ = function ZZ(fZ) {
-         if (fZ === AZ && Array.isArray(WZ)) return WZ;
-         var QZ = [];
-         return KZ.Children.forEach(fZ, (function(fZ) {
-           pZ()(fZ) || ((0, vZ.isFragment)(fZ) ? QZ = QZ.concat(ZZ(fZ.props.children)) : QZ.push(fZ))
-         })), WZ = QZ, AZ = fZ, QZ
+       Dh = {
+         code: sh,
+         message: "Too many files"
```

#### 38. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19719-L19922` → after: `L524-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L524-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L524-L525) · [Before (L19719-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19719-L19922)

```diff
-       var QZ = [],
-         aZ = [];
-       return aZ = Array.isArray(fZ) ? fZ.map((function(ZZ) {
-         return bZ(ZZ)
-       })) : [bZ(fZ)], SZ(ZZ).forEach((function(ZZ) {
-         var fZ = sZ()(ZZ, "type.displayName") || sZ()(ZZ, "type.name"); - 1 !== aZ.indexOf(fZ) && QZ.push(ZZ)
-       })), QZ
-     }
- 
-     function eZ(ZZ, fZ) {
-       var QZ = LZ(ZZ, fZ);
-       return QZ && QZ[0]
-     }
-     var MZ = function(ZZ) {
-         if (!ZZ || !ZZ.props) return !1;
-         var fZ = ZZ.props,
- ... (188 more removed lines; see GitHub link above)
+       var Bh = "application/x-moz-file" === hh.type || (0, Qh.b)(hh, bh);
+       return [Bh, Bh ? null : qh(bh)]
```

#### 39. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19935` → after: `L529-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L529-L536) · [Before (L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19935)

```diff
-       return !0 === fZ ? sZ()(ZZ, QZ) : pZ()(fZ) ? sZ()(ZZ, fZ) : ZZ
+       if (Gh(hh.size))
+         if (Gh(bh) && Gh(Bh)) {
+           if (hh.size > Bh) return [!1, zh(Bh)];
+           if (hh.size < bh) return [!1, ch(bh)]
+         } else {
+           if (Gh(bh) && hh.size < bh) return [!1, ch(bh)];
+           if (Gh(Bh) && hh.size > Bh) return [!1, zh(Bh)]
+         } return [!0, null]
```

#### 40. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19951-L19955` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L540) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L19951-L19955)

```diff
-       return pZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
-         return typeof ZZ
-       } : function(ZZ) {
-         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
-       }, pZ(ZZ)
+       return void 0 !== hh && null !== hh
```

#### 41. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20006-L20036` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L544) · [Before (L20006-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20006-L20036)

```diff
-       if ("object" === typeof ZZ && null !== ZZ) {
-         var fZ = ZZ.$$typeof;
-         switch (fZ) {
-           case aZ:
-             switch (ZZ = ZZ.type) {
-               case GZ:
-               case yZ:
-               case pZ:
-               case CZ:
-               case KZ:
-                 return ZZ;
-               default:
-                 switch (ZZ = ZZ && ZZ.$$typeof) {
-                   case gZ:
-                   case NZ:
-                   case IZ:
- ... (15 more removed lines; see GitHub link above)
+       return "function" === typeof hh.isPropagationStopped ? hh.isPropagationStopped() : "undefined" !== typeof hh.cancelBubble && hh.cancelBubble
```

#### 42. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20038-L20042` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L546) · [Before (L20038-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20038-L20042)

```diff
-   },
-   9036: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(9045)
-   },
-   8669: (ZZ, fZ, QZ) => {
+ 
```

#### 43. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20044-L20052` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L548-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L548-L550) · [Before (L20044-L20052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20044-L20052)

```diff
-       var fZ, QZ, sZ = "";
-       if ("string" == typeof ZZ || "number" == typeof ZZ) sZ += ZZ;
-       else if ("object" == typeof ZZ)
-         if (Array.isArray(ZZ)) {
-           var GZ = ZZ.length;
-           for (fZ = 0; fZ < GZ; fZ++) ZZ[fZ] && (QZ = aZ(ZZ[fZ])) && (sZ && (sZ += " "), sZ += QZ)
-         } else
-           for (QZ in ZZ) ZZ[QZ] && (sZ && (sZ += " "), sZ += QZ);
-       return sZ
+       return hh.dataTransfer ? Array.prototype.some.call(hh.dataTransfer.types, (function(hh) {
+         return "Files" === hh || "application/x-moz-file" === hh
+       })) : !!hh.target && !!hh.target.files
```

#### 44. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20054-L20059` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L552-L554) · [Before (L20054-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20054-L20059)

```diff
-     QZ.d(fZ, {
-       e: () => sZ
-     });
-     const sZ = function() {
-       for (var ZZ, fZ, QZ = 0, sZ = "", GZ = arguments.length; QZ < GZ; QZ++)(ZZ = arguments[QZ]) && (fZ = aZ(ZZ)) && (sZ && (sZ += " "), sZ += fZ);
-       return sZ
+ 
+     function rh(hh) {
+       hh.preventDefault()
```

#### 45. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20071-L20094` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L558-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L558-L563) · [Before (L20071-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20071-L20094)

```diff
-       var ZZ, fZ, QZ = (0, sZ.d)().unknown(void 0),
-         pZ = QZ.domain,
-         yZ = QZ.range,
-         rZ = 0,
-         NZ = 1,
-         gZ = !1,
-         IZ = 0,
-         CZ = 0,
-         KZ = .5;
- 
-       function vZ() {
-         var QZ = pZ().length,
-           aZ = NZ < rZ,
-           sZ = aZ ? NZ : rZ,
-           GZ = aZ ? rZ : NZ;
-         ZZ = (GZ - sZ) / Math.max(1, QZ - IZ + 2 * CZ), gZ && (ZZ = Math.floor(ZZ)), sZ += (GZ - sZ - ZZ * (QZ - IZ)) * KZ, fZ = ZZ * (1 - IZ), gZ && (sZ = Math.round(sZ), fZ = Math.round(fZ));
- ... (8 more removed lines; see GitHub link above)
+       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+       return function(hh) {
+         for (var Bh = arguments.length, xh = new Array(Bh > 1 ? Bh - 1 : 0), Vh = 1; Vh < Bh; Vh++) xh[Vh - 1] = arguments[Vh];
+         return bh.some((function(bh) {
+           return !yh(hh) && bh && bh.apply(void 0, [hh].concat(xh)), yh(hh)
+         }))
```

#### 46. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20122-L20125` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L568) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20122-L20125)

```diff
-       var fZ = ZZ.copy;
-       return ZZ.padding = ZZ.paddingOuter, delete ZZ.paddingInner, delete ZZ.paddingOuter, ZZ.copy = function() {
-         return pZ(fZ())
-       }, ZZ
+       return "audio/*" === hh || "video/*" === hh || "image/*" === hh || "text/*" === hh || /\w+\/[-+.\w]+/g.test(hh)
```

#### 47. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20128-L20129` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L571-L572) · [Before (L20128-L20129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20128-L20129)

```diff
-     function yZ() {
-       return pZ(GZ.apply(null, arguments).paddingInner(1))
+     function Mh(hh) {
+       return /^.*\.[\w]+$/.test(hh)
```

#### 48. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20131-L20143` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L574-L586) · [Before (L20131-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20131-L20143)

```diff
-   },
-   9742: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(ZZ);
-           break;
-         default:
-           this.range(fZ).domain(ZZ)
-       }
-       return this
+     var Eh = ["children"],
+       uh = ["open"],
+       hb = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       bb = ["refKey", "onChange", "onClick"];
+ 
+     function Bb(hh) {
+       return function(hh) {
+         if (Array.isArray(hh)) return kb(hh)
+       }(hh) || function(hh) {
+         if ("undefined" !== typeof Symbol && null != hh[Symbol.iterator] || null != hh["@@iterator"]) return Array.from(hh)
+       }(hh) || Vb(hh) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 49. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20147-L20192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L590-L612) · [Before (L20147-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20147-L20192)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof ZZ ? this.interpolator(ZZ) : this.range(ZZ);
-           break;
-         default:
-           this.domain(ZZ), "function" === typeof fZ ? this.interpolator(fZ) : this.range(fZ)
-       }
-       return this
-     }
-     QZ.d(fZ, {
-       e: () => sZ,
-       g: () => aZ
-     })
-   },
- ... (30 more removed lines; see GitHub link above)
+       return function(hh) {
+         if (Array.isArray(hh)) return hh
+       }(hh) || function(hh, bh) {
+         var Bh = null == hh ? null : "undefined" !== typeof Symbol && hh[Symbol.iterator] || hh["@@iterator"];
+         if (null == Bh) return;
+         var xh, Vh, kh = [],
+           Oh = !0,
+           vh = !1;
+         try {
+           for (Bh = Bh.call(hh); !(Oh = (xh = Bh.next()).done) && (kh.push(xh.value), !bh || kh.length !== bh); Oh = !0);
+         } catch (Zh) {
+           vh = !0, Vh = Zh
+         } finally {
+           try {
+             Oh || null == Bh.return || Bh.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20197-L20202` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L616-L620) · [Before (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20197-L20202)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) ? QZ.get(sZ) : fZ
+       if (hh) {
+         if ("string" === typeof hh) return kb(hh, bh);
+         var Bh = Object.prototype.toString.call(hh).slice(8, -1);
+         return "Object" === Bh && hh.constructor && (Bh = hh.constructor.name), "Map" === Bh || "Set" === Bh ? Array.from(hh) : "Arguments" === Bh || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Bh) ? kb(hh, bh) : void 0
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20206-L20211` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L624-L626) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20206-L20211)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) ? QZ.get(sZ) : (QZ.set(sZ, fZ), fZ)
+       (null == bh || bh > hh.length) && (bh = hh.length);
+       for (var Bh = 0, xh = new Array(bh); Bh < bh; Bh++) xh[Bh] = hh[Bh];
+       return xh
```

#### 52. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20215-L20220` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L630-L637) · [Before (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20215-L20220)

```diff
-       let {
-         _intern: QZ,
-         _key: aZ
-       } = ZZ;
-       const sZ = aZ(fZ);
-       return QZ.has(sZ) && (fZ = QZ.get(sZ), QZ.delete(sZ)), fZ
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
+       }
+       return Bh
```

#### 53. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20224-L20241` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L641-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L641-L647) · [Before (L20224-L20241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20224-L20241)

```diff
-       return null !== ZZ && "object" === typeof ZZ ? ZZ.valueOf() : ZZ
-     }
-     var rZ = QZ(9742);
-     const NZ = Symbol("implicit");
- 
-     function gZ() {
-       var ZZ = new aZ,
-         fZ = [],
-         QZ = [],
-         sZ = NZ;
- 
-       function GZ(aZ) {
-         let GZ = ZZ.get(aZ);
-         if (void 0 === GZ) {
-           if (sZ !== NZ) return sZ;
-           ZZ.set(aZ, GZ = fZ.push(aZ) - 1)
- ... (2 more removed lines; see GitHub link above)
+       for (var bh = 1; bh < arguments.length; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? Ob(Object(Bh), !0).forEach((function(bh) {
+           Zb(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : Ob(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
+         }))
```

#### 54. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20243-L20254` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L649) · [Before (L20243-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20243-L20254)

```diff
-       return GZ.domain = function(QZ) {
-         if (!arguments.length) return fZ.slice();
-         fZ = [], ZZ = new aZ;
-         for (const aZ of QZ) ZZ.has(aZ) || ZZ.set(aZ, fZ.push(aZ) - 1);
-         return GZ
-       }, GZ.range = function(ZZ) {
-         return arguments.length ? (QZ = Array.from(ZZ), GZ) : QZ.slice()
-       }, GZ.unknown = function(ZZ) {
-         return arguments.length ? (sZ = ZZ, GZ) : sZ
-       }, GZ.copy = function() {
-         return gZ(fZ, QZ).unknown(sZ)
-       }, rZ.g.apply(GZ, arguments), GZ
+       return hh
```

#### 55. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20263-L20264` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L652-L658) · [Before (L20263-L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20263-L20264)

```diff
-     function aZ(ZZ) {
-       return "object" === typeof ZZ && "length" in ZZ ? ZZ : Array.from(ZZ)
+     function Zb(hh, bh, Bh) {
+       return bh in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : hh[bh] = Bh, hh
```

#### 56. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20266-L20269` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L660-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L660-L667) · [Before (L20266-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20266-L20269)

```diff
-   },
-   9697: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return function() {
+ 
+     function Rb(hh, bh) {
+       if (null == hh) return {};
+       var Bh, xh, Vh = function(hh, bh) {
+         if (null == hh) return {};
+         var Bh, xh, Vh = {},
+           kh = Object.keys(hh);
+         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || (Vh[Bh] = hh[Bh]);
```

#### 57. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20273-L20284` → after: `L676-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L676-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L676-L751) · [Before (L20273-L20284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20273-L20284)

```diff
-     QZ.d(fZ, {
-       b: () => aZ
-     })
-   },
-   9699: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => NZ
-     });
-     const aZ = Math.PI,
-       sZ = 2 * aZ,
-       GZ = 1e-6,
-       pZ = sZ - GZ;
+     var nb = (0, xh.forwardRef)((function(hh, bh) {
+       var Bh = hh.children,
+         Vh = Tb(Rb(hh, Eh)),
+         kh = Vh.open,
+         Oh = Rb(Vh, uh);
+       return (0, xh.useImperativeHandle)(bh, (function() {
+         return {
+           open: kh
+         }
+       }), [kh]), xh.createElement(xh.Fragment, null, Bh(vb(vb({}, Oh), {}, {
+         open: kh
+       })))
+     }));
+     nb.displayName = "Dropzone";
+     var ob = {
+       disabled: !1,
+ ... (60 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L753-L792) · [Before (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20286-L20296)

```diff
-     function yZ(ZZ) {
-       this._ += ZZ[0];
-       for (let fZ = 1, QZ = ZZ.length; fZ < QZ; ++fZ) this._ += arguments[fZ] + ZZ[fZ]
-     }
-     class rZ {
-       constructor(ZZ) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ZZ ? yZ : function(ZZ) {
-           let fZ = Math.floor(ZZ);
-           if (!(fZ >= 0)) throw new Error(`invalid digits: ${ZZ}`);
-           if (fZ > 15) return yZ;
-           const QZ = 10 ** fZ;
+     function Tb() {
+       var hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         bh = vb(vb({}, ob), hh),
+         Bh = bh.accept,
+         Vh = bh.disabled,
+         kh = bh.getFilesFromEvent,
+         Oh = bh.maxSize,
+         vh = bh.minSize,
+         Zh = bh.multiple,
+         Rh = bh.maxFiles,
+         nh = bh.onDragEnter,
+         oh = bh.onDragLeave,
+         Wh = bh.onDragOver,
+         Th = bh.onDrop,
+         Hh = bh.onDropAccepted,
+         th = bh.onDropRejected,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L794-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L794-L835) · [Before (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20298-L20299)

```diff
-             this._ += ZZ[0];
-             for (let fZ = 1, aZ = ZZ.length; fZ < aZ; ++fZ) this._ += Math.round(arguments[fZ] * QZ) / QZ + ZZ[fZ]
+             return Gh(hh) ? [{
+               description: "Files",
+               accept: Object.entries(hh).filter((function(hh) {
+                 var bh = Jh(hh, 2),
+                   Bh = bh[0],
+                   xh = bh[1],
+                   Vh = !0;
+                 return Ah(Bh) || (console.warn('Skipped "'.concat(Bh, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Vh = !1), Array.isArray(xh) && xh.every … [truncated]
+               })).reduce((function(hh, bh) {
+                 var Bh = Jh(bh, 2),
+                   xh = Bh[0],
+                   Vh = Bh[1];
+                 return dh(dh({}, hh), {}, Ih({}, xh, Vh))
+               }), {})
+             }] : hh
+           }(Bh)
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L837-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20301-L20372)

```diff
-         }(ZZ)
-       }
-       moveTo(ZZ, fZ) {
-         this._append`M${this._x0=this._x1=+ZZ},${this._y0=this._y1=+fZ}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(ZZ, fZ) {
-         this._append`L${this._x1=+ZZ},${this._y1=+fZ}`
-       }
-       quadraticCurveTo(ZZ, fZ, QZ, aZ) {
-         this._append`Q${+ZZ},${+fZ},${this._x1=+QZ},${this._y1=+aZ}`
-       }
-       bezierCurveTo(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         this._append`C${+ZZ},${+fZ},${+QZ},${+aZ},${this._x1=+sZ},${this._y1=+GZ}`
- ... (56 more removed lines; see GitHub link above)
+       }), [sh, uh, gh, Vb]);
+       var Ob = (0, xh.useRef)([]),
+         nb = function(hh) {
+           Fh.current && Fh.current.contains(hh.target) || (hh.preventDefault(), Ob.current = [])
+         };
+       (0, xh.useEffect)((function() {
+         return wh && (document.addEventListener("dragover", rh, !1), document.addEventListener("drop", nb, !1)),
+           function() {
+             wh && (document.removeEventListener("dragover", rh), document.removeEventListener("drop", nb))
+           }
+       }), [Fh, wh]), (0, xh.useEffect)((function() {
+         return !Vh && mh && Fh.current && Fh.current.focus(),
+           function() {}
+       }), [Fh, mh, Vh]);
+       var Tb = (0, xh.useCallback)((function(hh) {
+           Qh ? Qh(hh) : console.error(hh)
+ ... (224 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/155.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/155.js#L20384-L20388)

```diff
-       if (!ZZ) {
-         if (aZ) throw new Error(sZ);
-         var QZ = "function" === typeof fZ ? fZ() : fZ,
-           GZ = QZ ? "".concat(sZ, ": ").concat(QZ) : sZ;
-         throw new Error(GZ)
+       switch (bh.type) {
+         case "focus":
+           return vb(vb({}, hh), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return vb(vb({}, hh), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return vb(vb({}, Wb), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return vb(vb({}, hh), {}, {
+             isFileDialogActive: !1
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156, 710];
+ export const ids = [156];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L5-L15878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L5-L15878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L5-L15878) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L4)

```diff
-   10817: (ZZ, fZ, QZ) => {
+   9792: function(hh, bh, Bh) {
+     var xh;
+     ! function() {
+       var Vh, kh = 1e9,
+         Oh = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         vh = !0,
+         Zh = "[DecimalError] ",
+         Rh = Zh + "Invalid argument: ",
+         nh = Zh + "Exponent out of range: ",
+         oh = Math.floor,
+ ... (15858 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L6` → after: `L15880-L19365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R15880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L15880-L19365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L15880-L19365) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L6)

```diff
-       default: () => KZ
+       scaleBand: () => Vh.d,
+       scaleDiverging: () => Zk,
+       scaleDivergingLog: () => Rk,
+       scaleDivergingPow: () => Wk,
+       scaleDivergingSqrt: () => Tk,
+       scaleDivergingSymlog: () => nk,
+       scaleIdentity: () => Ub,
+       scaleImplicit: () => RB.h,
+       scaleLinear: () => rb,
+       scaleLog: () => VB,
+       scaleOrdinal: () => RB.e,
+       scalePoint: () => Vh.g,
+       scalePow: () => HB,
+       scaleQuantile: () => LB,
+       scaleQuantize: () => pB,
+       scaleRadial: () => XB,
+ ... (3470 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L8` → after: `L19367-L19371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19367-L19371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19367-L19371) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L8)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(8748),
+       Vh = Bh.n(xh),
+       kh = Bh(8765),
+       Oh = Bh.n(kh),
+       vh = Bh(8776),
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L10-L17` → after: `L19373-L19523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19373-L19523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19373-L19523) · [Before (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L10-L17)

```diff
-       GZ = QZ(7695),
-       pZ = QZ(1970),
-       yZ = QZ(1909),
-       rZ = QZ(1509),
-       NZ = QZ(10819),
-       gZ = QZ(7761),
-       IZ = QZ(10787),
-       CZ = QZ(1395);
+       Rh = Bh(8768),
+       nh = Bh.n(Rh),
+       oh = Bh(9009),
+       Wh = Bh.n(oh),
+       Th = function(hh) {
+         return 0 === hh ? 0 : hh > 0 ? 1 : -1
+       },
+       Hh = function(hh) {
+         return Vh()(hh) && hh.indexOf("%") === hh.length - 1
+       },
+       th = function(hh) {
+         return nh()(hh) && !Oh()(hh)
+       },
+       fh = function(hh) {
+         return Wh()(hh)
+       },
+ ... (135 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L19-L42` → after: `L19525-L19533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19525-L19533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19525-L19533) · [Before (L19-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L19-L42)

```diff
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, rZ.J)(), fZ = (0, pZ.useNavigatePreserveSearch)(), {
-         label: QZ,
-         goBack: aZ
-       } = (0, gZ.l)();
-       return (0, CZ.jsxs)("div", {
-         className: sZ()("ShaderPackPublishPage AnimFadeIn", (0, GZ.n)()),
-         children: [(0, CZ.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, CZ.jsx)(yZ.b, {
-             onClick: aZ,
-             children: QZ
-           })
-         }), (0, CZ.jsx)("h1", {
- ... (8 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh) {
+       return (bh = function(hh) {
+         var bh = function(hh, bh) {
+           if ("object" != xh(hh) || !hh) return hh;
+           var Bh = hh[Symbol.toPrimitive];
+           if (void 0 !== Bh) {
+             var Vh = Bh.call(hh, bh || "default");
+             if ("object" != xh(Vh)) return Vh;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L44-L45` → after: `L19535-L19543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19535-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19535-L19543) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L44-L45)

```diff
-         })]
-       })
+           return ("string" === bh ? String : Number)(hh)
+         }(hh, "string");
+         return "symbol" == xh(bh) ? bh : bh + ""
+       }(bh)) in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : hh[bh] = Bh, hh
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L48` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19633) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L48)

```diff
-   10787: (ZZ, fZ, QZ) => {
+   9024: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L50-L62` → after: `L19635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19635) · [Before (L50-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L50-L62)

```diff
-       D: () => vZ,
-       F: () => AZ,
-       G: () => SZ,
-       I: () => CZ,
-       L: () => iZ,
-       O: () => EZ,
-       S: () => tZ,
-       T: () => NZ,
-       W: () => yZ,
-       Y: () => XZ,
-       _: () => dZ,
-       ab: () => qZ,
-       cb: () => WZ,
+       C: () => Ih,
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L65-L66` → after: `L19638-L19639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19638-L19639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19638-L19639) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L65-L66)

```diff
-       j: () => cZ,
-       m: () => KZ,
+       h: () => dh,
+       l: () => ih,
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L68` → after: `L19641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19641) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L68)

```diff
-       t: () => gZ,
+       r: () => ah,
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L73-L78` → after: `L19646-L19662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19646-L19662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19646-L19662) · [Before (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L73-L78)

```diff
-     var aZ = QZ(10789),
-       sZ = QZ(459),
-       GZ = QZ(7489),
-       pZ = QZ(7761);
-     const yZ = `${pZ.f}/publish`,
-       rZ = "/docs/shaders";
+     var xh = Bh(8776),
+       Vh = Bh.n(xh),
+       kh = Bh(9009),
+       Oh = Bh.n(kh),
+       vh = Bh(8748),
+       Zh = Bh.n(vh),
+       Rh = Bh(8853),
+       nh = Bh.n(Rh),
+       oh = Bh(8677),
+       Wh = Bh.n(oh),
+       Th = Bh(52),
+       Hh = Bh(9031),
+       th = Bh(8739),
+       fh = Bh(9043),
+       Xh = Bh(9051),
+       Kh = ["children"],
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L80-L81` → after: `L19664-L19679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19664-L19679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19664-L19679) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L80-L81)

```diff
-     function NZ(ZZ) {
-       return `${pZ.f}/${encodeURIComponent(ZZ)}`
+     function wh(hh, bh) {
+       if (null == hh) return {};
+       var Bh, xh, Vh = function(hh, bh) {
+         if (null == hh) return {};
+         var Bh = {};
+         for (var xh in hh)
+           if (Object.prototype.hasOwnProperty.call(hh, xh)) {
+             if (bh.indexOf(xh) >= 0) continue;
+             Bh[xh] = hh[xh]
+           } return Bh
+       }(hh, bh);
+       if (Object.getOwnPropertySymbols) {
+         var kh = Object.getOwnPropertySymbols(hh);
+         for (xh = 0; xh < kh.length; xh++) Bh = kh[xh], bh.indexOf(Bh) >= 0 || Object.prototype.propertyIsEnumerable.call(hh, Bh) && (Vh[Bh] = hh[Bh])
+       }
+       return Vh
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L85` → after: `L19683-L19687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19683-L19687) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L85)

```diff
-       return ZZ.playerHasRank("developer") || ZZ.playerHasRank("admin")
+       return lh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, lh(hh)
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L87-L94` → after: `L19689-L19715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19689-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19689-L19715) · [Before (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L87-L94)

```diff
-     const IZ = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       CZ = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
+     var Ch = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+         touchend: "onTouchEnd",
+         touchmove: "onTouchMove",
+         touchstart: "onTouchStart",
+         contextmenu: "onContextMenu",
+         dblclick: "onDoubleClick"
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L98` → after: `L19719-L19725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19719-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19719-L19725) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L98)

```diff
-       return ZZ.withFeatures.includes(fZ) ? "with" : ZZ.withoutFeatures.includes(fZ) ? "without" : null
+       var Bh = [],
+         xh = [];
+       return xh = Array.isArray(bh) ? bh.map((function(hh) {
+         return ih(hh)
+       })) : [ih(bh)], Lh(hh).forEach((function(hh) {
+         var bh = Vh()(hh, "type.displayName") || Vh()(hh, "type.name"); - 1 !== xh.indexOf(bh) && Bh.push(hh)
+       })), Bh
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L101-L102` → after: `L19728-L19818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19728-L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19728-L19818) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L101-L102)

```diff
-     function vZ(ZZ) {
-       return null === ZZ ? "with" : "with" === ZZ ? "without" : null
+     function dh(hh, bh) {
+       var Bh = ph(hh, bh);
+       return Bh && Bh[0]
+     }
+     var Ih = function(hh) {
+         if (!hh || !hh.props) return !1;
+         var bh = hh.props,
+           Bh = bh.width,
+           xh = bh.height;
+         return !(!(0, th.H)(Bh) || Bh <= 0 || !(0, th.H)(xh) || xh <= 0)
+       },
+       Jh = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       Sh = function(hh) {
+         return hh && hh.type && Zh()(hh.type) && Jh.indexOf(hh.type) >= 0
+       },
+       ah = function(hh) {
+ ... (75 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L106` → after: `L19833-L19837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19833-L19837) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L106)

```diff
-       return "with" === ZZ ? "only" : null === ZZ ? "include" : void 0
+       return Oh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, Oh(hh)
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L110-L114` → after: `L19841-L19846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19841-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19841-L19846) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L110-L114)

```diff
-       const QZ = KZ(ZZ, fZ),
-         aZ = ZZ => ZZ.filter((ZZ => ZZ !== fZ));
-       return {
-         withFeatures: null === QZ ? [...ZZ.withFeatures, fZ] : aZ(ZZ.withFeatures),
-         withoutFeatures: "with" === QZ ? [...ZZ.withoutFeatures, fZ] : aZ(ZZ.withoutFeatures)
+       var Bh = Object.keys(hh);
+       if (Object.getOwnPropertySymbols) {
+         var xh = Object.getOwnPropertySymbols(hh);
+         bh && (xh = xh.filter((function(bh) {
+           return Object.getOwnPropertyDescriptor(hh, bh).enumerable
+         }))), Bh.push.apply(Bh, xh)
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L126-L137` → after: `L19852-L19858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19852-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19852-L19858) · [Before (L126-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L126-L137)

```diff
-       var fZ, QZ, sZ;
-       const pZ = ZZ.get(zZ),
-         yZ = (null !== (fZ = ZZ.get(oZ)) && void 0 !== fZ ? fZ : bZ).split(","),
-         rZ = ZZ.get(JZ);
-       return {
-         section: "favourites" === pZ || "mine" === pZ ? pZ : "explore",
-         sort: null !== (QZ = aZ.z.find((fZ => fZ === ZZ.get(hZ)))) && void 0 !== QZ ? QZ : cZ,
-         withFeatures: IZ.filter((ZZ => yZ.includes(ZZ) && !yZ.includes(`-${ZZ}`))),
-         withoutFeatures: IZ.filter((ZZ => yZ.includes(`-${ZZ}`))),
-         searchQuery: (null === (sZ = ZZ.get(nZ)) || void 0 === sZ ? void 0 : sZ.slice(0, aZ.L)) || null,
-         pageNumber: (0, GZ.h)(ZZ.get(GZ.e)),
-         banned: "only" === rZ ? "with" : "include" === rZ ? null : "without"
+       for (var bh = 1; bh < arguments.length; bh++) {
+         var Bh = null != arguments[bh] ? arguments[bh] : {};
+         bh % 2 ? vh(Object(Bh), !0).forEach((function(bh) {
+           Rh(hh, bh, Bh[bh])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(hh, Object.getOwnPropertyDescriptors(Bh)) : vh(Object(Bh)).forEach((function(bh) {
+           Object.defineProperty(hh, bh, Object.getOwnPropertyDescriptor(Bh, bh))
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L141-L157` → after: `L19863-L19881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19863-L19881) · [Before (L141-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L141-L157)

```diff
-     function WZ(ZZ, fZ) {
-       var QZ;
-       const aZ = MZ(fZ);
-       (0, GZ.i)(ZZ, zZ, "explore" === fZ.section ? null : fZ.section), (0, GZ.i)(ZZ, hZ, fZ.sort === cZ ? null : fZ.sort), (0, GZ.i)(ZZ, oZ, aZ === bZ ? null : aZ), (0, GZ.i)(ZZ, nZ, fZ.searchQuery), (0, GZ.i)(ZZ, JZ, null !== (QZ = uZ(fZ.banned)) && void 0 !== QZ ? QZ : null), ( … [truncated]
-     }
- 
-     function SZ(ZZ) {
-       const fZ = new URLSearchParams;
-       return WZ(fZ, {
-         section: "explore",
-         sort: cZ,
-         withFeatures: "strict" === ZZ ? [ZZ] : [ZZ, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
- ... (1 more removed lines; see GitHub link above)
+     function Rh(hh, bh, Bh) {
+       return (bh = function(hh) {
+         var bh = function(hh, bh) {
+           if ("object" != Oh(hh) || !hh) return hh;
+           var Bh = hh[Symbol.toPrimitive];
+           if (void 0 !== Bh) {
+             var xh = Bh.call(hh, bh || "default");
+             if ("object" != Oh(xh)) return xh;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === bh ? String : Number)(hh)
+         }(hh, "string");
+         return "symbol" == Oh(bh) ? bh : bh + ""
+       }(bh)) in hh ? Object.defineProperty(hh, bh, {
+         value: Bh,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L159-L161` → after: `L19883-L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19883-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19883-L19922) · [Before (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L159-L161)

```diff
- 
-     function LZ(ZZ) {
-       return MZ(ZZ) === bZ
+     var nh = function(hh) {
+       var bh = hh.children,
+         Bh = hh.formattedGraphicalItems,
+         Oh = hh.legendWidth,
+         vh = hh.legendContent,
+         Rh = (0, kh.h)(bh, xh.d);
+       if (!Rh) return null;
+       var nh, oh = xh.d.defaultProps,
+         Wh = void 0 !== oh ? Zh(Zh({}, oh), Rh.props) : {};
+       return nh = Rh.props && Rh.props.payload ? Rh.props && Rh.props.payload : "children" === vh ? (Bh || []).reduce((function(hh, bh) {
+         var Bh = bh.item,
+           xh = bh.props,
+           Vh = xh.sectors || xh.data || [];
+         return hh.concat(Vh.map((function(hh) {
+           return {
+             type: Rh.props.iconType || Bh.props.legendType,
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L164-L165` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19934-L19935) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L164-L165)

```diff
-     function eZ(ZZ) {
-       return null !== ZZ.searchQuery || "with" === ZZ.banned || MZ(ZZ) !== bZ
+     function vh(hh, bh, Bh) {
+       return !0 === bh ? Vh()(hh, Bh) : Oh()(bh) ? Vh()(hh, bh) : hh
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L169-L172` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19951-L19955) · [Before (L169-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L169-L172)

```diff
-       return IZ.flatMap((fZ => {
-         const QZ = KZ(ZZ, fZ);
-         return "with" === QZ ? [fZ] : "without" === QZ ? [`-${fZ}`] : []
-       })).join(",")
+       return Oh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, Oh(hh)
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L174-L178` → after: `L19957-L19958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19957-L19958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19957-L19958) · [Before (L174-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L174-L178)

```diff
-     const XZ = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
+     var vh = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       Zh = ["points", "pathLength"],
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L180-L220` → after: `L19960-L19986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19960-L19986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19960-L19986) · [Before (L180-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L180-L220)

```diff
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
-       };
- 
-     function EZ(ZZ) {
-       return Math.round(100 * Math.max(0, 1 - 1 / ZZ))
-     }
- 
-     function tZ(ZZ, fZ, QZ, sZ) {
-       const GZ = [];
-       ZZ.isBanned && GZ.push({
-         tone: "warning",
-         text: sZ("shaderPackListing:ownerBanned"),
- ... (25 more removed lines; see GitHub link above)
+         svg: ["viewBox", "children"],
+         polygon: Zh,
+         polyline: Zh
+       },
+       nh = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       oh = function(hh, bh) {
+         if (!hh || "function" === typeof hh || "boolean" === typeof hh) return null;
+         var Bh = hh;
+         if ((0, xh.isValidElement)(hh) && (Bh = hh.props), !kh()(Bh)) return null;
+         var Vh = {};
+         return Object.keys(Bh).forEach((function(hh) {
+           nh.includes(hh) && (Vh[hh] = bh || function(bh) {
+             return Bh[hh](Bh, bh)
+           })
+         })), Vh
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L222-L227` → after: `L19988-L20003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19988-L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L19988-L20003) · [Before (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L222-L227)

```diff
-       return ZZ.listed || GZ.push({
-         tone: "info",
-         text: sZ("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), GZ
-     }
+   },
+   9039: (hh, bh) => {
+     var Bh, xh = Symbol.for("react.element"),
+       Vh = Symbol.for("react.portal"),
+       kh = Symbol.for("react.fragment"),
+       Oh = Symbol.for("react.strict_mode"),
+       vh = Symbol.for("react.profiler"),
+       Zh = Symbol.for("react.provider"),
+       Rh = Symbol.for("react.context"),
+       nh = Symbol.for("react.server_context"),
+       oh = Symbol.for("react.forward_ref"),
+       Wh = Symbol.for("react.suspense"),
+       Th = Symbol.for("react.suspense_list"),
+       Hh = Symbol.for("react.memo"),
+       th = Symbol.for("react.lazy"),
+       fh = Symbol.for("react.offscreen");
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L230` → after: `L20006-L20033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20006-L20033) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L230)

```diff
-       return Math.max(1, Math.round(ZZ / 1024))
+       if ("object" === typeof hh && null !== hh) {
+         var bh = hh.$$typeof;
+         switch (bh) {
+           case xh:
+             switch (hh = hh.type) {
+               case kh:
+               case vh:
+               case Oh:
+               case Wh:
+               case Th:
+                 return hh;
+               default:
+                 switch (hh = hh && hh.$$typeof) {
+                   case nh:
+                   case Rh:
+                   case oh:
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L232-L234` → after: `L20035-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20035-L20036) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L232-L234)

```diff
- 
-     function HZ(ZZ, fZ, QZ) {
-       return ZZ instanceof sZ.e && ZZ.errorMessageForUser ? ZZ.errorMessageForUser : fZ(QZ)
+     Bh = Symbol.for("react.module.reference"), bh.isFragment = function(hh) {
+       return Xh(hh) === kh
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L237` → after: `L20039-L20053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20039-L20053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20039-L20053) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L237)

```diff
-   10897: (ZZ, fZ, QZ) => {
+   9031: (hh, bh, Bh) => {
+     hh.exports = Bh(9039)
+   },
+   8667: (hh, bh, Bh) => {
+     function xh(hh) {
+       var bh, Bh, Vh = "";
+       if ("string" == typeof hh || "number" == typeof hh) Vh += hh;
+       else if ("object" == typeof hh)
+         if (Array.isArray(hh)) {
+           var kh = hh.length;
+           for (bh = 0; bh < kh; bh++) hh[bh] && (Bh = xh(hh[bh])) && (Vh && (Vh += " "), Vh += Bh)
+         } else
+           for (Bh in hh) hh[Bh] && (Vh && (Vh += " "), Vh += Bh);
+       return Vh
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L239-L240` → after: `L20055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20055) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L239-L240)

```diff
-       b: () => sZ,
-       c: () => GZ
+       b: () => Vh
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L242-L247` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20057-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20057-L20059) · [Before (L242-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L242-L247)

```diff
-     var aZ = QZ(34);
-     const sZ = "shaderPack";
-     async function GZ() {
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+     const Vh = function() {
+       for (var hh, bh, Bh = 0, Vh = "", kh = arguments.length; Bh < kh; Bh++)(hh = arguments[Bh]) && (bh = xh(hh)) && (Vh && (Vh += " "), Vh += bh);
+       return Vh
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L250` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20062) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L250)

```diff
-   10789: (ZZ, fZ, QZ) => {
+   9745: (hh, bh, Bh) => {
```

#### 34. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L252-L270` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20064-L20065) · [Before (L252-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L252-L270)

```diff
-       D: () => yZ,
-       F: () => pZ,
-       I: () => aZ,
-       J: () => CZ,
-       L: () => gZ,
-       P: () => JZ,
-       T: () => IZ,
-       X: () => NZ,
-       b: () => uZ,
-       f: () => zZ,
-       h: () => qZ,
-       j: () => KZ,
-       l: () => nZ,
-       m: () => vZ,
-       q: () => bZ,
-       t: () => rZ,
- ... (3 more removed lines; see GitHub link above)
+       d: () => kh,
+       g: () => vh
```

#### 35. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L272-L290` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20067-L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20067-L20068) · [Before (L272-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L272-L290)

```diff
-     const aZ = ["forest", "desert", "water", "night", "cave"];
-     const sZ = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       GZ = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var xh = Bh(9749),
+       Vh = Bh(9755);
```

#### 36. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L292-L293` → after: `L20070-L20118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20070-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20070-L20118) · [Before (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L292-L293)

```diff
-     function NZ(ZZ, fZ) {
-       return ZZ.slice(0, fZ).replace(/[\uD800-\uDBFF]$/, "")
+     function kh() {
+       var hh, bh, Bh = (0, Vh.e)().unknown(void 0),
+         Oh = Bh.domain,
+         vh = Bh.range,
+         Zh = 0,
+         Rh = 1,
+         nh = !1,
+         oh = 0,
+         Wh = 0,
+         Th = .5;
+ 
+       function Hh() {
+         var Bh = Oh().length,
+           xh = Rh < Zh,
+           Vh = xh ? Rh : Zh,
+           kh = xh ? Zh : Rh;
+ ... (33 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L300-L302` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20122-L20125) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L300-L302)

```diff
-       const fZ = ZZ,
-         QZ = null === fZ || void 0 === fZ ? void 0 : fZ.files;
-       return "number" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.apiVersion) && "string" === typeof fZ.name && (null === fZ.author || "string" === typeof fZ.author) && (void 0 === fZ.keepCircleShadows || "boolean" === typeof fZ.keepCircleShadows) && "object" === typeof … [truncated]
+       var bh = hh.copy;
+       return hh.padding = hh.paddingOuter, delete hh.paddingInner, delete hh.paddingOuter, hh.copy = function() {
+         return Oh(bh())
+       }, hh
```

#### 38. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L306-L311` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20134-L20141) · [Before (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L306-L311)

```diff
-       return {
-         apiVersion: fZ.apiVersion,
-         name: ZZ.name,
-         author: ZZ.ownerName,
-         description: ZZ.description || null,
-         keepCircleShadows: !0 === fZ.keepCircleShadows
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(hh);
+           break;
+         default:
+           this.range(bh).domain(hh)
```

#### 39. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L317-L318` → after: `L20146-L20192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20146-L20192) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L317-L318)

```diff
-     function zZ(ZZ) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(ZZ)}`
+     function Vh(hh, bh) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof hh ? this.interpolator(hh) : this.range(hh);
+           break;
+         default:
+           this.domain(hh), "function" === typeof bh ? this.interpolator(bh) : this.range(bh)
+       }
+       return this
+     }
+     Bh.d(bh, {
+       e: () => Vh,
+       g: () => xh
+     })
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L320-L321` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20194) · [Before (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L320-L321)

```diff
-     const hZ = "Screenshot generation failed.",
-       oZ = "Its screenshots couldn't be generated:";
+     Set;
```

#### 41. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L323-L325` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20196-L20202) · [Before (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L323-L325)

```diff
-     function nZ(ZZ) {
-       var fZ;
-       return ZZ === hZ || null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsWith(oZ)) && void 0 !== fZ && fZ
+     function Vh(hh, bh) {
+       let {
+         _intern: Bh,
+         _key: xh
+       } = hh;
+       const Vh = xh(bh);
+       return Bh.has(Vh) ? Bh.get(Vh) : bh
```

#### 42. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L329` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20206-L20211) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L329)

```diff
-       return `shaderPacks/${ZZ}/${fZ}.json`
+       let {
+         _intern: Bh,
+         _key: xh
+       } = hh;
+       const Vh = xh(bh);
+       return Bh.has(Vh) ? Bh.get(Vh) : (Bh.set(Vh, bh), bh)
```

#### 43. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L332-L333` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20214-L20220) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L332-L333)

```diff
-     function cZ(ZZ, fZ, QZ, aZ) {
-       return null === fZ.renderId ? bZ(ZZ, fZ.baselineVersion, QZ, aZ) : `${ZZ}/${function(ZZ,fZ,QZ,aZ){return`shaderPacks/${ZZ}/${fZ}/${QZ}-${aZ}.webp`}(fZ.packId,fZ.renderId,QZ,aZ)}`
+     function Oh(hh, bh) {
+       let {
+         _intern: Bh,
+         _key: xh
+       } = hh;
+       const Vh = xh(bh);
+       return Bh.has(Vh) && (bh = Bh.get(Vh), Bh.delete(Vh)), bh
```

#### 44. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L336-L337` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20223-L20224) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L336-L337)

```diff
-     function bZ(ZZ, fZ, QZ, aZ) {
-       return `${ZZ}/${function(ZZ,fZ,QZ){return`shaderPacks/baseline/${ZZ}/${fZ}-${QZ}.webp`}(fZ,QZ,aZ)}`
+     function vh(hh) {
+       return null !== hh && "object" === typeof hh ? hh.valueOf() : hh
```

#### 45. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L339-L341` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20226-L20227) · [Before (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L339-L341)

```diff
-   },
-   8564: (ZZ, fZ, QZ) => {
-     var aZ = QZ(8567);
+     var Zh = Bh(9749);
+     const Rh = Symbol("implicit");
```

#### 46. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L343` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20229-L20233) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L343)

```diff
-     function sZ() {}
+     function nh() {
+       var hh = new xh,
+         bh = [],
+         Bh = [],
+         Vh = Rh;
```

#### 47. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L345-L350` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20235-L20239) · [Before (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L345-L350)

```diff
-     function GZ() {}
-     GZ.resetWarningCache = sZ, ZZ.exports = function() {
-       function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
-         if (pZ !== aZ) {
-           var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw yZ.name = "Invariant Violation", yZ
+       function kh(xh) {
+         let kh = hh.get(xh);
+         if (void 0 === kh) {
+           if (Vh !== Rh) return Vh;
+           hh.set(xh, kh = bh.push(xh) - 1)
```

#### 48. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L354` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20263-L20269) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L354)

```diff
-       function fZ() {
+     function xh(hh) {
+       return "object" === typeof hh && "length" in hh ? hh : Array.from(hh)
+     }
+   },
+   9698: (hh, bh, Bh) => {
+     function xh(hh) {
+       return function() {
```

#### 49. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L384-L385` → after: `L20277-L20374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20277-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20277-L20374) · [Before (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L384-L385)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   9703: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Rh
+     });
+     const xh = Math.PI,
+       Vh = 2 * xh,
+       kh = 1e-6,
+       Oh = Vh - kh;
+ 
+     function vh(hh) {
+       this._ += hh[0];
+       for (let bh = 1, Bh = hh.length; bh < Bh; ++bh) this._ += arguments[bh] + hh[bh]
+     }
+     class Zh {
+       constructor(hh) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == hh ? vh : function(hh) {
+ ... (82 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L387-L388` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20376-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/156.js#L20376-L20390) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/156.js#L387-L388)

```diff
-   8567: ZZ => {
-     ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   9562: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => kh
+     });
+     var xh = !0,
+       Vh = "Invariant failed";
+ 
+     function kh(hh, bh) {
+       if (!hh) {
+         if (xh) throw new Error(Vh);
+         var Bh = "function" === typeof bh ? bh() : bh,
+           kh = Bh ? "".concat(Vh, ": ").concat(Bh) : Vh;
+         throw new Error(kh)
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157];
+ export const ids = [157, 714];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L79` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L4-L42) · [Before (L4-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L4-L79)

```diff
-   10941: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return aZ = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ZZ) {
-         return typeof ZZ
-       } : function(ZZ) {
-         return ZZ && "function" == typeof Symbol && ZZ.constructor === Symbol && ZZ !== Symbol.prototype ? "symbol" : typeof ZZ
-       }, aZ(ZZ)
-     }
-     Object.defineProperty(fZ, "__esModule", {
-       value: !0
-     }), fZ.default = void 0;
-     var sZ = IZ(QZ(1360)),
-       GZ = function(ZZ, fZ) {
-         if (!fZ && ZZ && ZZ.__esModule) return ZZ;
-         if (null === ZZ || "object" !== aZ(ZZ) && "function" !== typeof ZZ) return {
-           default: ZZ
- ... (60 more removed lines; see GitHub link above)
+   10852: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Th
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(7724),
+       Oh = Bh(1974),
+       vh = Bh(1924),
+       Zh = Bh(1467),
+       Rh = Bh(10860),
+       nh = Bh(7786),
+       oh = Bh(10815),
+       Wh = Bh(1364);
+ 
+     function Th() {
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L81-L85` → after: `L44-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L44-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L44-L111) · [Before (L81-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L81-L85)

```diff
-         }
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var GZ, pZ = !0,
-         yZ = !1;
+         })]
+       })
+     }
+   },
+   10815: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => oh,
+       E: () => Hh,
+       H: () => Yh,
+       I: () => Lh,
+       K: () => Wh,
+       O: () => gh,
+       R: () => ah,
+       V: () => Nh,
+       Z: () => Rh,
+       _: () => vh,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L87-L88` → after: `L113-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L113-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L113-L276) · [Before (L87-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L87-L88)

```diff
-         s: function() {
-           QZ = QZ.call(ZZ)
+         withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
+         withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
+       }
+     }
+     const Xh = "section",
+       Kh = "sort",
+       mh = "filters",
+       wh = "q",
+       lh = "banned",
+       Ch = "popular",
+       ih = "strict";
+ 
+     function Yh(hh) {
+       var bh, Bh, Vh;
+       const Oh = hh.get(Xh),
+         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L90-L92` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L278-L280) · [Before (L90-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L90-L92)

```diff
-         n: function() {
-           var ZZ = QZ.next();
-           return pZ = ZZ.done, ZZ
+         large: {
+           width: 1920,
+           height: 1080
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L94-L183` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L282-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L282-L284) · [Before (L94-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L94-L183)

```diff
-         e: function(ZZ) {
-           yZ = !0, GZ = ZZ
-         },
-         f: function() {
-           try {
-             pZ || null == QZ.return || QZ.return()
-           } finally {
-             if (yZ) throw GZ
-           }
-         }
-       }
-     }
- 
-     function KZ(ZZ, fZ) {
-       (null == fZ || fZ > ZZ.length) && (fZ = ZZ.length);
-       for (var QZ = 0, aZ = new Array(fZ); QZ < fZ; QZ++) aZ[QZ] = ZZ[QZ];
- ... (74 more removed lines; see GitHub link above)
+         thumb: {
+           width: 640,
+           height: 360
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L186-L469` → after: `L287-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L287-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L287-L341) · [Before (L186-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L186-L469)

```diff
-       JZ = function(ZZ) {
-         ! function(ZZ, fZ) {
-           if ("function" !== typeof fZ && null !== fZ) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(ZZ, "prototype", {
-             value: Object.create(fZ && fZ.prototype, {
-               constructor: {
-                 value: ZZ,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), fZ && uZ(ZZ, fZ)
-         }(pZ, ZZ);
-         var fZ, QZ, aZ, GZ = qZ(pZ);
- 
- ... (268 more removed lines; see GitHub link above)
+       kh = ["popular", "updated", "newest"],
+       Oh = 3,
+       vh = 32,
+       Zh = 300;
+ 
+     function Rh(hh, bh) {
+       return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const nh = 64,
+       oh = 512,
+       Wh = 18e5;
+ 
+     function Th(hh) {
+       const bh = hh,
+         Bh = null === bh || void 0 === bh ? void 0 : bh.files;
+       return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L512-L515` → after: `L384-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L384-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/157.js#L384-L387) · [Before (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/157.js#L512-L515)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
-   },
-   8567: ZZ => {
+   8568: (hh, bh, Bh) => {
+     hh.exports = Bh(8573)()
+   },
+   8578: hh => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L4-L11) · [Before (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L5-L16)

```diff
-   42155: (ZZ, fZ) => {
-     var QZ = "anchor",
-       aZ = [9875],
-       sZ = "f13d",
-       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.f = fZ.b
-   },
-   11254: (ZZ, fZ) => {
+   10957: (hh, bh, Bh) => {
+     function xh(hh) {
+       return xh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
+         return typeof hh
+       } : function(hh) {
+         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
+       }, xh(hh)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L448-L449) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L20-L28)

```diff
-     var QZ = "bolt",
-       aZ = [9889, "zap"],
-       sZ = "f0e7",
-       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
+     var Ch = lh;
+     bh.default = Ch
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L451-L457) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L30-L39)

```diff
-   11350: (ZZ, fZ) => {
-     var QZ = "circle",
-       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sZ = "f111",
-       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     fZ.b = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [512, 512, aZ, sZ, GZ]
-     }, fZ.f = fZ.b
+   10954: (hh, bh, Bh) => {
+     var xh;
+     bh.e = void 0;
+     var Vh = ((xh = Bh(10957)) && xh.__esModule ? xh : {
+       default: xh
+     }).default;
+     bh.e = Vh
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L459) · [Before (L41-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L41-L118)

```diff
-   42160: (ZZ, fZ) => {
-     var QZ = "cloud",
-       aZ = [9729],
-       sZ = "f0c2",
-       GZ = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     fZ.e = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.g = fZ.e
-   },
-   42165: (ZZ, fZ) => {
-     var QZ = "club",
-       aZ = [9827],
-       sZ = "f327",
-       GZ = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   10972: (hh, bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L462-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L462-L466) · [Before (L121-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L121-L129)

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

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L468-L469) · [Before (L131-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L131-L294)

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

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L512-L513) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L337-L338)

```diff
-   8558: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ(8564)()
+   8568: (hh, bh, Bh) => {
+     hh.exports = Bh(8573)()
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L515) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L340)

```diff
-   8567: ZZ => {
+   8578: hh => {
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L518-L520) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L343-L345)

```diff
-   42942: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
+   10963: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => Yh
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L522-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L522-L691) · [Before (L347-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L347-L353)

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

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L693-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L693-L721) · [Before (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L355-L357)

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

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L723-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L723-L791) · [Before (L359-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L359-L476)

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

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L793-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/158.js#L793-L799) · [Before (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/158.js#L478-L482)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/159.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159, 160];
+ export const ids = [159];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/159.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/159.js#L4)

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

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/159.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       d: () => pZ,
-       f: () => GZ
+       c: () => Oh
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/159.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/159.js#L9-L17)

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

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L368-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/159.js#L368-L476) · [Before (L19-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/159.js#L19-L238)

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

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/159.js#L478-L482) · [Before (L240-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/159.js#L240-L248)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160];
+ export const ids = [160, 161];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   8580: (ZZ, fZ, QZ) => {
+   8588: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L6-L10) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L6-L10)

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

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L15)

```diff
-         if ((0, sZ.e)(QZ)) throw QZ;
+         if ((0, Vh.f)(Bh)) throw Bh;
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L20)

```diff
-       const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
+       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L26)

```diff
-       if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
+       if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L30-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L30-L131) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L30)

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

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L135) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L34)

```diff
-     var aZ = QZ(8580);
+     var xh = Bh(8588);
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L139-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/160.js#L139-L246) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/160.js#L38-L39)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 166, 205];
+ export const ids = [161];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   8610: (ZZ, fZ, QZ) => {
+   8588: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/161.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/161.js#L6)

```diff
-       c: () => gZ,
+       b: () => Oh,
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/161.js#L9-L17) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/161.js#L9-L17)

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

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L208-L878` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/161.js#L38-L39) · [Before (L208-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/161.js#L208-L878)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 294];
+ export const ids = [162, 167, 206];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   39908: (ZZ, fZ, QZ) => {
+   8624: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L6)

```diff
-       c: () => pZ
+       d: () => nh,
+       f: () => Rh
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L10` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L9-L18) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L8-L10)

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

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L14-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L22-L24) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L14-L19)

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

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L21-L39` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L26-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L26-L48) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L21-L39)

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

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L41-L47` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L50-L52) · [Before (L41-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L41-L47)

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

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L50-L52` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L55-L58) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L50-L52)

```diff
-   39601: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       EverythingMenu: () => bq
+   10869: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => vh,
+       g: () => Zh
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L54-L197` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L60-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L60-L62) · [Before (L54-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L54-L197)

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

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L199-L482` → after: `L64-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L64-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L64-L70) · [Before (L199-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L199-L482)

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

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L516-L520` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L74-L76) · [Before (L516-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L516-L520)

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

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L522-L601` → after: `L78-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L78-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L78-L102) · [Before (L522-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L522-L601)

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

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L691` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L108-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L108-L111) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L691)

```diff
-         setApplySettingsCallback: fZ
+         className: bh,
+         label: Bh,
+         diagnostics: Vh,
+         t: Oh
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L693-L712` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L113) · [Before (L693-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L693-L712)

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

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L714-L766` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L115) · [Before (L714-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L714-L766)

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

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L768-L862` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L117-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L117-L121) · [Before (L768-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L768-L862)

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

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L866-L881` → after: `L125-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L125-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L125-L142) · [Before (L866-L881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L866-L881)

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

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L885` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L146-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L146-L149) · [Before (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L885)

```diff
-         preview: fZ
+         busy: bh,
+         disabled: Bh,
+         onFiles: xh,
+         footer: Vh
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L889-L1321` → after: `L153-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L153-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L153-L163) · [Before (L889-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L889-L1321)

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

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1324-L1582` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L166-L170) · [Before (L1324-L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1324-L1582)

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

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1584-L1640` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L172-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L172-L175) · [Before (L1584-L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1584-L1640)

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

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1642-L1709` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L177-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L177-L178) · [Before (L1642-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1642-L1709)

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

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1711-L1713` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L180-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L180-L182) · [Before (L1711-L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1711-L1713)

```diff
-               className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
-               children: (0, nQ.jsx)(VQ.d, {
-                 tierId: oZ.id
+               className: "ShaderPackDropZoneIcon",
+               children: (0, Hh.jsx)(Zh.b, {
+                 name: "up-from-bracket"
```

#### 24. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1715-L1762` → after: `L184-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L184-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L184-L190) · [Before (L1715-L1762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1715-L1762)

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

#### 25. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1967-L1985` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L193-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L193-L196) · [Before (L1967-L1985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1967-L1985)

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

#### 26. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L1987` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L198) · [Before (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L1987)

```diff
-           circleInfoText: QZ("newHud:settingInfo")
+           children: Vh
```

#### 27. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16946-L16956` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L205-L206) · [Before (L16946-L16956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16946-L16956)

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

#### 28. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16958-L16973` → after: `L208-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L208-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L208-L221) · [Before (L16958-L16973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16958-L16973)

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

#### 29. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16975-L16981` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L223) · [Before (L16975-L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16975-L16981)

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

#### 30. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16984` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L226) · [Before (L16984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16984)

```diff
-   39603: (ZZ, fZ, QZ) => {
+   8606: (hh, bh, Bh) => {
```

#### 31. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16986` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L228-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L228-L230) · [Before (L16986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16986)

```diff
-       d: () => sZ
+       b: () => vh,
+       c: () => Oh,
+       e: () => kh
```

#### 32. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16988` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L232-L233) · [Before (L16988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16988)

```diff
-     var aZ = QZ(913);
+     var xh = Bh(8612);
+     const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];
```

#### 33. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16990-L16991` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L235-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L235-L239) · [Before (L16990-L16991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L16990-L16991)

```diff
-     function sZ(ZZ) {
-       return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
+     function kh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const xh = {};
+       for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
+       return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
```

#### 34. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17011-L17012` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L243) · [Before (L17011-L17012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17011-L17012)

```diff
-       var fZ;
-       return !yZ.has(ZZ) && !rZ.test(ZZ) && (null === (fZ = (0, pZ.e)(sZ.e, ZZ)) || void 0 === fZ ? void 0 : fZ.name) === ZZ
+       return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
```

#### 35. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17016` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L247-L250) · [Before (L17016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17016)

```diff
-       return NZ.has(ZZ)
+       const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
+       if (0 === bh.size) return [];
+       const Bh = nh([...bh.values()]);
+       return 0 === Bh[0].length ? [] : Bh
```

#### 36. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17020` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L254) · [Before (L17020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17020)

```diff
-       return gZ(ZZ) || IZ(ZZ)
+       return Vh.map((bh => bh(hh)))
```

#### 37. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17022` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L256) · [Before (L17022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17022)

```diff
-     const KZ = ["SuperGem", "MemberCore"];
+     const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));
```

#### 38. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17025-L17030` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L259-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L259-L269) · [Before (L17025-L17030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17025-L17030)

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

#### 39. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17033-L17035` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L272-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L272-L279) · [Before (L17033-L17035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17033-L17035)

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

#### 40. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17038` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L282) · [Before (L17038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17038)

```diff
-   39803: (ZZ, fZ, QZ) => {
+   10928: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17040-L17043` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L284) · [Before (L17040-L17043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17040-L17043)

```diff
-       e: () => IZ,
-       g: () => pZ,
-       h: () => NZ,
-       l: () => rZ
+       e: () => Wh
```

#### 42. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17045-L17179` → after: `L286-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L286-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L286-L293) · [Before (L17045-L17179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17045-L17179)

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

#### 43. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17182` → after: `L296-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L296-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L296-L306) · [Before (L17182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17182)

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

#### 44. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17186-L17187` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L310-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L310-L330) · [Before (L17186-L17187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17186-L17187)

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

#### 45. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17191-L17198` → after: `L356-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L356-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L356-L405) · [Before (L17191-L17198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17191-L17198)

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

#### 46. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17200-L17217` → after: `L407-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L407-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L407-L494) · [Before (L17200-L17217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17200-L17217)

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

#### 47. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17220` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L497-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L497-L501) · [Before (L17220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17220)

```diff
-     function IZ(ZZ, fZ) {
+     function lh(hh) {
+       var bh;
+       let {
+         picked: Bh
+       } = hh;
```

#### 48. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17222-L17227` → after: `L503-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L503-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L503-L533) · [Before (L17222-L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17222-L17227)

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

#### 49. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17231` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L555) · [Before (L17231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17231)

```diff
-   10251: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 50. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17233-L17234` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L557-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L557-L559) · [Before (L17233-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17233-L17234)

```diff
-       e: () => aZ,
-       h: () => sZ
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
```

#### 51. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17236-L17237` → after: `L561-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L561-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L561-L565) · [Before (L17236-L17237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17236-L17237)

```diff
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+     var xh = Bh(8616);
+     const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
+       strict: hh,
+       program: bh
+     })))))
```

#### 52. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17239` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L567) · [Before (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17239)

```diff
-   10380: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 53. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17242-L17250` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L570) · [Before (L17242-L17250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17242-L17250)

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

#### 54. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17252` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L572-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L572-L590) · [Before (L17252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17252)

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

#### 55. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17254` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L592) · [Before (L17254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17254)

```diff
-   39613: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 56. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17273-L17277` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L596) · [Before (L17273-L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17273-L17277)

```diff
-       i: () => yZ,
-       k: () => pZ,
-       m: () => gZ,
-       n: () => NZ,
-       r: () => IZ
+       i: () => oh
```

#### 57. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17279-L17286` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L598-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L598-L604) · [Before (L17279-L17286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17279-L17286)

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

#### 58. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17289` → after: `L607-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L607-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L607-L697) · [Before (L17289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17289)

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

#### 59. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17292-L17293` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L700) · [Before (L17292-L17293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17292-L17293)

```diff
-   39957: () => {},
-   8604: (ZZ, fZ, QZ) => {
+   8616: (hh, bh, Bh) => {
```

#### 60. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17295-L17296` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L702-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L702-L704) · [Before (L17295-L17296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17295-L17296)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       b: () => vh,
+       d: () => Oh,
+       g: () => xh,
```

#### 61. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17298-L17300` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L706-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L706-L708) · [Before (L17298-L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17298-L17300)

```diff
-       l: () => uZ,
-       m: () => IZ,
-       q: () => sZ,
+       k: () => oh,
+       n: () => Vh,
+       o: () => kh,
```

#### 62. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17302-L17304` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L710-L711) · [Before (L17302-L17304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17302-L17304)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 63. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17323` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L730) · [Before (L17323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17323)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 64. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17332` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L739) · [Before (L17332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17332)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 65. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17340` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L747) · [Before (L17340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17340)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 66. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17343` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L750) · [Before (L17343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17343)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 67. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17368-L17371` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L775-L778) · [Before (L17368-L17371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17368-L17371)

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

#### 68. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L17404` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/162.js#L811) · [Before (L17404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/162.js#L17404)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 166, 205];
+ export const ids = [163, 296];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   39877: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L16345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L16345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L6-L16345) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L6)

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

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8` → after: `L16347-L16463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16347-L16463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16347-L16463) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L8)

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

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L10` → after: `L16465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16465) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L10)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16` → after: `L16471-L16484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16471-L16484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16471-L16484) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L16)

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

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L19` → after: `L16487-L16489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16487-L16489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16487-L16489) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L19)

```diff
-       installListedShaderPack: () => CZ
+       d: () => Rh,
+       e: () => th,
+       h: () => Hh
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L21-L39` → after: `L16491-L16527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16491-L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16491-L16527) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L21-L39)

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

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L43-L89` → after: `L16538-L16563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16538-L16563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16538-L16563) · [Before (L43-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L43-L89)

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

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L91-L95` → after: `L16565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16565) · [Before (L91-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, gZ.toStoredShaderPack)(KZ, CZ, {
-           packId: ZZ.packId,
-           sourceHash: ZZ.sourceHash
-         })
+         outcome: "taken"
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L99` → after: `L16569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16569) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L99)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   39667: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L102` → after: `L16572-L16573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16572-L16573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16572-L16573) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L102)

```diff
-       shaderPackTextures: () => yZ
+       g: () => kh,
+       k: () => Oh
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L104-L106` → after: `L16575-L16604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16575-L16604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16575-L16604) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L104-L106)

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

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L109-L116` → after: `L16607-L16608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16607-L16608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16607-L16608) · [Before (L109-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L109-L116)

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

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L120` → after: `L16612-L16628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16612-L16628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16612-L16628) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L120)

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

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L124` → after: `L16825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16825) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L124)

```diff
-   10875: (ZZ, fZ, QZ) => {
+   10503: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L127-L128` → after: `L16828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16828) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L127-L128)

```diff
-       e: () => KZ,
-       i: () => IZ
+       h: () => Oh
```

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L130-L136` → after: `L16830-L17010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16830-L17010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L16830-L17010) · [Before (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L130-L136)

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

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L139-L149` → after: `L17013-L17032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17013-L17032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17013-L17032) · [Before (L139-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L139-L149)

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

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L153-L169` → after: `L17057-L17062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17057-L17062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17057-L17062) · [Before (L153-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L153-L169)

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

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L171-L202` → after: `L17064-L17070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17064-L17070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17064-L17070) · [Before (L171-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L171-L202)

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

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L204-L218` → after: `L17072-L17101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17072-L17101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17072-L17101) · [Before (L204-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L204-L218)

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

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L221-L229` → after: `L17104-L17124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17104-L17124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17104-L17124) · [Before (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L221-L229)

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

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L232` → after: `L17127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17127) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L232)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   10274: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L235` → after: `L17130-L17153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17130-L17153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17130-L17153) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L235)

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

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L237` → after: `L17155-L17168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17155-L17168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17155-L17168) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L237)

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

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L239` → after: `L17170-L17197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17170-L17197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17170-L17197) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L239)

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

#### 28. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L241-L243` → after: `L17199-L17200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17199-L17200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17199-L17200) · [Before (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L241-L243)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 29. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L262` → after: `L17219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17219) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L262)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 30. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L271` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17228) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L271)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 31. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L279` → after: `L17236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17236) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L279)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 32. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L282` → after: `L17239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17239) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L282)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 33. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L307-L310` → after: `L17264-L17267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17264-L17267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17264-L17267) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L307-L310)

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

#### 34. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L343` → after: `L17300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/163.js#L17300) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/163.js#L343)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 166, 205, 206, 209];
+ export const ids = [164, 167, 206];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L6-L8)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L10)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L16-L192` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L16) · [Before (L16-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L16-L192)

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

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L195` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L19) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L195)

```diff
-       c: () => GZ
+       installListedShaderPack: () => Wh
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L197-L202` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L21-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L21-L96) · [Before (L197-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L197-L202)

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

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L205` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L99) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L205)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L207` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L101) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L207)

```diff
-       e: () => pZ,
+       d: () => Oh,
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L104) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L210)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L109) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L215)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L115) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L221)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L124) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L230)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   10905: (hh, bh, Bh) => {
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L232-L233` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L126) · [Before (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L232-L233)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       d: () => nh,
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L235-L237` → after: `L128-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L128-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L128-L240) · [Before (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L235-L237)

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

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L239-L241` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L242-L243) · [Before (L239-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L239-L241)

```diff
-       v: () => NZ,
-       y: () => gZ,
-       z: () => CZ
+       t: () => nh,
+       x: () => Wh
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L262) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L260)

```diff
-         if ("string" !== typeof aZ) return `${QZ} isn't text.`;
+         if ("string" !== typeof xh) return `${Bh} isn't text.`;
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L271) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L269)

```diff
-           if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
+           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L279) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L277)

```diff
-             if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
+             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L282) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L280)

```diff
-           return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
+           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L305-L308` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L307-L310) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L305-L308)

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

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/164.js#L343) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/164.js#L341)

```diff
-           return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
+           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 166, 205];
+ export const ids = [165, 167, 206, 207, 210];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   8598: (ZZ, fZ, QZ) => {
+   8612: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       e: () => aZ.h,
-       h: () => sZ,
-       k: () => aZ.q
+       e: () => xh.g,
+       i: () => Vh,
+       k: () => xh.n
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L10)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L16)

```diff
-   42725: (ZZ, fZ, QZ) => {
+   10913: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L18-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L18-L34) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L18-L21)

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

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L36-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L36-L53) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L23-L38)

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

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L55-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L55-L133) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L40-L42)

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

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L135-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L135-L180) · [Before (L44-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L44-L142)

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

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L183-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L183-L189) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L145)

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

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L192) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L148)

```diff
-   10897: (ZZ, fZ, QZ) => {
+   10922: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L194-L195) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L150-L151)

```diff
-       b: () => sZ,
-       c: () => GZ
+       d: () => Vh,
+       e: () => kh
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L158` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L202) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L158)

```diff
-       return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
+       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L205) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L161)

```diff
-   10859: (ZZ, fZ, QZ) => {
+   10894: (hh, bh, Bh) => {
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L207) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L163)

```diff
-       e: () => pZ,
+       d: () => Oh,
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L210) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L166)

```diff
-     var aZ = QZ(8604);
+     var xh = Bh(8616);
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L215) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L171)

```diff
-       return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
```

#### 18. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L221) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L177)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

#### 19. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L230) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L186)

```diff
-   8604: (ZZ, fZ, QZ) => {
+   8616: (hh, bh, Bh) => {
```

#### 20. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L188-L189` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/165.js#L232-L234) · [Before (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/165.js#L188-L189)

```diff
-       c: () => yZ,
-       e: () => pZ,
+       b: () => vh,
+       d: () => Oh,
+       g: () => xh,
```
