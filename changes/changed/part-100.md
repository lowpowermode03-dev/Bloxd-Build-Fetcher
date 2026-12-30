# Changed — Bundle Modifications Report (Part 100 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `100 / 182` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md) · [Part 101 →](part-101.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20122-L20125` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L568) · [Before (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20122-L20125)

```diff
-       var bh = hh.copy;
-       return hh.padding = hh.paddingOuter, delete hh.paddingInner, delete hh.paddingOuter, hh.copy = function() {
-         return Oh(bh())
-       }, hh
+       return "audio/*" === mm || "video/*" === mm || "image/*" === mm || "text/*" === mm || /\w+\/[-+.\w]+/g.test(mm)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20128-L20129` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L571-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L571-L572) · [Before (L20128-L20129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20128-L20129)

```diff
-     function vh() {
-       return Oh(kh.apply(null, arguments).paddingInner(1))
+     function Rm(mm) {
+       return /^.*\.[\w]+$/.test(mm)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20131-L20143` → after: `L574-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L574-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L574-L586) · [Before (L20131-L20143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20131-L20143)

```diff
-   },
-   9749: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(hh);
-           break;
-         default:
-           this.range(bh).domain(hh)
-       }
-       return this
+     var Hm = ["children"],
+       mx = ["open"],
+       xx = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       Qx = ["refKey", "onChange", "onClick"];
+ 
+     function ax(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return nx(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && null != mm[Symbol.iterator] || null != mm["@@iterator"]) return Array.from(mm)
+       }(mm) || Ox(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20147-L20192` → after: `L590-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L590-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L590-L612) · [Before (L20147-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20147-L20192)

```diff
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof hh ? this.interpolator(hh) : this.range(hh);
-           break;
-         default:
-           this.domain(hh), "function" === typeof bh ? this.interpolator(bh) : this.range(bh)
-       }
-       return this
-     }
-     Bh.d(bh, {
-       e: () => Vh,
-       g: () => xh
-     })
-   },
- ... (30 more removed lines; see GitHub link above)
+       return function(mm) {
+         if (Array.isArray(mm)) return mm
+       }(mm) || function(mm, xm) {
+         var Qm = null == mm ? null : "undefined" !== typeof Symbol && mm[Symbol.iterator] || mm["@@iterator"];
+         if (null == Qm) return;
+         var am, Xm, Om = [],
+           nm = !0,
+           gm = !1;
+         try {
+           for (Qm = Qm.call(mm); !(nm = (am = Qm.next()).done) && (Om.push(am.value), !xm || Om.length !== xm); nm = !0);
+         } catch (Ym) {
+           gm = !0, Xm = Ym
+         } finally {
+           try {
+             nm || null == Qm.return || Qm.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20197-L20202` → after: `L616-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L616-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L616-L620) · [Before (L20197-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20197-L20202)

```diff
-       let {
-         _intern: Bh,
-         _key: xh
-       } = hh;
-       const Vh = xh(bh);
-       return Bh.has(Vh) ? Bh.get(Vh) : bh
+       if (mm) {
+         if ("string" === typeof mm) return nx(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? nx(mm, xm) : void 0
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20206-L20211` → after: `L624-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L624-L626) · [Before (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20206-L20211)

```diff
-       let {
-         _intern: Bh,
-         _key: xh
-       } = hh;
-       const Vh = xh(bh);
-       return Bh.has(Vh) ? Bh.get(Vh) : (Bh.set(Vh, bh), bh)
+       (null == xm || xm > mm.length) && (xm = mm.length);
+       for (var Qm = 0, am = new Array(xm); Qm < xm; Qm++) am[Qm] = mm[Qm];
+       return am
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20215-L20220` → after: `L630-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L630-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L630-L637) · [Before (L20215-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20215-L20220)

```diff
-       let {
-         _intern: Bh,
-         _key: xh
-       } = hh;
-       const Vh = xh(bh);
-       return Bh.has(Vh) && (bh = Bh.get(Vh), Bh.delete(Vh)), bh
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20224-L20241` → after: `L641-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L641-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L641-L647) · [Before (L20224-L20241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20224-L20241)

```diff
-       return null !== hh && "object" === typeof hh ? hh.valueOf() : hh
-     }
-     var Zh = Bh(9749);
-     const Rh = Symbol("implicit");
- 
-     function nh() {
-       var hh = new xh,
-         bh = [],
-         Bh = [],
-         Vh = Rh;
- 
-       function kh(xh) {
-         let kh = hh.get(xh);
-         if (void 0 === kh) {
-           if (Vh !== Rh) return Vh;
-           hh.set(xh, kh = bh.push(xh) - 1)
- ... (2 more removed lines; see GitHub link above)
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? gx(Object(Qm), !0).forEach((function(xm) {
+           vx(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gx(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20243-L20254` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L649) · [Before (L20243-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20243-L20254)

```diff
-       return kh.domain = function(Bh) {
-         if (!arguments.length) return bh.slice();
-         bh = [], hh = new xh;
-         for (const xh of Bh) hh.has(xh) || hh.set(xh, bh.push(xh) - 1);
-         return kh
-       }, kh.range = function(hh) {
-         return arguments.length ? (Bh = Array.from(hh), kh) : Bh.slice()
-       }, kh.unknown = function(hh) {
-         return arguments.length ? (Vh = hh, kh) : Vh
-       }, kh.copy = function() {
-         return nh(bh, Bh).unknown(Vh)
-       }, Zh.g.apply(kh, arguments), kh
+       return mm
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20263-L20264` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L652-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L652-L658) · [Before (L20263-L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20263-L20264)

```diff
-     function xh(hh) {
-       return "object" === typeof hh && "length" in hh ? hh : Array.from(hh)
+     function vx(mm, xm, Qm) {
+       return xm in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : mm[xm] = Qm, mm
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20266-L20269` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L660-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L660-L667) · [Before (L20266-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20266-L20269)

```diff
-   },
-   9698: (hh, bh, Bh) => {
-     function xh(hh) {
-       return function() {
+ 
+     function cx(mm, xm) {
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm, am, Xm = {},
+           Om = Object.keys(mm);
+         for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || (Xm[Qm] = mm[Qm]);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20273-L20284` → after: `L676-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L676-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L676-L751) · [Before (L20273-L20284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20273-L20284)

```diff
-     Bh.d(bh, {
-       c: () => xh
-     })
-   },
-   9703: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Rh
-     });
-     const xh = Math.PI,
-       Vh = 2 * xh,
-       kh = 1e-6,
-       Oh = Vh - kh;
+     var Kx = (0, am.forwardRef)((function(mm, xm) {
+       var Qm = mm.children,
+         Xm = Fx(cx(mm, Hm)),
+         Om = Xm.open,
+         nm = cx(Xm, mx);
+       return (0, am.useImperativeHandle)(xm, (function() {
+         return {
+           open: Om
+         }
+       }), [Om]), am.createElement(am.Fragment, null, Qm(Yx(Yx({}, nm), {}, {
+         open: Om
+       })))
+     }));
+     Kx.displayName = "Dropzone";
+     var yx = {
+       disabled: !1,
+ ... (60 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L753-L792) · [Before (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20286-L20296)

```diff
-     function vh(hh) {
-       this._ += hh[0];
-       for (let bh = 1, Bh = hh.length; bh < Bh; ++bh) this._ += arguments[bh] + hh[bh]
-     }
-     class Zh {
-       constructor(hh) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == hh ? vh : function(hh) {
-           let bh = Math.floor(hh);
-           if (!(bh >= 0)) throw new Error(`invalid digits: ${hh}`);
-           if (bh > 15) return vh;
-           const Bh = 10 ** bh;
+     function Fx() {
+       var mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         xm = Yx(Yx({}, yx), mm),
+         Qm = xm.accept,
+         Xm = xm.disabled,
+         Om = xm.getFilesFromEvent,
+         nm = xm.maxSize,
+         gm = xm.minSize,
+         Ym = xm.multiple,
+         cm = xm.maxFiles,
+         Km = xm.onDragEnter,
+         ym = xm.onDragLeave,
+         em = xm.onDragOver,
+         Fm = xm.onDrop,
+         bm = xm.onDropAccepted,
+         Vm = xm.onDropRejected,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L794-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L794-L835) · [Before (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20298-L20299)

```diff
-             this._ += hh[0];
-             for (let bh = 1, xh = hh.length; bh < xh; ++bh) this._ += Math.round(arguments[bh] * Bh) / Bh + hh[bh]
+             return Wm(mm) ? [{
+               description: "Files",
+               accept: Object.entries(mm).filter((function(mm) {
+                 var xm = Gm(mm, 2),
+                   Qm = xm[0],
+                   am = xm[1],
+                   Xm = !0;
+                 return Cm(Qm) || (console.warn('Skipped "'.concat(Qm, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), Xm = !1), Array.isArray(am) && am.every … [truncated]
+               })).reduce((function(mm, xm) {
+                 var Qm = Gm(xm, 2),
+                   am = Qm[0],
+                   Xm = Qm[1];
+                 return dm(dm({}, mm), {}, sm({}, am, Xm))
+               }), {})
+             }] : mm
+           }(Qm)
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L837-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20301-L20372)

```diff
-         }(hh)
-       }
-       moveTo(hh, bh) {
-         this._append`M${this._x0=this._x1=+hh},${this._y0=this._y1=+bh}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(hh, bh) {
-         this._append`L${this._x1=+hh},${this._y1=+bh}`
-       }
-       quadraticCurveTo(hh, bh, Bh, xh) {
-         this._append`Q${+hh},${+bh},${this._x1=+Bh},${this._y1=+xh}`
-       }
-       bezierCurveTo(hh, bh, Bh, xh, Vh, kh) {
-         this._append`C${+hh},${+bh},${+Bh},${+xh},${this._x1=+Vh},${this._y1=+kh}`
- ... (56 more removed lines; see GitHub link above)
+       }), [Im, mx, Nm, Ox]);
+       var gx = (0, am.useRef)([]),
+         Kx = function(mm) {
+           wm.current && wm.current.contains(mm.target) || (mm.preventDefault(), gx.current = [])
+         };
+       (0, am.useEffect)((function() {
+         return Jm && (document.addEventListener("dragover", zm, !1), document.addEventListener("drop", Kx, !1)),
+           function() {
+             Jm && (document.removeEventListener("dragover", zm), document.removeEventListener("drop", Kx))
+           }
+       }), [wm, Jm]), (0, am.useEffect)((function() {
+         return !Xm && tm && wm.current && wm.current.focus(),
+           function() {}
+       }), [wm, tm, Xm]);
+       var Fx = (0, am.useCallback)((function(mm) {
+           Sm ? Sm(mm) : console.error(mm)
+ ... (224 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/156.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/156.js#L20384-L20388)

```diff
-       if (!hh) {
-         if (xh) throw new Error(Vh);
-         var Bh = "function" === typeof bh ? bh() : bh,
-           kh = Bh ? "".concat(Vh, ": ").concat(Bh) : Vh;
-         throw new Error(kh)
+       switch (xm.type) {
+         case "focus":
+           return Yx(Yx({}, mm), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return Yx(Yx({}, mm), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return Yx(Yx({}, ex), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return Yx(Yx({}, mm), {}, {
+             isFileDialogActive: !1
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 714];
+ export const ids = [157];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L5-L15878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L5-L15878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L5-L15878) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   10852: (hh, bh, Bh) => {
+   9938: function(mm, xm, Qm) {
+     var am;
+     ! function() {
+       var Xm, Om = 1e9,
+         nm = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         gm = !0,
+         Ym = "[DecimalError] ",
+         cm = Ym + "Invalid argument: ",
+         Km = Ym + "Exponent out of range: ",
+         ym = Math.floor,
+ ... (15858 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L6` → after: `L15880-L18198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R15880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L15880-L18198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L15880-L18198) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L6)

```diff
-       default: () => Th
+       scaleBand: () => Xm.c,
+       scaleDiverging: () => vO,
+       scaleDivergingLog: () => cO,
+       scaleDivergingPow: () => yO,
+       scaleDivergingSqrt: () => eO,
+       scaleDivergingSymlog: () => KO,
+       scaleIdentity: () => Lx,
+       scaleImplicit: () => cQ.g,
+       scaleLinear: () => zx,
+       scaleLog: () => OQ,
+       scaleOrdinal: () => cQ.c,
+       scalePoint: () => Xm.f,
+       scalePow: () => bQ,
+       scaleQuantile: () => TQ,
+       scaleQuantize: () => rQ,
+       scaleRadial: () => uQ,
+ ... (2303 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L8` → after: `L18200-L18232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18200-L18232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18200-L18232) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L8)

```diff
-     var xh = Bh(1326),
+     var bO = Qm(9954),
+       VO = Qm(9822);
+ 
+     function DO(mm) {
+       for (var xm = mm.length, Qm = new Array(xm); --xm >= 0;) Qm[xm] = xm;
+       return Qm
+     }
+ 
+     function uO(mm, xm) {
+       return mm[xm]
+     }
+ 
+     function PO(mm) {
+       const xm = [];
+       return xm.key = mm, xm
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L10-L17` → after: `L18234-L18239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18234-L18239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18234-L18239) · [Before (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L10-L17)

```diff
-       kh = Bh(7724),
-       Oh = Bh(1974),
-       vh = Bh(1924),
-       Zh = Bh(1467),
-       Rh = Bh(10860),
-       nh = Bh(7786),
-       oh = Bh(10815),
-       Wh = Bh(1364);
+       EO = Qm(9932),
+       BO = Qm.n(EO),
+       pO = Qm(9252),
+       lO = Qm.n(pO),
+       MO = Qm(9938),
+       iO = Qm.n(MO);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L42` → after: `L18241-L18378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18241-L18378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18241-L18378) · [Before (L19-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L19-L42)

```diff
-     function Th() {
-       const {
-         t: hh
-       } = (0, Zh.D)(), bh = (0, Oh.useNavigatePreserveSearch)(), {
-         label: Bh,
-         goBack: xh
-       } = (0, nh.n)();
-       return (0, Wh.jsxs)("div", {
-         className: Vh()("ShaderPackPublishPage AnimFadeIn", (0, kh.o)()),
-         children: [(0, Wh.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, Wh.jsx)(vh.b, {
-             onClick: xh,
-             children: Bh
-           })
-         }), (0, Wh.jsx)("h1", {
- ... (8 more removed lines; see GitHub link above)
+     function WO(mm) {
+       return function(mm) {
+         if (Array.isArray(mm)) return jO(mm)
+       }(mm) || function(mm) {
+         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(mm)) return Array.from(mm)
+       }(mm) || function(mm, xm) {
+         if (!mm) return;
+         if ("string" === typeof mm) return jO(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         "Object" === Qm && mm.constructor && (Qm = mm.constructor.name);
+         if ("Map" === Qm || "Set" === Qm) return Array.from(mm);
+         if ("Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm)) return jO(mm, xm)
+       }(mm) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ ... (122 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L44` → after: `L18380-L18448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R18380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L18380-L18448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L18380-L18448) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L44)

```diff
-         })]
+         }
+         return Qm
+       }(mm, xm) || Yn(mm, xm) || function() {
+         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function Yn(mm, xm) {
+       if (mm) {
+         if ("string" === typeof mm) return vn(mm, xm);
+         var Qm = Object.prototype.toString.call(mm).slice(8, -1);
+         return "Object" === Qm && mm.constructor && (Qm = mm.constructor.name), "Map" === Qm || "Set" === Qm ? Array.from(mm) : "Arguments" === Qm || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Qm) ? vn(mm, xm) : void 0
+       }
+     }
+ 
+     function vn(mm, xm) {
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L48` → after: `L19351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19351) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L48)

```diff
-   10815: (hh, bh, Bh) => {
+   8902: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L51-L62` → after: `L19354-L19358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19354-L19358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19354-L19358) · [Before (L51-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L51-L62)

```diff
-       E: () => Hh,
-       H: () => Yh,
-       I: () => Lh,
-       K: () => Wh,
-       O: () => gh,
-       R: () => ah,
-       V: () => Nh,
-       Z: () => Rh,
-       _: () => vh,
-       bb: () => Jh,
-       c: () => Zh,
-       cb: () => Sh,
+       C: () => Vm,
+       F: () => bm,
+       J: () => Fm,
+       L: () => tm,
+       e: () => Tm,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L64-L71` → after: `L19360-L19480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19360-L19480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19360-L19480) · [Before (L64-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L64-L71)

```diff
-       gb: () => fh,
-       j: () => Ch,
-       kb: () => Qh,
-       n: () => Th,
-       p: () => ph,
-       s: () => nh,
-       v: () => dh,
-       w: () => Fh
+       k: () => Am,
+       m: () => Sm,
+       o: () => Jm,
+       q: () => Zm,
+       u: () => km,
+       y: () => Dm
+     });
+     var am = Qm(8907),
+       Xm = Qm.n(am),
+       Om = Qm(8920),
+       nm = Qm.n(Om),
+       gm = Qm(8928),
+       Ym = Qm.n(gm),
+       cm = Qm(8925),
+       Km = Qm.n(cm),
+       ym = Qm(9162),
+ ... (105 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L73-L81` → after: `L19482-L19483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19482-L19483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19482-L19483) · [Before (L73-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L73-L81)

```diff
-     var xh = Bh(10820),
-       Vh = Bh(395),
-       kh = Bh(7534),
-       Oh = Bh(7786);
-     const vh = `${Oh.g}/publish`,
-       Zh = "/docs/shaders";
- 
-     function Rh(hh) {
-       return `${Oh.g}/${encodeURIComponent(hh)}`
+     var am = function(mm, xm) {
+       for (var Qm = arguments.length, am = new Array(Qm > 2 ? Qm - 2 : 0), Xm = 2; Xm < Qm; Xm++) am[Xm - 2] = arguments[Xm]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L85` → after: `L19495-L19499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19495-L19499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19495-L19499) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L85)

```diff
-       return hh.playerHasRank("developer") || hh.playerHasRank("admin")
+       return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, am(mm)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L98` → after: `L19503-L19510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19503-L19510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19503-L19510) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L98)

```diff
-       return hh.withFeatures.includes(bh) ? "with" : hh.withoutFeatures.includes(bh) ? "without" : null
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L102` → after: `L19514-L19522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19514-L19522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19514-L19522) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L102)

```diff
-       return null === hh ? "with" : "with" === hh ? "without" : null
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? Xm(Object(Qm), !0).forEach((function(xm) {
+           nm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : Xm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
+       }
+       return mm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L105-L106` → after: `L19525-L19543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19525-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19525-L19543) · [Before (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L105-L106)

```diff
-     function th(hh) {
-       return "with" === hh ? "only" : null === hh ? "include" : void 0
+     function nm(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm, xm) {
+           if ("object" != am(mm) || !mm) return mm;
+           var Qm = mm[Symbol.toPrimitive];
+           if (void 0 !== Qm) {
+             var Xm = Qm.call(mm, xm || "default");
+             if ("object" != am(Xm)) return Xm;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === xm ? String : Number)(mm)
+         }(mm, "string");
+         return "symbol" == am(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L110-L114` → after: `L19665-L19677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19665-L19677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19665-L19677) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L110-L114)

```diff
-       const Bh = Th(hh, bh),
-         xh = hh => hh.filter((hh => hh !== bh));
-       return {
-         withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
-         withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
+       if (null == mm) return {};
+       var Qm, am, Xm = function(mm, xm) {
+         if (null == mm) return {};
+         var Qm = {};
+         for (var am in mm)
+           if (Object.prototype.hasOwnProperty.call(mm, am)) {
+             if (xm.indexOf(am) >= 0) continue;
+             Qm[am] = mm[am]
+           } return Qm
+       }(mm, xm);
+       if (Object.getOwnPropertySymbols) {
+         var Om = Object.getOwnPropertySymbols(mm);
+         for (am = 0; am < Om.length; am++) Qm = Om[am], xm.indexOf(Qm) >= 0 || Object.prototype.propertyIsEnumerable.call(mm, Qm) && (Xm[Qm] = mm[Qm])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L126-L138` → after: `L19683-L19687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19683-L19687) · [Before (L126-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L126-L138)

```diff
-       var bh, Bh, Vh;
-       const Oh = hh.get(Xh),
-         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
-         Zh = hh.get(lh);
-       return {
-         section: "favourites" === Oh || "mine" === Oh ? Oh : "explore",
-         sort: null !== (Bh = xh.t.find((bh => bh === hh.get(Kh)))) && void 0 !== Bh ? Bh : Ch,
-         withFeatures: oh.filter((hh => vh.includes(hh) && !vh.includes(`-${hh}`))),
-         withoutFeatures: oh.filter((hh => vh.includes(`-${hh}`))),
-         searchQuery: (null === (Vh = hh.get(wh)) || void 0 === Vh ? void 0 : Vh.slice(0, xh.F)) || null,
-         pageNumber: (0, kh.f)(hh.get(kh.d)),
-         banned: "only" === Zh ? "with" : "include" === Zh ? null : "without"
-       }
+       return Am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, Am(mm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L142-L144` → after: `L19719-L19725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19719-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19719-L19725) · [Before (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L142-L144)

```diff
-       var Bh;
-       const xh = Ih(bh);
-       (0, kh.j)(hh, Xh, "explore" === bh.section ? null : bh.section), (0, kh.j)(hh, Kh, bh.sort === Ch ? null : bh.sort), (0, kh.j)(hh, mh, xh === ih ? null : xh), (0, kh.j)(hh, wh, bh.searchQuery), (0, kh.j)(hh, lh, null !== (Bh = th(bh.banned)) && void 0 !== Bh ? Bh : null), ( … [truncated]
+       var Qm = [],
+         am = [];
+       return am = Array.isArray(xm) ? xm.map((function(mm) {
+         return km(mm)
+       })) : [km(xm)], Tm(mm).forEach((function(mm) {
+         var xm = Xm()(mm, "type.displayName") || Xm()(mm, "type.name"); - 1 !== am.indexOf(xm) && Qm.push(mm)
+       })), Qm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L147-L157` → after: `L19728-L19730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19728-L19730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19728-L19730) · [Before (L147-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L147-L157)

```diff
-     function Lh(hh) {
-       const bh = new URLSearchParams;
-       return Qh(bh, {
-         section: "explore",
-         sort: Ch,
-         withFeatures: "strict" === hh ? [hh] : [hh, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
-       }), `${Oh.g}?${bh.toString()}`
+     function dm(mm, xm) {
+       var Qm = rm(mm, xm);
+       return Qm && Qm[0]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L161` → after: `L19833-L19837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19833-L19837) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L161)

```diff
-       return Ih(hh) === ih
+       return nm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, nm(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L164-L165` → after: `L19840-L19848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19840-L19848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19840-L19848) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L164-L165)

```diff
-     function dh(hh) {
-       return null !== hh.searchQuery || "with" === hh.banned || Ih(hh) !== ih
+     function gm(mm, xm) {
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
+       }
+       return Qm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L169-L172` → after: `L19852-L19860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19852-L19860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19852-L19860) · [Before (L169-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L169-L172)

```diff
-       return oh.flatMap((bh => {
-         const Bh = Th(hh, bh);
-         return "with" === Bh ? [bh] : "without" === Bh ? [`-${bh}`] : []
-       })).join(",")
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? gm(Object(Qm), !0).forEach((function(xm) {
+           cm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
+       }
+       return mm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L187-L188` → after: `L19863-L19881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19863-L19881) · [Before (L187-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L187-L188)

```diff
-     function ah(hh) {
-       return Math.round(100 * Math.max(0, 1 - 1 / hh))
+     function cm(mm, xm, Qm) {
+       return (xm = function(mm) {
+         var xm = function(mm, xm) {
+           if ("object" != nm(mm) || !mm) return mm;
+           var Qm = mm[Symbol.toPrimitive];
+           if (void 0 !== Qm) {
+             var am = Qm.call(mm, xm || "default");
+             if ("object" != nm(am)) return am;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === xm ? String : Number)(mm)
+         }(mm, "string");
+         return "symbol" == nm(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L191-L226` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19934-L19935) · [Before (L191-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L191-L226)

```diff
-     function Nh(hh, bh, Bh, Vh) {
-       const kh = [];
-       hh.isBanned && kh.push({
-         tone: "warning",
-         text: Vh("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: Oh
-       } = hh;
-       if (null === hh.brokenError || Oh && !Oh.error || kh.push({
-           tone: "warning",
-           text: Vh("shaderPackListing:ownerBroken"),
-           detail: hh.brokenError
-         }), null !== Oh && void 0 !== Oh && Oh.error) kh.push({
-         tone: "warning",
- ... (20 more removed lines; see GitHub link above)
+     function gm(mm, xm, Qm) {
+       return !0 === xm ? Xm()(mm, Qm) : nm()(xm) ? Xm()(mm, xm) : mm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L230` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L19951-L19955) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L230)

```diff
-       return Math.max(1, Math.round(hh / 1024))
+       return nm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, nm(mm)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L233-L234` → after: `L20005-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20005-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20005-L20036) · [Before (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L233-L234)

```diff
-     function Fh(hh, bh, Bh) {
-       return hh instanceof Vh.d && hh.errorMessageForUser ? hh.errorMessageForUser : bh(Bh)
+     function um(mm) {
+       if ("object" === typeof mm && null !== mm) {
+         var xm = mm.$$typeof;
+         switch (xm) {
+           case am:
+             switch (mm = mm.type) {
+               case Om:
+               case gm:
+               case nm:
+               case em:
+               case Fm:
+                 return mm;
+               default:
+                 switch (mm = mm && mm.$$typeof) {
+                   case Km:
+                   case cm:
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L237` → after: `L20039-L20053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20039-L20053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20039-L20053) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L237)

```diff
-   10922: (hh, bh, Bh) => {
+   9183: (mm, xm, Qm) => {
+     mm.exports = Qm(9185)
+   },
+   8824: (mm, xm, Qm) => {
+     function am(mm) {
+       var xm, Qm, Xm = "";
+       if ("string" == typeof mm || "number" == typeof mm) Xm += mm;
+       else if ("object" == typeof mm)
+         if (Array.isArray(mm)) {
+           var Om = mm.length;
+           for (xm = 0; xm < Om; xm++) mm[xm] && (Qm = am(mm[xm])) && (Xm && (Xm += " "), Xm += Qm)
+         } else
+           for (Qm in mm) mm[Qm] && (Xm && (Xm += " "), Xm += Qm);
+       return Xm
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L242-L247` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20057-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20057-L20059) · [Before (L242-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L242-L247)

```diff
-     var xh = Bh(34);
-     const Vh = "shaderPack";
-     async function kh() {
-       var hh;
-       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+     const Xm = function() {
+       for (var mm, xm, Qm = 0, Xm = "", Om = arguments.length; Qm < Om; Qm++)(mm = arguments[Qm]) && (xm = am(mm)) && (Xm && (Xm += " "), Xm += xm);
+       return Xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L250` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20062) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L250)

```diff
-   10820: (hh, bh, Bh) => {
+   9872: (mm, xm, Qm) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L252-L270` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20064-L20065) · [Before (L252-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L252-L270)

```diff
-       C: () => Wh,
-       F: () => nh,
-       G: () => lh,
-       I: () => oh,
-       L: () => Rh,
-       d: () => th,
-       e: () => Xh,
-       f: () => fh,
-       g: () => Th,
-       j: () => wh,
-       l: () => Hh,
-       m: () => ih,
-       n: () => Zh,
-       o: () => Vh,
-       r: () => Ch,
-       t: () => kh,
- ... (3 more removed lines; see GitHub link above)
+       c: () => Om,
+       f: () => gm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L272-L290` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20067-L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20067-L20068) · [Before (L272-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L272-L290)

```diff
-     const xh = ["forest", "desert", "water", "night", "cave"];
-     const Vh = {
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
-       kh = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var am = Qm(9877),
+       Xm = Qm(9879);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L292-L293` → after: `L20070-L20118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20070-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20070-L20118) · [Before (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L292-L293)

```diff
-     function Rh(hh, bh) {
-       return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
+     function Om() {
+       var mm, xm, Qm = (0, Xm.c)().unknown(void 0),
+         nm = Qm.domain,
+         gm = Qm.range,
+         Ym = 0,
+         cm = 1,
+         Km = !1,
+         ym = 0,
+         em = 0,
+         Fm = .5;
+ 
+       function bm() {
+         var Qm = nm().length,
+           am = cm < Ym,
+           Xm = am ? cm : Ym,
+           Om = am ? Ym : cm;
+ ... (33 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L300-L302` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20122-L20125) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L300-L302)

```diff
-       const bh = hh,
-         Bh = null === bh || void 0 === bh ? void 0 : bh.files;
-       return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof … [truncated]
+       var xm = mm.copy;
+       return mm.padding = mm.paddingOuter, delete mm.paddingInner, delete mm.paddingOuter, mm.copy = function() {
+         return nm(xm())
+       }, mm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L306-L311` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20134-L20141) · [Before (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L306-L311)

```diff
-       return {
-         apiVersion: bh.apiVersion,
-         name: hh.name,
-         author: hh.ownerName,
-         description: hh.description || null,
-         keepCircleShadows: !0 === bh.keepCircleShadows
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(mm);
+           break;
+         default:
+           this.range(xm).domain(mm)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L317-L318` → after: `L20146-L20192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20146-L20192) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L317-L318)

```diff
-     function Xh(hh) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+     function Xm(mm, xm) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof mm ? this.interpolator(mm) : this.range(mm);
+           break;
+         default:
+           this.domain(mm), "function" === typeof xm ? this.interpolator(xm) : this.range(xm)
+       }
+       return this
+     }
+     Qm.d(xm, {
+       c: () => Xm,
+       d: () => am
+     })
+ ... (31 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L320-L321` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20194) · [Before (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L320-L321)

```diff
-     const Kh = "Screenshot generation failed.",
-       mh = "Its screenshots couldn't be generated:";
+     Set;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L323-L325` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20196-L20202) · [Before (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L323-L325)

```diff
-     function wh(hh) {
-       var bh;
-       return hh === Kh || null !== (bh = null === hh || void 0 === hh ? void 0 : hh.startsWith(mh)) && void 0 !== bh && bh
+     function Xm(mm, xm) {
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) ? Qm.get(Xm) : xm
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L329` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20206-L20211) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L329)

```diff
-       return `shaderPacks/${hh}/${bh}.json`
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) ? Qm.get(Xm) : (Qm.set(Xm, xm), xm)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L332-L333` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20214-L20220) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L332-L333)

```diff
-     function Ch(hh, bh, Bh, xh) {
-       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+     function nm(mm, xm) {
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) && (xm = Qm.get(Xm), Qm.delete(Xm)), xm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L336-L337` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20223-L20224) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L336-L337)

```diff
-     function ih(hh, bh, Bh, xh) {
-       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
+     function gm(mm) {
+       return null !== mm && "object" === typeof mm ? mm.valueOf() : mm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L339-L341` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20226-L20227) · [Before (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L339-L341)

```diff
-   },
-   8573: (hh, bh, Bh) => {
-     var xh = Bh(8578);
+     var Ym = Qm(9877);
+     const cm = Symbol("implicit");
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L343` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20229-L20233) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L343)

```diff
-     function Vh() {}
+     function Km() {
+       var mm = new am,
+         xm = [],
+         Qm = [],
+         Xm = cm;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L345-L350` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20235-L20239) · [Before (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L345-L350)

```diff
-     function kh() {}
-     kh.resetWarningCache = Vh, hh.exports = function() {
-       function hh(hh, bh, Bh, Vh, kh, Oh) {
-         if (Oh !== xh) {
-           var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw vh.name = "Invariant Violation", vh
+       function Om(am) {
+         let Om = mm.get(am);
+         if (void 0 === Om) {
+           if (Xm !== cm) return Xm;
+           mm.set(am, Om = xm.push(am) - 1)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L354` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20263-L20269) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L354)

```diff
-       function bh() {
+     function am(mm) {
+       return "object" === typeof mm && "length" in mm ? mm : Array.from(mm)
+     }
+   },
+   9822: (mm, xm, Qm) => {
+     function am(mm) {
+       return function() {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L384-L385` → after: `L20277-L20374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20277-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20277-L20374) · [Before (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L384-L385)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
+   9830: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => cm
+     });
+     const am = Math.PI,
+       Xm = 2 * am,
+       Om = 1e-6,
+       nm = Xm - Om;
+ 
+     function gm(mm) {
+       this._ += mm[0];
+       for (let xm = 1, Qm = mm.length; xm < Qm; ++xm) this._ += arguments[xm] + mm[xm]
+     }
+     class Ym {
+       constructor(mm) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == mm ? gm : function(mm) {
+ ... (82 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L387-L388` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R20376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L20376-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/157.js#L20376-L20390) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/157.js#L387-L388)

```diff
-   8578: hh => {
-     hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   9674: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om
+     });
+     var am = !0,
+       Xm = "Invariant failed";
+ 
+     function Om(mm, xm) {
+       if (!mm) {
+         if (am) throw new Error(Xm);
+         var Qm = "function" === typeof xm ? xm() : xm,
+           Om = Qm ? "".concat(Xm, ": ").concat(Qm) : Xm;
+         throw new Error(Om)
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158];
+ export const ids = [158, 716];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L469` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L5) · [Before (L4-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L4-L469)

```diff
-   10957: (hh, bh, Bh) => {
-     function xh(hh) {
-       return xh = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(hh) {
-         return typeof hh
-       } : function(hh) {
-         return hh && "function" == typeof Symbol && hh.constructor === Symbol && hh !== Symbol.prototype ? "symbol" : typeof hh
-       }, xh(hh)
-     }
-     Object.defineProperty(bh, "__esModule", {
-       value: !0
-     }), bh.default = void 0;
-     var Vh = oh(Bh(1326)),
-       kh = function(hh, bh) {
-         if (!bh && hh && hh.__esModule) return hh;
-         if (null === hh || "object" !== xh(hh) && "function" !== typeof hh) return {
-           default: hh
- ... (450 more removed lines; see GitHub link above)
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L512-L515` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L48-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L48-L51) · [Before (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L512-L515)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
-   },
-   8578: hh => {
+   8714: (mm, xm, Qm) => {
+     mm.exports = Qm(8720)()
+   },
+   8728: mm => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L518` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L54) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L518)

```diff
-   10963: (hh, bh, Bh) => {
+   11028: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L522-L529` → after: `L58-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L58-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L58-L335) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L522-L529)

```diff
-     var xh = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function hh(hh, bh) {
-           var Bh = -1;
-           return hh.some((function(hh, xh) {
-             return hh[0] === bh && (Bh = xh, !0)
-           })), Bh
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7907),
+       nm = Qm(2007),
+       gm = Qm(1934),
+       Ym = Qm(1469),
+       cm = Qm(11032),
+       Km = Qm(7966),
+       ym = Qm(11007),
+       em = Qm(1375);
+ 
+     function Fm() {
+       const {
+         t: mm
+       } = (0, Ym.A)(), xm = (0, nm.useNavigatePreserveSearch)(), {
+         label: Qm,
+ ... (262 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L646-L698` → after: `L338-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L338-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L338-L380) · [Before (L646-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L646-L698)

```diff
-       oh = function(hh) {
-         return hh && hh.ownerDocument && hh.ownerDocument.defaultView || kh
-       },
-       Wh = Kh(0, 0, 0, 0);
- 
-     function Th(hh) {
-       return parseFloat(hh) || 0
-     }
- 
-     function Hh(hh) {
-       for (var bh = [], Bh = 1; Bh < arguments.length; Bh++) bh[Bh - 1] = arguments[Bh];
-       return bh.reduce((function(bh, Bh) {
-         return bh + Th(hh["border-" + Bh + "-width"])
-       }), 0)
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+       Om = ["popular", "updated", "newest"],
+       nm = 3,
+       gm = 32,
+       Ym = 300;
+ 
+     function cm(mm, xm) {
+       return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Km = 64,
+       ym = 512,
+       em = 18e5;
+ 
+     function Fm(mm) {
+       const xm = mm,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.files;
+       return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof … [truncated]
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L702-L799` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L384-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/158.js#L384-L389) · [Before (L702-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/158.js#L702-L799)

```diff
-       return {
-         x: hh,
-         y: bh,
-         width: Bh,
-         height: xh
-       }
-     }
-     var mh = function() {
-         function hh(hh) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Kh(0, 0, 0, 0), this.target = hh
-         }
-         return hh.prototype.isActive = function() {
-           var hh = Xh(this.target);
-           return this.contentRect_ = hh, hh.width !== this.broadcastWidth || hh.height !== this.broadcastHeight
-         }, hh.prototype.broadcastRect = function() {
-           var hh = this.contentRect_;
- ... (82 more removed lines; see GitHub link above)
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+     }
+ 
+     function km(mm, xm, Qm, am) {
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L11) · [Before (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L5-L16)

```diff
-   42101: (hh, bh) => {
-     var Bh = "anchor",
-       xh = [9875],
-       Vh = "f13d",
-       kh = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     bh.c = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.e = bh.c
-   },
-   11265: (hh, bh) => {
+   11143: (mm, xm, Qm) => {
+     function am(mm) {
+       return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, am(mm)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L448-L449) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L20-L28)

```diff
-     var Bh = "bolt",
-       xh = [9889, "zap"],
-       Vh = "f0e7",
-       kh = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     bh.definition = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [448, 512, xh, Vh, kh]
-     }, bh.faBolt = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+     var Zm = Am;
+     xm.default = Zm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L451-L457) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L30-L39)

```diff
-   11342: (hh, bh) => {
-     var Bh = "circle",
-       xh = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Vh = "f111",
-       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     bh.b = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.f = bh.b
+   11136: (mm, xm, Qm) => {
+     var am;
+     xm.b = void 0;
+     var Xm = ((am = Qm(11143)) && am.__esModule ? am : {
+       default: am
+     }).default;
+     xm.b = Xm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L459) · [Before (L41-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L41-L118)

```diff
-   42104: (hh, bh) => {
-     var Bh = "cloud",
-       xh = [9729],
-       Vh = "f0c2",
-       kh = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     bh.d = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [576, 512, xh, Vh, kh]
-     }, bh.f = bh.d
-   },
-   42113: (hh, bh) => {
-     var Bh = "club",
-       xh = [9827],
-       Vh = "f327",
-       kh = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   11158: (mm, xm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L462-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L462-L466) · [Before (L121-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L121-L129)

```diff
-     });
-     var Bh = "plus",
-       xh = [10133, 61543, "add"],
-       Vh = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     bh.definition = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [448, 512, xh, "2b", Vh]
-     }, bh.faPlus = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = "2b", bh.svgPathData = Vh, bh.aliases = xh
+     }), xm.capitalize = function(mm) {
+       return mm.charAt(0).toUpperCase() + mm.substr(1)
+     }, xm.clamp = function(mm, xm, Qm) {
+       return Math.min(Math.max(mm, xm), Qm)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L468-L469) · [Before (L131-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L131-L294)

```diff
-   12391: (hh, bh) => {
-     var Bh = "snowflake",
-       xh = [10052, 10054],
-       Vh = "f2dc",
-       kh = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     bh.e = {
-       prefix: "fas",
-       iconName: Bh,
-       icon: [512, 512, xh, Vh, kh]
-     }, bh.g = bh.e
-   },
-   42134: (hh, bh) => {
-     var Bh = "spade",
-       xh = [9824],
-       Vh = "f2f4",
-       kh = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L512-L513) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L337-L338)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
+   8714: (mm, xm, Qm) => {
+     mm.exports = Qm(8720)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L515) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L340)

```diff
-   8578: hh => {
+   8728: mm => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L518-L520) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L343-L345)

```diff
-   42892: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Oh
+   11152: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => om
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L522-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L522-L691) · [Before (L347-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L347-L353)

```diff
-     var xh = Bh(52);
-     const Vh = xh.useLayoutEffect;
-     const kh = function(hh) {
-       var bh = (0, xh.useRef)(hh);
-       return Vh((function() {
-         bh.current = hh
-       })), bh
+     var am = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function mm(mm, xm) {
+           var Qm = -1;
+           return mm.some((function(mm, am) {
+             return mm[0] === xm && (Qm = am, !0)
+           })), Qm
+         }
+         return function() {
+           function xm() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(xm.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (154 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L693-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L693-L721) · [Before (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L355-L357)

```diff
-     var Oh = function(hh) {
-       var bh = kh(hh);
-       (0, xh.useEffect)((function() {
+ 
+     function um(mm) {
+       return Xm ? Dm(mm) ? function(mm) {
+         var xm = mm.getBBox();
+         return Pm(0, 0, xm.width, xm.height)
+       }(mm) : Vm(mm) : em
+     }
+ 
+     function Pm(mm, xm, Qm, am) {
+       return {
+         x: mm,
+         y: xm,
+         width: Qm,
+         height: am
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L723-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L723-L791) · [Before (L359-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L359-L476)

```diff
-           var Bh;
-           if (null != bh.current && (Bh = bh.current(hh)), hh.defaultPrevented && (hh.returnValue = ""), "string" === typeof Bh) return hh.returnValue = Bh, Bh
-         };
-         return window.addEventListener("beforeunload", hh),
-           function() {
-             window.removeEventListener("beforeunload", hh)
-           }
-       }), [])
-     }
-   },
-   42813: hh => {
-     var bh, Bh = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       xh = /OS X/.test(Bh),
-       Vh = /Opera/.test(Bh),
-       kh = !/like Gecko/.test(Bh) && !Vh,
-       Oh = hh.exports = {
- ... (102 more removed lines; see GitHub link above)
+           var xm = mm.x,
+             Qm = mm.y,
+             am = mm.width,
+             Xm = mm.height,
+             Om = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             nm = Object.create(Om.prototype);
+           return Km(nm, {
+             x: xm,
+             y: Qm,
+             width: am,
+             height: Xm,
+             top: Qm,
+             right: xm + am,
+             bottom: Xm + Qm,
+             left: xm
+           }), nm
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L793-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/159.js#L793-L799) · [Before (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/159.js#L478-L482)

```diff
-     for (bh = 58; bh < 65; ++bh) Oh[bh] = String.fromCharCode(bh);
-     for (bh = 48; bh < 58; ++bh) Oh[bh] = bh - 48 + "";
-     for (bh = 65; bh < 91; ++bh) Oh[bh] = String.fromCharCode(bh);
-     for (bh = 96; bh < 106; ++bh) Oh[bh] = "<num-" + (bh - 96) + ">";
-     for (bh = 112; bh < 136; ++bh) Oh[bh] = "F" + (bh - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(mm) {
+       km.prototype[mm] = function() {
+         var xm;
+         return (xm = Zm.get(this))[mm].apply(xm, arguments)
+       }
+     }));
+     const om = "undefined" !== typeof Om.ResizeObserver ? Om.ResizeObserver : km
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 161];
+ export const ids = [160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8588: (hh, bh, Bh) => {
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
+   },
+   11424: (mm, xm) => {
+     Object.defineProperty(xm, "__esModule", {
+       value: !0
+     });
+     var Qm = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L7)

```diff
-       b: () => Oh,
-       e: () => kh
+       d: () => nm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L17)

```diff
-     var xh = Bh(1473),
-       Vh = Bh(1965);
-     async function kh(hh, bh) {
-       try {
-         return await Vh.c.getGame(hh, bh, !0)
-       } catch (Bh) {
-         if ((0, Vh.f)(Bh)) throw Bh;
-         return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
-       }
+     var am = Qm(54);
+     const Xm = am.useLayoutEffect;
+     const Om = function(mm) {
+       var xm = (0, am.useRef)(mm);
+       return Xm((function() {
+         xm.current = mm
+       })), xm
+     };
+     var nm = function(mm) {
+       var xm = Om(mm);
+       (0, am.useEffect)((function() {
+         var mm = function(mm) {
+           var Qm;
+           if (null != xm.current && (Qm = xm.current(mm)), mm.defaultPrevented && (mm.returnValue = ""), "string" === typeof Qm) return mm.returnValue = Qm, Qm
+         };
+         return window.addEventListener("beforeunload", mm),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L368-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L368-L476) · [Before (L19-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/160.js#L19-L238)

```diff
-     async function Oh(hh) {
-       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === bh.status || 403 === bh.status) return null;
-       if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
-       return await bh.json()
-     }
-   },
-   13743: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh,
-       g: () => Zh,
-       j: () => Rh,
- ... (204 more removed lines; see GitHub link above)
+   },
+   42736: mm => {
+     var xm, Qm = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       am = /OS X/.test(Qm),
+       Xm = /Opera/.test(Qm),
+       Om = !/like Gecko/.test(Qm) && !Xm,
+       nm = mm.exports = {
+         0: am ? "<menu>" : "<UNK>",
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/160.js#L478-L482) · [Before (L240-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/160.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, Wh.e)(nh, fh, Bh, !1),
-           postCookies: mh
-         },
-         matchedAt: Hh,
-         freshMs: Wh.b
-       }
-     }
+     for (xm = 58; xm < 65; ++xm) nm[xm] = String.fromCharCode(xm);
+     for (xm = 48; xm < 58; ++xm) nm[xm] = xm - 48 + "";
+     for (xm = 65; xm < 91; ++xm) nm[xm] = String.fromCharCode(xm);
+     for (xm = 96; xm < 106; ++xm) nm[xm] = "<num-" + (xm - 96) + ">";
+     for (xm = 112; xm < 136; ++xm) nm[xm] = "F" + (xm - 111)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8588: (hh, bh, Bh) => {
+   8734: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L10) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L6-L10)

```diff
-       b: () => Oh,
-       e: () => kh
-     });
-     var xh = Bh(1473),
-       Vh = Bh(1965);
+       e: () => nm,
+       h: () => Om
+     });
+     var am = Qm(1485),
+       Xm = Qm(1994);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L13)

```diff
-         return await Vh.c.getGame(hh, bh, !0)
+         return await Xm.b.getGame(mm, xm, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L15-L16)

```diff
-         if ((0, Vh.f)(Bh)) throw Bh;
-         return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
+         if ((0, Xm.c)(Qm)) throw Qm;
+         return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L20)

```diff
-       const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
+       const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L26)

```diff
-       if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
+       if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L30-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L30-L131) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L30)

```diff
-   44861: (hh, bh, Bh) => {
+   13742: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => Ym,
+       g: () => cm,
+       k: () => ym,
+       l: () => Fm
+     });
+     var am = Qm(433),
+       Xm = Qm(1497),
+       Om = Qm(2466);
+     const nm = 5e3;
+ 
+     function gm(mm) {
+       return mm.code !== am.k.REQUEST_TO_MATCHMAKING || !0 === mm.debugResult.bQ ? null : void 0 !== mm.debugResult.error ? (0, Om.f)(mm.debugResult.error) ? "unreachable" : null : mm.message === am.m || mm.message === am.j ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L135) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L34)

```diff
-     var xh = Bh(8588);
+     var am = Qm(8734);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L139-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/161.js#L139-L246) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/161.js#L38-L39)

```diff
-         packKey: async bh => (await (0, xh.e)(hh, bh)).customTexturePackKey,
-         fetchPack: xh.b
+         packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
+         fetchPack: am.e
+       }
+     }
+   },
+   55899: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       fetchGuestContext: () => bm,
+       guestJoinTarget: () => Am,
+       guestJoinWithPack: () => Dm,
+       guestPackForGame: () => Vm,
+       invalidateGuestTrafficCode: () => Jm
+     });
+     var am = Qm(1497),
+       Xm = Qm(1485),
+       Om = Qm(1994),
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167, 206];
+ export const ids = [162];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8624: (hh, bh, Bh) => {
+   8734: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/162.js#L6-L7)

```diff
-       d: () => nh,
-       f: () => Rh
+       e: () => nm,
+       h: () => Om
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L17) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/162.js#L9-L17)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1924),
-       kh = Bh(1467),
-       Oh = Bh(87),
-       vh = Bh(6586),
-       Zh = Bh(1364);
- 
-     function Rh() {
-       return !(0, Oh.isMobile)()
+     var am = Qm(1485),
+       Xm = Qm(1994);
+     async function Om(mm, xm) {
+       try {
+         return await Xm.b.getGame(mm, xm, !0)
+       } catch (Qm) {
+         if ((0, Xm.c)(Qm)) throw Qm;
+         return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L208-L878` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/162.js#L38-L39) · [Before (L208-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/162.js#L208-L878)

```diff
-         loading: Bh,
-         error: kh,
-         setError: Oh,
-         onFiles: async function(Bh) {
-           if (!vh.current) {
-             vh.current = !0, Vh(!0), Oh(null);
-             try {
-               await hh(await (0, nh.b)(Bh))
-             } catch (xh) {
-               xh instanceof oh.e ? Oh((0, Wh.e)(bh, xh.translationKey, xh.params)) : (console.error("Failed to load the shader pack", xh), Oh(bh("shaderPack:unexpectedError")))
-             } finally {
-               vh.current = !1, Vh(!1)
-             }
-           }
-         }
-       }
- ... (655 more removed lines; see GitHub link above)
+         packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
+         fetchPack: am.e
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 296];
+ export const ids = [163, 168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   39877: (hh, bh, Bh) => {
+   8767: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       d: () => Oh
+       c: () => Km,
+       f: () => cm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L10` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L9-L18) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L10)

```diff
-     var xh = Bh(52);
-     const Vh = 2e3,
-       kh = 10;
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1469),
+       nm = Qm(89),
+       gm = Qm(6744),
+       Ym = Qm(1375);
+ 
+     function cm() {
+       return !(0, nm.isMobile)()
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L14-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L22-L24) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L14-L19)

```diff
-         waiting: bh,
-         store: Bh,
-         data: Oh,
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
+         disabled: xm,
+         openFolderPicker: Qm,
+         onFiles: nm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L21-L39` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L26-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L26-L48) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L21-L39)

```diff
-       const nh = (0, xh.useRef)({
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
-       });
-       nh.current = {
-         arrived: vh,
-         onArrived: Zh,
-         onGaveUp: Rh
-       }, (0, xh.useEffect)((() => {
-         bh && nh.current.arrived(Oh) && nh.current.onArrived()
-       }), [bh, Oh]), (0, xh.useEffect)((() => {
-         if (!bh) return;
-         let hh, xh = !1,
-           Oh = 0;
-         const vh = () => {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: Km
+       } = (0, Om.A)(), ym = (0, am.useRef)(null);
+       return (0, Ym.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Ym.jsx)("input", {
+           ref: ym,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(mm) {
+             const xm = Array.from(mm.target.files);
+             mm.target.value = "", nm(xm)
+           }
+         }), cm() && (0, Ym.jsx)(Xm.f, {
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L41-L47` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L50-L52) · [Before (L41-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L41-L47)

```diff
-           Zh = async () => {
-             Oh++, await Bh.refresh(), xh || nh.current.arrived(Bh.getState().data) || (Oh >= kh ? nh.current.onGaveUp() : vh())
-           };
-         return vh(), () => {
-           xh = !0, clearTimeout(hh)
-         }
-       }), [bh, Bh])
+           children: Km("general:chooseZip")
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L50-L52` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L55-L58) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L50-L52)

```diff
-   39543: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       EverythingMenu: () => Kf
+   11039: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => gm,
+       f: () => Ym
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L54-L80` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L60-L70) · [Before (L54-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L54-L80)

```diff
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(1388),
-       Oh = Bh(1163),
-       vh = Bh(4869),
-       Zh = Bh(87),
-       Rh = Bh(1467),
-       nh = Bh(2639),
-       oh = Bh(7446),
-       Wh = Bh(1860),
-       Th = Bh(19),
-       Hh = Bh(1334),
-       th = Bh(1342),
-       fh = Bh(1910),
-       Xh = Bh(429),
-       Kh = Bh(419),
- ... (11 more removed lines; see GitHub link above)
+     var am = Qm(1835),
+       Xm = Qm(8750),
+       Om = Qm(1375);
+     const nm = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L83` → after: `L73-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L73-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L73-L103) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L83)

```diff
-       return Lh.has(hh) ? nh.gameBridge.lookup("eC", null) : null
+       let {
+         diagnostics: xm,
+         more: Qm = 0,
+         t: am
+       } = mm;
+       return (0, Om.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [xm.map(((mm, xm) => {
+           const Qm = (0, Xm.f)(mm),
+             gm = function(mm, xm) {
+               const Qm = (0, Xm.d)(null !== mm && void 0 !== mm ? mm : []);
+               if (0 === Qm.length) return null;
+               return Qm.map((mm => mm.map((mm => xm(nm[mm]))).join(", "))).join("; ")
+             }(mm.variants, am);
+           return (0, Om.jsxs)("li", {
+             children: [Qm && (0, Om.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L87-L89` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L107-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L107-L123) · [Before (L87-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L87-L89)

```diff
-       if (!(0, Kh.K)(Th.d.get("clientEscMenuOptions")[hh])) return Th.d.get("clientEscMenuOptions")[hh];
-       const bh = ph(hh);
-       return null !== bh ? bh[Lh.get(hh)] : Yh.e.getItem(hh)
+       let {
+         className: xm,
+         label: Qm,
+         diagnostics: Xm,
+         t: nm
+       } = mm;
+       return 0 === Xm.length ? null : (0, Om.jsxs)(Om.Fragment, {
+         children: [(0, Om.jsxs)("div", {
+           className: xm,
+           children: [(0, Om.jsx)(am.d, {
+             name: "triangle-exclamation"
+           }), " ", nm(Qm)]
+         }), (0, Om.jsx)(gm, {
+           diagnostics: Xm,
+           t: nm
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L92-L93` → after: `L144-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L144-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L144-L200) · [Before (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L92-L93)

```diff
-     function Ih(hh, bh, Bh) {
-       return null !== Bh && hh >= bh && Bh > hh
+     function Vm(mm) {
+       let {
+         busy: xm,
+         disabled: Qm,
+         onFiles: am,
+         footer: Xm
+       } = mm;
+       const {
+         t: Km
+       } = (0, cm.A)(), {
+         getRootProps: ym,
+         getInputProps: em,
+         isDragActive: Vm,
+         open: Dm
+       } = (0, nm.c)({
+         onDrop: am,
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L97-L109` → after: `L204-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L204-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L204-L221) · [Before (L97-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L97-L109)

```diff
-       let bh, Bh = null;
-       const xh = {
-         own(xh) {
-           const Vh = function(hh, bh) {
-             if ((0, Kh.K)(Yh.e.getItem(hh))) return null;
-             const Bh = "vertical" === Lh.get(hh) ? 1 : 0;
-             return (0, lh.b)((0, oh.f)()[Bh], bh[Bh], (0, wh.d)(bh)[Bh])
-           }(hh, xh);
-           return void 0 !== bh && Vh === bh || (Bh = Vh), Bh
-         },
-         toSave(hh, Bh, Vh) {
-           const kh = xh.own(Vh);
-           return bh = Ih(hh, Bh, kh) ? kh : hh, bh
+       const {
+         t: xm
+       } = (0, cm.A)(), [Qm, Xm] = (0, am.useState)(!1), [Om, nm] = (0, am.useState)(null), gm = (0, am.useRef)(!1);
+       return {
+         loading: Qm,
+         error: Om,
+         setError: nm,
+         onFiles: async function(Qm) {
+           if (!gm.current) {
+             gm.current = !0, Xm(!0), nm(null);
+             try {
+               await mm(await (0, Km.d)(Qm))
+             } catch (am) {
+               am instanceof ym.c ? nm((0, em.i)(xm, am.translationKey, am.params)) : (console.error("Failed to load the shader pack", am), nm(xm("shaderPack:unexpectedError")))
+             } finally {
+               gm.current = !1, Xm(!1)
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L123-L140` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L236-L239) · [Before (L123-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L123-L140)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
-       if ("useTouchControls" === hh) return void(0, Qh.b)(bh);
-       hh in Th.d.get("clientEscMenuOptions") && Th.d.setClientEscMenuOptions({
-         [hh]: bh
-       });
-       const xh = ph(hh);
-       null !== xh && nh.gameBridge.send("setChunkAddDistance", {
-         ...xh,
-         [Lh.get(hh)]: bh
-       }), Yh.e.setItem(hh, Bh)
-     }
-     var Nh = Bh(886),
-       gh = Bh(1950);
-     const Fh = /party\s*voice/i;
-     let sh = !1;
- 
- ... (2 more removed lines; see GitHub link above)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const am = {};
+       for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
+       return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L145-L146` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L243) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L145-L146)

```diff
-       var bh;
-       return (null !== (bh = hh.textContent) && void 0 !== bh ? bh : "").replace(/\s+/g, " ").trim()
+       return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L150-L158` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L247-L250) · [Before (L150-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L150-L158)

```diff
-       for (const bh of function(hh) {
-           const bh = new Set;
-           for (const Bh of hh.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) bh.add(Bh);
-           for (const Bh of [hh, ...hh.querySelectorAll(zh)])
-             for (const hh of Bh.children) bh.add(hh);
-           return [...bh]
-         }(hh))
-         if (!qh(bh) || !bh.matches(zh) && Fh.test(ch(bh))) return bh;
-       return null
+       const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
+       if (0 === xm.size) return [];
+       const Qm = Km([...xm.values()]);
+       return 0 === Qm[0].length ? [] : Qm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L162` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L254) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L162)

```diff
-       return hh.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+       return Xm.map((xm => xm(mm)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L164` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L256) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L164)

```diff
-     const eh = new Set(["STYLE", "SCRIPT", "TITLE"]);
+     const cm = Xm.map((mm => new Set(am.f.map(mm)).size));
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L167-L179` → after: `L259-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L259-L267) · [Before (L167-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L167-L179)

```diff
-       const bh = document.createTreeWalker(hh, NodeFilter.SHOW_TEXT, {
-         acceptNode: hh => {
-           var bh, Bh;
-           return eh.has(null !== (bh = null === (Bh = hh.parentElement) || void 0 === Bh ? void 0 : Bh.tagName.toUpperCase()) && void 0 !== bh ? bh : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
-         }
-       });
-       for (let kh = bh.nextNode(); null !== kh; kh = bh.nextNode()) {
-         var Bh;
-         const hh = (null !== (Bh = kh.textContent) && void 0 !== Bh ? Bh : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== hh) {
-           var xh, Vh;
-           return (null !== (xh = null === (Vh = hh.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Vh ? void 0 : Vh[0]) && void 0 !== xh ? xh : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
-         }
+       const xm = Xm.map((xm => new Set(mm.map(xm)))),
+         Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
+         am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
+       if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
+       let Om = null;
+       for (let nm = 0; nm < Xm.length; nm++) {
+         if (1 === xm[nm].size) continue;
+         const Qm = ym(mm, Xm[nm]).flatMap(Km);
+         (null === Om || Qm.length < Om.length) && (Om = Qm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L181` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L269) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L181)

```diff
-       return ""
+       return Om
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L185-L186` → after: `L273-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L273-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L273-L279) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L185-L186)

```diff
-       const Bh = jh(bh).slice(0, 40) || "blank";
-       return `${(jh(hh.toLowerCase())||"none").slice(0,Math.max(23,Nh.Ib-1-Bh.length))}:${Bh}`.slice(0, Nh.Ib)
+       const Qm = new Map;
+       for (const Xm of mm) {
+         var am;
+         const mm = xm(Xm);
+         Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
+       }
+       return [...Qm.values()]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L188-L199` → after: `L281-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L281-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L281-L293) · [Before (L188-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L188-L199)

```diff
-     var Ph = Bh(7113),
-       rh = Bh(39551),
-       Uh = Bh(39554),
-       Ah = Bh(1924),
-       Mh = Bh(1835),
-       Eh = Bh(7724),
-       uh = Bh(2240),
-       hb = Bh(1937),
-       bb = Bh(10949),
-       Bb = Bh(39579),
-       xb = Bh(5093),
-       Vb = Bh(1364);
+   },
+   11101: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(11011),
+       Om = Qm(1469),
+       nm = Qm(11007),
+       gm = Qm(1375);
+     const Ym = "\ue000",
+       cm = "\ue001",
+       Km = new RegExp(`([${Ym}${cm}])`);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L203` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L297-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L297-L298) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L203)

```diff
-         setApplySettingsCallback: bh
+         href: xm,
+         text: Qm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L205-L376` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L300-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L300-L305) · [Before (L205-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L205-L376)

```diff
-       const {
-         clientEscMenuOptions: Bh
-       } = (0, Th.m)(["clientEscMenuOptions"]), [Vh, kh] = (0, xh.useState)(!1), [Oh, vh] = (0, xh.useState)(!1), [Zh, Rh] = (0, xh.useState)(6400), [nh, oh] = (0, xh.useState)(3600), [Wh, Hh] = (0, xh.useState)(!1), [th, fh] = (0, xh.useState)(!1);
- 
-       function Xh(hh) {
-         const bh = "screenshot" === hh ? vh : kh;
-         bh(!0);
-         const Bh = Wh ? "normals" : th ? "depth" : null;
-         Bb.devTools.downloadScene(hh, {
-           width: Zh,
-           height: nh,
-           colouring: Bh
-         }).catch((hh => {
-           console.error("Couldn't download the scene", hh)
-         })).finally((() => {
-           bh(!1)
- ... (156 more removed lines; see GitHub link above)
+       return (0, gm.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: xm,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Qm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L400` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L311) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L400)

```diff
-         preview: bh
+         className: xm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L404-L420` → after: `L315-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L315-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L315-L329) · [Before (L404-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L404-L420)

```diff
-       } = (0, Rh.D)(), xh = (0, Nb.c)().retiredRankRefundTextKey, Vh = (0, gb.g)(bh, xh), kh = bh.premiumCurrency.toLocaleString();
-       return (0, Vb.jsx)(Vb.Fragment, {
-         children: Bh(xh, {
-           time: Vh,
-           amount: kh,
-           superFriendLimit: (0, Ib.c)([Qb.t.rank]),
-           friendLimit: (0, Ib.c)([])
-         })
-       })
-     }
- 
-     function sb(hh, bh) {
-       Sb.NotificationProvider.showAlertPopup({
-         title: hh,
-         textOpts: bh,
-         confirmText: "general:ok",
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Om.A)(), em = Qm("shaderPackListing:bloxdhubHelp", {
+         site: Ym,
+         docs: cm
+       }).split(Km);
+       return (0, gm.jsx)("p", {
+         className: xm,
+         children: em.map(((mm, xm) => mm === Ym ? (0, gm.jsx)(ym, {
+           href: Xm.g,
+           text: Xm.b
+         }, xm) : mm === cm ? (0, gm.jsx)(ym, {
+           href: nm.d,
+           text: Qm("shaderPackListing:docsLinkText")
+         }, xm) : (0, gm.jsx)(am.Fragment, {
+           children: mm
+         }, xm)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L423-L427` → after: `L332-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L332-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L332-L353) · [Before (L423-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L423-L427)

```diff
- 
-     function qb(hh, bh, Bh) {
-       const xh = bh instanceof Kb.d ? bh.errorMessageForUser : null;
-       null === xh && console.error(`Retired rank refund: ${hh} failed:`, bh), sb(null !== xh && void 0 !== xh ? xh : Bh)
-     }
+   },
+   11032: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ShaderPackPublishForm: () => Jm
+     });
+     var am = Qm(54),
+       Xm = Qm(11011),
+       Om = Qm(701),
+       nm = Qm(8762),
+       gm = Qm(1835),
+       Ym = Qm(1934),
+       cm = Qm(2307),
+       Km = Qm(1394),
+       ym = Qm(11039),
+       em = Qm(11048),
+       Fm = Qm(1994),
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L431` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L358-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L358-L359) · [Before (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L431)

```diff
-         className: bh
+         existing: Jm,
+         onPublished: Zm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L435-L437` → after: `L363-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L363-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L363-L370) · [Before (L435-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L435-L437)

```diff
-       } = (0, Rh.D)(), [Vh, kh] = (0, xh.useState)(!1);
-       return (0, Vb.jsx)(Ah.f, {
-         className: bh,
+       } = (0, bm.A)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, Km.d)(), [Tm, rm] = (0, am.useState)(null), [dm, sm] = (0, am.useState)(0), [Gm, fm] = (0, am.useState)(null !== (xm = null === Jm || void 0 === Jm ? void 0 : Jm.name) && void 0 !== xm ? xm : ""), hm = (0, am.useRef)(Gm), Um = (0, am.useRef)(""), Nm = mm => {
+         hm.current = mm, fm(mm)
+       }, [wm, Im] = (0, am.useState)(null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.description) && void 0 !== Qm ? Qm : ""), Em = (0, am.useRef)(wm), Bm = (0, am.useRef)(""), pm = mm => {
+         Em.current = mm, Im(mm)
+       }, [lm, Mm] = (0, am.useState)(!1), {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L439-L463` → after: `L372-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L372-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L372-L435) · [Before (L439-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L439-L463)

```diff
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           kh(!0), async function() {
-             let hh;
-             try {
-               hh = await (0, Jb.l)()
-             } catch (bh) {
-               return void qb("loading the preview", bh, "store:rankCheckFailed")
-             }
-             if (!0 === await Sb.NotificationProvider.showPromptPopup({
-                 title: "store:retiredRankRefundTitle",
-                 subtitle: (0, Vb.jsx)(Fb, {
-                   preview: hh
-                 }),
- ... (9 more removed lines; see GitHub link above)
+         error: Wm,
+         setError: jm,
+         onFiles: qm
+       } = (0, em.f)((async mm => {
+         const xm = await (0, Vm.loadPageShaderPackCompiler)();
+         if (!xm) return void jm(km("shaderPack:compilerUnavailable"));
+         const Qm = await (0, Dm.g)(xm, mm.files);
+         if (rm({
+             pack: mm,
+             validation: Qm,
+             sourceBytes: (0, nm.x)(mm.files)
+           }), !Jm) {
+           var am;
+           if ("" !== hm.current.trim() && hm.current !== Um.current || (Um.current = (0, Xm.Z)(mm.manifest.name.trim(), Xm.H), Nm(Um.current)), "" === Em.current.trim() || Em.current === Bm.current) Bm.current = (0, Xm.Z)((null !== (am = mm.manifest.description) && void 0 !== am  … [truncated]
+           sm((mm => mm + 1))
+         }
+ ... (48 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L465-L472` → after: `L437-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L437-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L437-L493) · [Before (L465-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L465-L472)

```diff
-             } catch (bh) {
-               qb("refunding", bh, "store:retiredRankRefundFailed")
-             }
-           }().finally((() => {
-             kh(!1)
-           }))
-         },
-         children: Bh("store:retiredRankRefund")
+             })]
+           }), (0, tm.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, tm.jsx)("span", {
+               children: km("general:description")
+             }), (0, tm.jsx)(cm.b, {
+               className: "ShaderPackPublishInput ShaderPackPublishDescription",
+               defaultValue: wm,
+               maxLength: Xm.t,
+               onValueChange: pm,
+               useTextarea: !0
+             }, dm)]
+           })]
+         }), Wm && (0, tm.jsx)("div", {
+           className: "ShaderPackPublishNote Error",
+           children: Wm
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L489` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L500) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L489)

```diff
-         className: Bh
+         picked: Qm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L493-L576` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L504-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L504-L505) · [Before (L493-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L493-L576)

```diff
-       } = (0, Rh.D)(), Vh = function() {
-         const {
-           userContext: hh
-         } = (0, kh.e)(), {
-           superRankInfo: bh
-         } = hh, Bh = (0, Yb.bc)(bh) ? bh.tier : null, xh = null === Bh ? null : (0, Qb.k)(Bh), Vh = null === xh ? null : {
-           entitlementId: xh,
-           placementId: (0, Lb.o)(Qb.g.id).placementId,
-           renewalPlacementIdOf: hh => (0, Pb.d)({
-             productId: hh
-           }) ? rb.t : null
-         }, Oh = (0, Ub.f)(Vh, null !== Bh || hh.ranksMayChange);
-         return {
-           ...Oh,
-           tierId: null === Oh.subscription ? null : Bh
-         }
- ... (68 more removed lines; see GitHub link above)
+       } = (0, bm.A)(), {
+         validation: Xm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L578-L16410` → after: `L507-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L507-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L507-L533) · [Before (L578-L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L578-L16410)

```diff
-       const {
-         t: vh
-       } = (0, Rh.D)(), [Zh, nh] = (0, xh.useState)(bB.subscriptionsSold), oh = (0, RB.h)(bh && Zh), Wh = bh && Zh && !oh;
-       return (0, Vb.jsxs)(Vb.Fragment, {
-         children: [bh && (0, Vb.jsx)("div", {
-           className: "AccountSettingsHyperRankSubscribe",
-           children: (0, Vb.jsx)(nB.b, {
-             onOfferedChange: nh,
-             source: "accountSettings"
-           })
-         }), Wh && (0, Vb.jsx)(RB.e, {
-           days: Bh,
-           price: Vh,
-           disabled: kh,
-           onClick: Oh
-         }), !Wh && (0, Vb.jsxs)(Ah.l, {
- ... (15817 more removed lines; see GitHub link above)
+       if (null === Xm) return (0, tm.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: am("shaderPackListing:publishUnchecked")
+       });
+       if (!Xm.ok) {
+         const {
+           forWarnings: mm,
+           errors: xm,
+           warnings: Qm
+         } = (0, Dm.c)(Xm);
+         return (0, tm.jsxs)(tm.Fragment, {
+           children: [(0, tm.jsxs)("div", {
+             className: "ShaderPackPublishNote Error",
+             children: [(0, tm.jsx)(gm.d, {
+               name: "triangle-exclamation"
+             }), " ", am(mm ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16412-L16456` → after: `L535-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L535-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L535-L552) · [Before (L16412-L16456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16412-L16456)

```diff
-     }
- 
-     function Th(hh) {
-       return "slowerRespawns" === hh ? "hourglass" : "shield-halved"
-     }
-     const Hh = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
- 
-     function th(hh, bh, Bh) {
-       return Hh.has(bh) ? hh(`${Vh}upgrade_${bh}`, {
-         level: (0, xh.A)(Bh)
-       }) : hh("alarm" === bh && Bh >= 2 ? `${Vh}upgrade_recallAlarm` : `${Vh}upgrade_${bh}`)
-     }
- 
-     function fh(hh) {
-       return hh.chest ? null : kh.map((bh => {
-         let Bh = 0;
- ... (29 more removed lines; see GitHub link above)
+       return (0, tm.jsxs)(tm.Fragment, {
+         children: [(0, tm.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, tm.jsx)(gm.d, {
+             name: "circle-check"
+           }), " ", am("shaderPackListing:publishReady")]
+         }), (0, tm.jsx)(ym.f, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: Xm.offInStrict,
+           t: am
+         }), (0, tm.jsx)(ym.f, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (xm = Xm.warnings) && void 0 !== xm ? xm : [],
+           t: am
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16459` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L555) · [Before (L16459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16459)

```diff
-   8612: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16461-L16463` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L557-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L557-L559) · [Before (L16461-L16463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16461-L16463)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16465` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L561) · [Before (L16465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16465)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16471-L16596` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L567) · [Before (L16471-L16596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16471-L16596)

```diff
-   10922: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Vh,
-       e: () => kh
-     });
-     var xh = Bh(34);
-     const Vh = "shaderPack";
-     async function kh() {
-       var hh;
-       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
-     }
-   },
-   39456: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Kh,
- ... (110 more removed lines; see GitHub link above)
+   11074: (mm, xm, Qm) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16599` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L570) · [Before (L16599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16599)

```diff
-       g: () => Zh
+       shaderPackTextures: () => gm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16601-L16604` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L572-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L572-L574) · [Before (L16601-L16604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16601-L16604)

```diff
-     var xh = Bh(19);
-     const Vh = 24,
-       kh = "farNametags",
-       Oh = 1e5;
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16607-L16608` → after: `L577-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L577-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L577-L584) · [Before (L16607-L16608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16607-L16608)

```diff
-       var hh;
-       return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+       })), Om
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L16612-L16628` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L588) · [Before (L16612-L16628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L16612-L16628)

```diff
-       var hh;
-       return null !== (hh = function() {
-         const hh = new URLSearchParams(window.location.search).get(kh),
-           bh = null === hh || "" === hh ? NaN : Number(hh);
-         return Number.isFinite(bh) && bh >= 0 ? Math.min(bh, Oh) : null
-       }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
-     }
-   },
-   10281: (hh, bh, Bh) => {
-     function xh(hh) {
-       let bh = kh[hh];
-       const Bh = hh.split(" ");
-       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
-         const hh = Bh.join(" "),
-           xh = Vh[hh];
-         xh && (bh = xh)
- ... (1 more removed lines; see GitHub link above)
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17083` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L592) · [Before (L17083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17083)

```diff
-   10266: (hh, bh, Bh) => {
+   11082: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17086-L17089` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L595-L596) · [Before (L17086-L17089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17086-L17089)

```diff
-       g: () => Xh,
-       i: () => Hh,
-       j: () => oh,
-       n: () => Wh
+       e: () => Fm,
+       g: () => ym
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17091-L17097` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L598-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L598-L604) · [Before (L17091-L17097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17091-L17097)

```diff
-     var xh = Bh(10274),
-       Vh = Bh(10283),
-       kh = Bh(10281),
-       Oh = Bh(119);
-     const vh = new Set(["Air", "Unloaded", "temp"]),
-       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Rh = new Set(xh.g);
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17101-L17109` → after: `L608-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L608-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L608-L618) · [Before (L17101-L17109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17101-L17109)

```diff
-       return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
-     }
- 
-     function oh(hh) {
-       return Rh.has(hh)
-     }
- 
-     function Wh(hh) {
-       return nh(hh) || oh(hh)
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
+       return am ? {
+         forWarnings: am,
+         errors: Qm,
+         warnings: []
+       } : {
+         forWarnings: am,
+         errors: mm.errors,
+         warnings: Qm
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17113-L17114` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L621-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L621-L623) · [Before (L17113-L17114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17113-L17114)

```diff
-     function Hh(hh) {
-       return Th.includes(hh)
+     function ym(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
+       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17116-L17119` → after: `L625-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L625-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L625-L670) · [Before (L17116-L17119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17116-L17119)

```diff
-     let th = null;
- 
-     function fh() {
-       return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
+     async function em(mm, xm, Qm, Xm) {
+       if (xm.errors.length > 0) return bm(mm, xm.errors, xm);
+       const Om = await
+       function(mm) {
+         return (0, gm.c)(mm, "validate the shader pack")
+       }(Xm);
+       if (!Om) return null;
+       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
+       const nm = await async function(mm) {
+         try {
+           return await mm.requestDevice()
+         } catch (xm) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", xm), null
+         }
+       }(Om);
+       if (!nm) return null;
+ ... (30 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17121-L17122` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L672) · [Before (L17121-L17122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17121-L17122)

```diff
- 
-     function Xh(hh) {
+     async function Fm(mm, xm) {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17124` → after: `L674-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L674-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L674-L686) · [Before (L17124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17124)

```diff
-       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
+       if (!(0, Om.shaderPackNeedsCheck)(mm, xm) || (0, Om.isOtherApiVersion)(mm) || null !== (Qm = mm.validation) && void 0 !== Qm && Qm.failedInGame) return mm;
+       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
+       if (!cm) return mm;
+       const Km = !1 === (null === (am = mm.validation) || void 0 === am ? void 0 : am.ok) && !mm.validation.fromRecheck,
+         ym = {
+           ...mm,
+           validation: Km ? cm : {
+             ...cm,
+             fromRecheck: !0
+           }
+         };
+       return await (0, Om.replaceShaderPack)(mm, ym, xm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), ym
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17184-L17185` → after: `L689-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L689-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L689-L697) · [Before (L17184-L17185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17184-L17185)

```diff
-     function oh(hh) {
-       return Math.ceil(hh / 16384 * 1e3)
+     function bm(mm, xm, Qm) {
+       return {
+         headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
+         ok: 0 === xm.length,
+         errors: xm.slice(0, Ym),
+         moreErrors: Math.max(0, xm.length - Ym),
+         offInStrict: Qm.offInStrict,
+         warnings: Qm.warnings
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17188-L17189` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L700) · [Before (L17188-L17189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17188-L17189)

```diff
-   39926: () => {},
-   8616: (hh, bh, Bh) => {
+   8762: (mm, xm, Qm) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17191-L17193` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L702) · [Before (L17191-L17193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17191-L17193)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       e: () => gm,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17195` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L704-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L704-L705) · [Before (L17195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17195)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17198-L17199` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L708-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L708-L710) · [Before (L17198-L17199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17198-L17199)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17219` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L730) · [Before (L17219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17219)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17228` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L739) · [Before (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17228)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17236` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L747) · [Before (L17236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17236)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17239` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L750) · [Before (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17239)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17264-L17267` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L775-L778) · [Before (L17264-L17267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17264-L17267)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L17300` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/163.js#L811) · [Before (L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/163.js#L17300)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 167, 206];
+ export const ids = [164, 298];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8612: (hh, bh, Bh) => {
+   39846: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6` → after: `L6-L16472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6-L16472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L16472) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L6)

```diff
-       e: () => xh.g,
+       c: () => nm
+     });
+     var am = Qm(54);
+     const Xm = 2e3,
+       Om = 10;
+ 
+     function nm(mm) {
+       let {
+         waiting: xm,
+         store: Qm,
+         data: nm,
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       } = mm;
+       const Km = (0, am.useRef)({
+ ... (16451 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L8` → after: `L16474-L16588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16474-L16588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16474-L16588) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L8)

```diff
-       k: () => xh.n
+       k: () => Vm,
+       m: () => Dm,
+       o: () => tm,
+       q: () => Fm,
+       t: () => em,
+       x: () => Ym
+     });
+     var am = Qm(135);
+     const Xm = "bedwarsHud:",
+       Om = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function nm(mm) {
+       if ("" !== mm) return {
+         "--team": (0, am.C)(mm),
+         "--teamText": (0, am.D)(mm)
+       }
+ ... (99 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16590) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L10)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L16` → after: `L16596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16596) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L16)

```diff
-   44330: (hh, bh, Bh) => {
+   11097: (mm, xm, Qm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L19-L39` → after: `L16599-L16652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16599-L16652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16599-L16652) · [Before (L19-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L19-L39)

```diff
-       installListedShaderPack: () => Wh
-     });
-     var xh = Bh(10820),
-       Vh = Bh(8616),
-       kh = Bh(1473),
-       Oh = Bh(10883),
-       vh = Bh(8612),
-       Zh = Bh(6292),
-       Rh = Bh(6304),
-       nh = Bh(10913),
-       oh = Bh(10905);
-     async function Wh(hh) {
-       const bh = await (0, Oh.loadPageShaderPackCompiler)();
-       if (null === bh) return {
-         kind: "failed",
-         reason: "compiler"
- ... (5 more removed lines; see GitHub link above)
+       d: () => Om
+     });
+     var am = Qm(32);
+     const Xm = "shaderPack";
+     async function Om() {
+       var mm;
+       let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
+     }
+   },
+   39436: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Pm,
+       e: () => cm,
+       h: () => Vm,
+       j: () => bm
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L43-L89` → after: `L16663-L16688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16663-L16688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16663-L16688) · [Before (L43-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L43-L89)

```diff
-       const Bh = await async function(hh) {
-         let {
-           packId: bh,
-           sourceHash: Bh
-         } = hh;
-         try {
-           const hh = await fetch(`${kh.clientSideServerUrls.s3Url}/${(0,xh.G)(bh,Bh)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!hh.ok) return console.error(`Failed to download shader pack ${bh} (${hh.status})`), null;
-           const Vh = await hh.json();
-           return "object" !== typeof Vh || null === Vh ? (console.error(`Shader pack ${bh}'s source isn't an object`), null) : Vh
-         } catch (Vh) {
-           return console.error(`Failed to download shader pack ${bh}`, Vh), null
- ... (31 more removed lines; see GitHub link above)
+       const Qm = await ym(mm, "/index/name/update", {
+         name: xm
+       });
+       return em(Qm) ? Qm : "err" in Qm ? Fm(Qm.err) : Qm.nameExists ? {
+         outcome: "taken"
+       } : (mm.setPlayerName(xm), {
+         outcome: "changed",
+         name: xm
+       })
+     }
+ 
+     function Dm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const am = 1 === xm ? 1 : 10 ** (xm - 1),
+         Om = String(am + Math.floor(Qm() * (10 ** xm - am)));
+       return `${mm.slice(0,Xm.g-xm)}${Om}`
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L91-L95` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16690) · [Before (L91-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, nh.toStoredShaderPack)(Th, Wh, {
-           packId: hh.packId,
-           sourceHash: hh.sourceHash
-         })
+         outcome: "taken"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L99` → after: `L16694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16694) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L99)

```diff
-   10894: (hh, bh, Bh) => {
+   39648: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L102` → after: `L16697-L16698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16697-L16698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16697-L16698) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L102)

```diff
-       shaderPackTextures: () => vh
+       g: () => Om,
+       i: () => nm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L104-L106` → after: `L16700-L16729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16700-L16729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16700-L16729) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L104-L106)

```diff
-     var xh = Bh(8616);
-     let Vh = null,
-       kh = null;
+     var am = Qm(39530);
+     let Xm = null;
+ 
+     function Om(mm) {
+       Xm = null === mm ? null : {
+         ...mm
+       }
+     }
+ 
+     function nm(mm) {
+       return null === Xm ? mm : {
+         horizontal: Math.min(mm.horizontal, Xm.horizontal),
+         vertical: Math.min(mm.vertical, Xm.vertical)
+       }
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L109-L116` → after: `L16732-L16733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16732-L16733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16732-L16733) · [Before (L109-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L109-L116)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: bh,
-           textureNameToIndex: Bh,
-           textureAnimationData: kh
-         } = hh;
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
-       })), kh
+       var mm;
+       return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L120` → after: `L16737-L16753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16737-L16753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16737-L16753) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L120)

```diff
-       if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       var mm;
+       return null !== (mm = function() {
+         const mm = new URLSearchParams(window.location.search).get(Om),
+           xm = null === mm || "" === mm ? NaN : Number(mm);
+         return Number.isFinite(xm) && xm >= 0 ? Math.min(xm, nm) : null
+       }()) && void 0 !== mm ? mm : gm() ? 0 : Xm
+     }
+   },
+   10431: (mm, xm, Qm) => {
+     function am(mm) {
+       let xm = Om[mm];
+       const Qm = mm.split(" ");
+       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
+         const mm = Qm.join(" "),
+           am = Xm[mm];
+         am && (xm = am)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L124` → after: `L16950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR16950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L16950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L16950) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L124)

```diff
-   10905: (hh, bh, Bh) => {
+   10667: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L128` → after: `L17214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17214) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L128)

```diff
-       i: () => oh
+       k: () => em
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L130-L136` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17216-L17222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17216-L17222) · [Before (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L130-L136)

```diff
-     var xh = Bh(6306),
-       Vh = Bh(10911),
-       kh = Bh(10913),
-       Oh = Bh(10894),
-       vh = Bh(765);
-     const Zh = 100,
-       Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L140-L150` → after: `L17226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17226) · [Before (L140-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L140-L150)

```diff
-       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
-         xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
-       return xh ? {
-         forWarnings: xh,
-         errors: Bh,
-         warnings: []
-       } : {
-         forWarnings: xh,
-         errors: hh.errors,
-         warnings: Bh
-       }
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L153-L155` → after: `L17229-L17230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17229-L17230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17229-L17230) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L153-L155)

```diff
-     function oh(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
-       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
+     function ym(mm) {
+       return cm.has(mm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L157-L202` → after: `L17232-L17234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17232-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17232-L17234) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L157-L202)

```diff
-     async function Wh(hh, bh, Bh, Vh) {
-       if (bh.errors.length > 0) return Hh(hh, bh.errors, bh);
-       const kh = await
-       function(hh) {
-         return (0, vh.e)(hh, "validate the shader pack")
-       }(Vh);
-       if (!kh) return null;
-       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
-       const Oh = await async function(hh) {
-         try {
-           return await hh.requestDevice()
-         } catch (bh) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", bh), null
-         }
-       }(kh);
-       if (!Oh) return null;
- ... (30 more removed lines; see GitHub link above)
+ 
+     function em(mm) {
+       return Km(mm) || ym(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L204-L218` → after: `L17236-L17239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17236-L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17236-L17239) · [Before (L204-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L204-L218)

```diff
-     async function Th(hh, bh) {
-       var Bh, xh;
-       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
-       if (!(0, kh.shaderPackNeedsCheck)(hh, bh) || (0, kh.isOtherApiVersion)(hh) || null !== (Bh = hh.validation) && void 0 !== Bh && Bh.failedInGame) return hh;
-       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
-       if (!Rh) return hh;
-       const nh = !1 === (null === (xh = hh.validation) || void 0 === xh ? void 0 : xh.ok) && !hh.validation.fromRecheck,
-         oh = {
-           ...hh,
-           validation: nh ? Rh : {
-             ...Rh,
-             fromRecheck: !0
-           }
-         };
-       return await (0, kh.replaceShaderPack)(hh, oh, bh) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oh
+     const Fm = ["SuperGem", "MemberCore"];
+ 
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L221-L229` → after: `L17243-L17244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17243-L17244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17243-L17244) · [Before (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L221-L229)

```diff
-     function Hh(hh, bh, Bh) {
-       return {
-         headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
-         ok: 0 === bh.length,
-         errors: bh.slice(0, Zh),
-         moreErrors: Math.max(0, bh.length - Zh),
-         offInStrict: Bh.offInStrict,
-         warnings: Bh.warnings
-       }
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L232` → after: `L17275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17275) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L232)

```diff
-   8616: (hh, bh, Bh) => {
+   39719: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L236` → after: `L17279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17279) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L236)

```diff
-       g: () => xh,
+       f: () => gm,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L238-L239` → after: `L17281-L17293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17281-L17293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17281-L17293) · [Before (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L238-L239)

```diff
-       k: () => oh,
-       n: () => Vh,
+       i: () => nm
+     });
+     const am = 4194304,
+       Xm = 16777216,
+       Om = 25,
+       nm = 4096,
+       gm = 8192
+   },
+   39713: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Ym,
+       m: () => Xm,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L242` → after: `L17297-L17324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17297-L17324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17297-L17324) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L242)

```diff
-       t: () => nh,
+       v: () => cm,
+       w: () => ym
+     });
+     var am = Qm(39719);
+     const Xm = "/v1/part",
+       Om = "/v1/finish",
+       nm = "/v1/release",
+       gm = "/v1/relay",
+       Ym = am.b,
+       cm = 6e4,
+       Km = 15e3;
+ 
+     function ym(mm) {
+       return Math.ceil(mm / 16384 * 1e3)
+     }
+   },
+ ... (12 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L262` → after: `L17344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17344) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L262)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L271` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17353) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L271)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L279` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17361) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L279)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L282` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17364) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L282)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L307-L310` → after: `L17389-L17392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17389-L17392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17389-L17392) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L307-L310)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L343` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR17425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L17425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/164.js#L17425) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/164.js#L343)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 167, 206, 207, 210];
+ export const ids = [165, 168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8612: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L6-L8)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L10)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L16-L192` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L16) · [Before (L16-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L16-L192)

```diff
-   10913: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       forgetOwnShaderPack: () => lh,
-       forgetShaderPackActiveHint: () => Nh,
-       isOtherApiVersion: () => Ih,
-       isShaderPackActive: () => ph,
-       loadOwnShaderPack: () => wh,
-       pageShaderPackValidationVersion: () => Jh,
-       reconcileStoredShaderPackHint: () => ah,
-       removeShaderPack: () => Qh,
-       removeShaderPackIf: () => Lh,
-       replaceShaderPack: () => Ch,
-       restoreOwnShaderPack: () => mh,
-       saveShaderPack: () => Xh,
-       shaderPackNeedsCheck: () => Sh,
-       storedPackOutcome: () => dh,
- ... (161 more removed lines; see GitHub link above)
+   44316: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L195` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L19) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L195)

```diff
-       e: () => kh
+       installListedShaderPack: () => em
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L197-L202` → after: `L21-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L21-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L21-L96) · [Before (L197-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L197-L202)

```diff
-     var xh = Bh(34);
-     const Vh = "shaderPack";
-     async function kh() {
-       var hh;
-       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+     var am = Qm(11011),
+       Xm = Qm(8762),
+       Om = Qm(1485),
+       nm = Qm(11064),
+       gm = Qm(8753),
+       Ym = Qm(6493),
+       cm = Qm(6511),
+       Km = Qm(11093),
+       ym = Qm(11082);
+     async function em(mm) {
+       const xm = await (0, nm.loadPageShaderPackCompiler)();
+       if (null === xm) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Qm = await Fm(mm, xm);
+ ... (60 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L205` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L99) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L205)

```diff
-   10894: (hh, bh, Bh) => {
+   11074: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L207` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L101) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L207)

```diff
-       d: () => Oh,
+       c: () => nm,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L104) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L210)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L109) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L215)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L115) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L221)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L124) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L230)

```diff
-   8616: (hh, bh, Bh) => {
+   11082: (mm, xm, Qm) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L232-L234` → after: `L126-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L126-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L126-L234) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L232-L234)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       c: () => Km,
+       e: () => Fm,
+       g: () => ym
+     });
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
+         am = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && cm.some((xm => mm.message.includes(xm))) && Qm.some((xm => xm.file === mm.file && xm.line === mm.line))));
+ ... (93 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L236` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L236-L237) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L236)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L239-L240` → after: `L240-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L240-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L240-L242) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L239-L240)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L262) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L260)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L271) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L269)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L279) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L277)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L282) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L280)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L305-L308` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L307-L310) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L305-L308)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/165.js#L343) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/165.js#L341)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 167, 206];
+ export const ids = [166, 168, 207, 208, 211];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L4)

```diff
-   8612: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L6-L8)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L10)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L16)

```diff
-   42699: (hh, bh, Bh) => {
+   11093: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L18-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L34) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L21)

```diff
-       ShaderPackPage: () => Th,
-       harnessShaderPackMode: () => Xh,
-       setHarnessUrlShaderPack: () => fh,
-       shaderPackPage: () => th
+       forgetOwnShaderPack: () => Am,
+       forgetShaderPackActiveHint: () => Um,
+       isOtherApiVersion: () => sm,
+       isShaderPackActive: () => rm,
+       loadOwnShaderPack: () => Jm,
+       pageShaderPackValidationVersion: () => Gm,
+       reconcileStoredShaderPackHint: () => hm,
+       removeShaderPack: () => Sm,
+       removeShaderPackIf: () => Tm,
+       replaceShaderPack: () => Zm,
+       restoreOwnShaderPack: () => tm,
+       saveShaderPack: () => um,
+       shaderPackNeedsCheck: () => fm,
+       storedPackOutcome: () => dm,
+       storedShaderPackFiles: () => bm,
+       switchShaderPack: () => Pm,
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L36-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L36-L53) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L23-L38)

```diff
-     var xh = Bh(87),
-       Vh = (Bh(6290), Bh(6306)),
-       kh = Bh(6292),
-       Oh = (Bh(8612), Bh(6288)),
-       vh = Bh(1052),
-       Zh = Bh(10922),
-       Rh = Bh(6275),
-       nh = Bh(6304);
-     Bh(10894);
-     const oh = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var am = Qm(8762),
+       Xm = Qm(8753),
+       Om = Qm(32),
+       nm = Qm(6520),
+       gm = Qm(1067),
+       Ym = Qm(6464),
+       cm = Qm(11097),
+       Km = Qm(11074);
+     const ym = "shaderPackOwn";
+     let em = null;
+ 
+     function Fm(mm, xm, Qm) {
+       return {
+         manifest: mm.manifest,
+         files: (0, am.v)(mm.files),
+         validation: xm,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L55-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L55-L133) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L40-L42)

```diff
-       },
-       Wh = {
-         status: "none"
+       }
+     }
+ 
+     function bm(mm) {
+       return Object.keys(mm.files).map((xm => ({
+         path: xm,
+         source: mm.files[xm]
+       })))
+     }
+     let Vm = Promise.resolve();
+ 
+     function Dm(mm) {
+       const xm = Vm.then(mm);
+       return Vm = xm.catch((() => {})), xm
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L135-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L135-L180) · [Before (L44-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L44-L142)

```diff
-     class Th {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, Oh.k)(xh.featureFlags.settings.canUseShaderPacks) && !(0, nh.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Hh().then((hh => {
-             hh && (0, vh.j)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, vh.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, Oh.i)(xh.featureFlags.settings.canUseShaderPacks)
-       }
- ... (83 more removed lines; see GitHub link above)
+       if ((0, nm.j)(mm)) return {
+         kind: "active"
+       };
+       if (sm(mm)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.ok) && (mm.validation.failedInGame || !mm.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === xm) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const am = fm(mm, xm);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L183-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L183-L189) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L145)

```diff
-       return null
+       return Dm((async () => {
+         (0, gm.k)(null)
+       }))
+     }
+ 
+     function Nm(mm, xm) {
+       null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L192) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L148)

```diff
-   10922: (hh, bh, Bh) => {
+   11097: (mm, xm, Qm) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L194-L195) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L150-L151)

```diff
-       d: () => Vh,
-       e: () => kh
+       b: () => Xm,
+       d: () => Om
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L153` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L197) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L153)

```diff
-     var xh = Bh(34);
+     var am = Qm(32);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L158` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L202) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L158)

```diff
-       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
+       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L205) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L161)

```diff
-   10894: (hh, bh, Bh) => {
+   11074: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L207) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L163)

```diff
-       d: () => Oh,
+       c: () => nm,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L210) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L166)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L215) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L171)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L221) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L177)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L230) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L186)

```diff
-   8616: (hh, bh, Bh) => {
+   8762: (mm, xm, Qm) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L188-L190` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L232) · [Before (L188-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L188-L190)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       e: () => gm,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L192` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L234-L235) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L192)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L195-L196` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L238-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L238-L240) · [Before (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L195-L196)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L216` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L260) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L216)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L225` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L269) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L225)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L233` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L277) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L233)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L236` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L280) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L236)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L261-L264` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L305-L308) · [Before (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L261-L264)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L297` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/166.js#L341) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/166.js#L297)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 206];
+ export const ids = [167, 168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L4)

```diff
-   10894: (hh, bh, Bh) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L6-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L6-L163) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L6)

```diff
-       d: () => Oh,
+       d: () => am.j,
+       f: () => Xm,
+       j: () => am.o
+     });
+     var am = Qm(8762);
+     const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
+       strict: mm,
+       program: xm
+     })))))
+   },
+   42585: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ShaderPackPage: () => Fm,
+       harnessShaderPackMode: () => um,
+       setHarnessUrlShaderPack: () => Dm,
+       shaderPackPage: () => Vm
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L9` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L166) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L9)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L14` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L171) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L14)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L20` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L177) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L20)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L29` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L186) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L29)

```diff
-   8616: (hh, bh, Bh) => {
+   8762: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L31-L33` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L188) · [Before (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L31-L33)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
+       e: () => gm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L35` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L190-L191) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L35)

```diff
-       k: () => oh,
+       j: () => am,
+       l: () => Vm,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L38-L39` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L194-L196) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L38-L39)

```diff
-       s: () => Rh,
-       t: () => nh,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L59` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L216) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L59)

```diff
-         if ("string" !== typeof xh) return `${Bh} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L68` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L225) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L68)

```diff
-           if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L76` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L233) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L76)

```diff
-             if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L79` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L236) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L79)

```diff
-           return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L104-L107` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L261-L264) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L104-L107)

```diff
-       if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
-       if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
-       if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
-       return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L140` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/167.js#L297) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/167.js#L140)

```diff
-           return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L3)

```diff
- export const ids = [168];
+ export const ids = [168, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L7) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L5-L13)

```diff
-   10054: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       Graph: () => ch,
-       debug: () => IB,
-       default: () => SB,
-       graphlib: () => kh,
-       layout: () => TB,
-       util: () => JB,
-       version: () => kb
+   11074: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       shaderPackTextures: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L15-L614` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L11) · [Before (L15-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L15-L614)

```diff
-     var xh = Object.defineProperty,
-       Vh = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? xh(hh, bh, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bh
-       }) : hh[bh] = Bh)(hh, "symbol" != typeof bh ? bh + "" : bh, Bh),
-       kh = {};
-     ((hh, bh) => {
-       for (var Bh in bh) xh(hh, Bh, {
-         get: bh[Bh],
-         enumerable: !0
-       })
-     })(kh, {
-       Graph: () => ch,
-       alg: () => Xh
- ... (584 more removed lines; see GitHub link above)
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L616-L625` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L13-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L13-L20) · [Before (L616-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L616-L625)

```diff
-     function ah(hh, bh, Bh, xh, Vh) {
-       Array.isArray(bh) || (bh = [bh]);
-       let kh = bh => {
-           var Bh;
-           return null != (Bh = hh.isDirected() ? hh.successors(bh) : hh.neighbors(bh)) ? Bh : []
-         },
-         Oh = {};
-       return bh.forEach((function(bh) {
-         if (!hh.hasNode(bh)) throw new Error("Graph does not have node: " + bh);
-         Vh = Nh(hh, bh, "post" === Bh, Oh, kh, xh, Vh)
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L629-L677` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L24-L25) · [Before (L629-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L629-L677)

```diff
-     function Nh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       return bh in xh || (xh[bh] = !0, Bh || (Oh = kh(Oh, bh)), Vh(bh).forEach((function(bh) {
-         Oh = Nh(hh, bh, Bh, xh, Vh, kh, Oh)
-       })), Bh && (Oh = kh(Oh, bh))), Oh
-     }
- 
-     function gh(hh, bh, Bh) {
-       return ah(hh, bh, Bh, (function(hh, bh) {
-         return hh.push(bh), hh
-       }), [])
-     }
- 
-     function Fh(hh, bh) {
-       return gh(hh, bh, "post")
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+     function gm() {
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L680-L713` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L28-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L28-L42) · [Before (L680-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L680-L713)

```diff
- 
-     function zh(hh, bh, Bh, xh) {
-       return function(hh, bh, Bh, xh) {
-         if (void 0 === Bh) return ih(hh, bh, Bh, xh);
-         let Vh = !1,
-           kh = hh.nodes();
-         for (let Oh = 0; Oh < kh.length; Oh++) {
-           let vh = kh[Oh];
-           if (void 0 === vh) continue;
-           let Zh = xh(vh);
-           for (let hh = 0; hh < Zh.length; hh++) {
-             let bh = Zh[hh];
-             if (!bh) continue;
-             let xh = bh.v === vh ? bh.v : bh.w;
-             Bh({
-               v: xh,
- ... (18 more removed lines; see GitHub link above)
+   },
+   8762: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       h: () => nm,
+       j: () => am,
+       l: () => Vm,
+       n: () => ym,
+       o: () => Xm,
+       q: () => Om,
+       r: () => cm,
+       v: () => Km,
+       x: () => em
+     });
+     const am = 5;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L716-L737` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L45) · [Before (L716-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L716-L737)

```diff
-       let bh = new ch({
-         multigraph: hh.isMultigraph()
-       }).setGraph(hh.graph());
-       return hh.nodes().forEach((Bh => {
-         hh.children(Bh).length || bh.setNode(Bh, hh.node(Bh))
-       })), hh.edges().forEach((Bh => {
-         bh.setEdge(Bh, hh.edge(Bh))
-       })), bh
-     }
- 
-     function eh(hh, bh) {
-       let Bh, xh, Vh = hh.x,
-         kh = hh.y,
-         Oh = bh.x - Vh,
-         vh = bh.y - kh,
-         Zh = hh.width / 2,
- ... (6 more removed lines; see GitHub link above)
+       return mm === am
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L741-L771` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L49) · [Before (L741-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L741-L771)

```diff
-       let bh = hb(Uh(hh) + 1).map((() => []));
-       return hh.nodes().forEach((Bh => {
-         let xh = hh.node(Bh),
-           Vh = xh.rank;
-         void 0 !== Vh && (bh[Vh] || (bh[Vh] = []), bh[Vh][xh.order] = Bh)
-       })), bh
-     }
- 
-     function yh(hh, bh, Bh, xh) {
-       let Vh = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (Vh.rank = Bh, Vh.order = xh), Dh(hh, "border", Vh, bh)
-     }
-     var Ph = 65535;
- ... (15 more removed lines; see GitHub link above)
+       return [...mm.features]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L775-L787` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L56-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L56-L63) · [Before (L775-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L775-L787)

```diff
-       let bh = hh.nodes().map((bh => {
-         let Bh = hh.node(bh).rank;
-         return void 0 === Bh ? Number.MIN_VALUE : Bh
-       }));
-       return rh(Math.max, bh)
-     }
- 
-     function Ah(hh, bh) {
-       let Bh = Date.now();
-       try {
-         return bh()
-       } finally {
-         console.log(hh + " time: " + (Date.now() - Bh) + "ms")
+       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
+       const xm = [];
+       for (const [Qm, am] of Object.entries(mm)) {
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         xm.push({
+           path: Qm,
+           source: am
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L797-L806` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L84-L85) · [Before (L797-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L797-L806)

```diff
-       return hh + "" + ++Eh
-     }
- 
-     function hb(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == bh && (bh = hh, hh = 0);
-       let xh = hh => hh < bh;
-       Bh < 0 && (xh = hh => bh < hh);
-       let Vh = [];
-       for (let kh = hh; xh(kh); kh += Bh) Vh.push(kh);
+       const xm = {};
+       for (const Qm of mm) xm[Qm.path] = Qm.source;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L811-L842` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L90) · [Before (L811-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L811-L842)

```diff
-       let Bh = {};
-       for (let xh of bh) void 0 !== hh[xh] && (Bh[xh] = hh[xh]);
-       return Bh
-     }
- 
-     function Bb(hh, bh) {
-       let Bh;
-       return Bh = "string" == typeof bh ? hh => hh[bh] : bh, Object.entries(hh).reduce(((hh, bh) => {
-         let [xh, Vh] = bh;
-         return hh[xh] = Bh(Vh, xh), hh
-       }), {})
-     }
-     var xb = "\0";
- 
-     function Vb(hh, bh, Bh) {
-       var xh, Vh, kh, Oh, vh, Zh;
- ... (16 more removed lines; see GitHub link above)
+       return mm < xm ? -1 : mm > xm ? 1 : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L847-L985` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L94-L97) · [Before (L847-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L847-L985)

```diff
-       hh._prev._next = hh._next, hh._next._prev = hh._prev, delete hh._next, delete hh._prev
-     }
- 
-     function vb(hh, bh) {
-       if ("_next" !== hh && "_prev" !== hh) return bh
-     }
-     var Zb = class {
-         constructor() {
-           Vh(this, "_sentinel");
-           let hh = {};
-           hh._next = hh._prev = hh, this._sentinel = hh
-         }
-         dequeue() {
-           let hh = this._sentinel,
-             bh = hh._prev;
-           if (bh !== hh) return Ob(bh), bh
- ... (123 more removed lines; see GitHub link above)
+       const xm = new TextEncoder;
+       let Qm = 0;
+       for (const {
+           source: am
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L987-L1044` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L99) · [Before (L987-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L987-L1044)

```diff
-         let vh = kh;
-         return bh && "function" == typeof bh.node && (vh = Oh), hh.sources().forEach(vh), hh.nodes().forEach(vh), Bh
-       }(hh, null != bh ? bh : null)).forEach((bh => {
-         let Bh = hh.edge(bh);
-         hh.removeEdge(bh), Bh.forwardName = bh.name, Bh.reversed = !0, hh.setEdge(bh.w, bh.v, Bh, uh("rev"))
-       }))
-     }
- 
-     function Hb(hh) {
-       hh.graph().dummyChains = [], hh.edges().forEach((bh => function(hh, bh) {
-         let Bh, xh, Vh, kh = bh.v,
-           Oh = hh.node(kh).rank,
-           vh = bh.w,
-           Zh = hh.node(vh).rank,
-           Rh = bh.name,
-           nh = hh.edge(bh),
- ... (42 more removed lines; see GitHub link above)
+         of mm) Qm += xm.encode(am).byteLength;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1075-L1122` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L104-L107) · [Before (L1075-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L1075-L1122)

```diff
-       hh = function(hh) {
-         let bh = (new ch).setGraph(hh.graph());
-         return hh.nodes().forEach((Bh => bh.setNode(Bh, hh.node(Bh)))), hh.edges().forEach((Bh => {
-           let xh = bh.edge(Bh.v, Bh.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             Vh = hh.edge(Bh);
-           bh.setEdge(Bh.v, Bh.w, {
-             weight: xh.weight + Vh.weight,
-             minlen: Math.max(xh.minlen, Vh.minlen)
-           })
-         })), bh
-       }(hh), tb(hh);
-       let bh, Bh, xh = Xb(hh);
-       for (pb(xh), Qb(xh, hh); bh = Ib(xh);) Bh = Jb(xh, hh, bh), Sb(xh, hh, bh, Bh)
- ... (32 more removed lines; see GitHub link above)
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1126-L1283` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L112-L119) · [Before (L1126-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L1126-L1283)

```diff
-       arguments.length < 2 && (bh = hh.nodes()[0]), db(hh, {}, 1, bh)
-     }
- 
-     function db(hh, bh, Bh, xh, Vh) {
-       let kh = Bh,
-         Oh = hh.node(xh);
-       bh[xh] = !0;
-       let vh = hh.neighbors(xh);
-       return vh && vh.forEach((Vh => {
-         Object.hasOwn(bh, Vh) || (Bh = db(hh, bh, Bh, Vh, xh))
-       })), Oh.low = kh, Oh.lim = Bh++, Vh ? Oh.parent = Vh : delete Oh.parent, Bh
-     }
- 
-     function Ib(hh) {
-       return hh.edges().find((bh => hh.edge(bh).cutvalue < 0))
-     }
- ... (142 more removed lines; see GitHub link above)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const am = new Map;
+       xm.forEach(((mm, xm) => {
+         let {
+           numAnimStates: Qm,
+           animStartIdx: Xm
+         } = mm;
+         for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1285-L1326` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L121-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L121-L132) · [Before (L1285-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L1285-L1326)

```diff
-       let Rh = yh(hh, "_bt"),
-         nh = yh(hh, "_bb"),
-         oh = hh.node(Oh);
-       hh.setParent(Rh, Oh), oh.borderTop = Rh, hh.setParent(nh, Oh), oh.borderBottom = nh, Zh.forEach((vh => {
-         var Zh;
-         zb(hh, bh, Bh, xh, Vh, kh, vh);
-         let oh = hh.node(vh),
-           Wh = oh.borderTop ? oh.borderTop : vh,
-           Th = oh.borderBottom ? oh.borderBottom : vh,
-           Hh = oh.borderTop ? xh : 2 * xh,
-           th = Wh !== Th ? 1 : Vh - (null != (Zh = kh[Oh]) ? Zh : 0) + 1;
-         hh.setEdge(Rh, Wh, {
-           weight: Hh,
-           minlen: th,
-           nestingEdge: !0
-         }), hh.setEdge(Th, nh, {
- ... (26 more removed lines; see GitHub link above)
+       const Xm = Object.entries(mm),
+         Om = new Map;
+       for (const [Vm, Dm] of Xm) {
+         const mm = bm.exec(Vm);
+         "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
+       }
+       const nm = mm => {
+           const xm = bm.exec(mm);
+           return xm && Om.has(xm[1]) ? {
+             root: xm[1],
+             rotation: Number(xm[2]) - 1
+           } : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1328-L1664` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L134-L137) · [Before (L1328-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L1328-L1664)

```diff
-         vh = Vh[bh][kh - 1],
-         Zh = Dh(hh, "border", Oh, Bh);
-       Vh[bh][kh] = Zh, hh.setParent(Zh, xh), vh && hh.setEdge(vh, Zh, {
-         weight: 1
-       })
-     }
- 
-     function jb(hh) {
-       var bh;
-       let Bh = null == (bh = hh.graph().rankdir) ? void 0 : bh.toLowerCase();
-       ("bt" === Bh || "rl" === Bh) && function(hh) {
-         hh.nodes().forEach((bh => yb(hh.node(bh)))), hh.edges().forEach((bh => {
-           var Bh;
-           let xh = hh.edge(bh);
-           null == (Bh = xh.points) || Bh.forEach(yb), Object.hasOwn(xh, "y") && yb(xh)
-         }))
- ... (321 more removed lines; see GitHub link above)
+         gm = new Set(Xm.map((mm => {
+           let [xm] = mm;
+           return nm(xm)?.root ?? xm
+         }))),
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1666-L2077` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L139-L141) · [Before (L1666-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L1666-L2077)

```diff
-           xh.has(hh) || xh.set(hh, []), xh.get(hh).push(bh)
-         };
-       for (let kh of hh.nodes()) {
-         let bh = hh.node(kh);
-         if ("number" == typeof bh.rank && Vh(bh.rank, kh), "number" == typeof bh.minRank && "number" == typeof bh.maxRank)
-           for (let hh = bh.minRank; hh <= bh.maxRank; hh++) hh !== bh.rank && Vh(hh, kh)
-       }
-       return bh.map((function(bh) {
-         return bB(hh, bh, Bh, xh.get(bh) || [])
-       }))
-     }
- 
-     function VB(hh, bh, Bh, xh) {
-       let Vh = !0,
-         kh = new ch;
-       hh.forEach((function(hh) {
- ... (396 more removed lines; see GitHub link above)
+           const am = mm.replace(/_?0$/, "");
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+         },
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2079-L2083` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L143-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L143-L154) · [Before (L2079-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L2079-L2083)

```diff
-       Vh.forEach((bh => {
-         let Bh = hh.node(bh);
-         Bh && Bh.rankdir && kh[bh] && vh.set(bh, (hh.children(bh) || []).filter((hh => hh !== bh)))
-       }));
-       let Zh = new Set([...vh.values()].flat()),
+       for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
+       const Km = Xm.reduce(((mm, xm) => {
+           let [, Qm] = xm;
+           return Math.max(mm, Qm + 1)
+         }), 0),
+         ym = Array.from({
+           length: Km
+         }, ((mm, xm) => ({
+           id: xm + 1,
+           rotation: 0
+         }))),
+         em = new Map,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2085-L2177` → after: `L156-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L156-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L156-L180) · [Before (L2085-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L2085-L2177)

```diff
-       vh.forEach(((bh, Bh) => {
-         Zh.has(Bh) || Rh.set(Bh, (bh => {
-           let Bh = [],
-             xh = (hh.children(bh) || []).filter((hh => hh !== bh));
-           for (; xh.length > 0;) {
-             let bh = xh.shift();
-             Bh.push(bh), (hh.children(bh) || []).filter((hh => hh !== bh)).forEach((hh => xh.push(hh)))
-           }
-           return Bh
-         })(Bh))
-       }));
-       let nh = new Set([...Rh.values()].flat()),
-         oh = hh => {
-           for (let [bh, Bh] of Rh)
-             if (Bh.includes(hh)) return bh;
-           return hh
- ... (77 more removed lines; see GitHub link above)
+       for (const [bm, Vm] of Xm) {
+         const mm = nm(bm),
+           xm = am.get(Vm);
+         if (void 0 !== xm) {
+           const Qm = cm.get(xm);
+           Fm.set(bm, {
+             name: bm,
+             texture: Qm,
+             kind: "frame"
+           }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
+             name: mm.root,
+             texture: Qm,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2179-L2488` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L182-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L182-L203) · [Before (L2179-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L2179-L2488)

```diff
-             node: xh,
-             parent: Vh
-           } = bh;
-           hh.setNode(Bh, xh), void 0 !== Vh && hh.setParent(Bh, Vh)
-         })), Oh.forEach((bh => {
-           let {
-             edge: Bh,
-             label: xh
-           } = bh;
-           hh.setEdge(Bh, xh)
-         })), xh.nodes().forEach((bh => {
-           if (bh === Bh) return;
-           let Vh = xh.node(bh),
-             kh = hh.node(bh);
-           kh && Vh && "number" == typeof Vh.x && "number" == typeof Vh.y && (kh.x = nh + (Vh.x - Wh), kh.y = oh + (Vh.y - Th))
-         })), delete Rh._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: mm.rotation
+           }, em.set(Qm, xm), Fm.set(bm, {
+             name: bm,
+             texture: Qm,
+             kind: "rotation"
+           })
+         } else em.set(Qm, Vm + 1)
+       }
+       for (const bm of em.keys()) Fm.delete(bm);
+       for (const [bm, Vm] of Qm) {
+         const mm = em.get(Vm);
+         void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
+       }
+       return {
+         named: [...em].sort(((mm, xm) => {
+           let [Qm] = mm, [am] = xm;
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L2490-L2493` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/168.js#L205-L207) · [Before (L2490-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/168.js#L2490-L2493)

```diff
-         }))
-       }(hh))), {
-         graph: hh,
-         rawNodes: Rh
+         })),
+         aliases: [...Fm.values()],
+         layers: ym
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L112` → after: `L5-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L5-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L5-L102) · [Before (L4-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L112)

```diff
-     10110: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         A: () => th,
-         C: () => Jh,
-         e: () => gh,
-         h: () => Rh,
-         k: () => Wh,
-         n: () => Lh,
-         r: () => ch,
-         t: () => Xh,
-         u: () => oh,
-         x: () => Zh
-       });
-       var xh = Bh(10073),
-         Vh = Bh(10112);
-       const kh = {
- ... (93 more removed lines; see GitHub link above)
+   10150: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Graph: () => pm,
+       debug: () => sQ,
+       default: () => fQ,
+       graphlib: () => Om,
+       layout: () => FQ,
+       util: () => GQ,
+       version: () => nx
+     });
+     var am = Object.defineProperty,
+       Xm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? am(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+ ... (82 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L114-L119` → after: `L104-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L104-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L104-L141) · [Before (L114-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L114-L119)

```diff
-           if (!Oh.has(bh)) continue;
-           const lh = Wh.flatMap((hh => {
-               const bh = Rh(hh, th);
-               return null === bh ? [] : [bh]
-             })),
-             Ch = 0 === lh.length ? void 0 : (null !== (fh = Bh.calls) && void 0 !== fh ? fh : []).find((hh => hh.name === bh && (0, Vh.h)(hh.where) === Hh && hh.strings.join("\n") === lh.join("\n") && (void 0 === hh.line || oh(Wh[0], hh.line, Hh, Bh)) && (nh || void 0 === hh.line … [truncated]
+           return this.setNode(mm), this._removeFromParentsChildList(mm), this._parent[mm] = xm, this._children[xm][mm] = !0, this
+         }
+         parent(mm) {
+           if (this._isCompound) {
+             let xm = this._parent[mm];
+             if ("\0" !== xm) return xm
+           }
+         }
+         children() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let xm = this._children[mm];
+             if (xm) return Object.keys(xm)
+           } else {
+             if ("\0" === mm) return this.nodes();
+             if (this.hasNode(mm)) return []
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L121-L124` → after: `L143-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L143-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L143-L218) · [Before (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L121-L124)

```diff
-           if (void 0 !== Ch) return {
-             where: Ch.where,
-             line: null !== (mh = Ch.line) && void 0 !== mh ? mh : null,
-             text: Ch.strings.join(", ")
+           let Qm;
+           return Qm = this.isDirected() ? this.successors(mm) : this.neighbors(mm), 0 === (null != (xm = null == Qm ? void 0 : Qm.length) ? xm : 0)
+         }
+         filterNodes(mm) {
+           let xm = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           xm.setGraph(this.graph()), Object.entries(this._nodes).forEach((Qm => {
+             let [am, Xm] = Qm;
+             mm(am) && xm.setNode(am, Xm)
+           })), Object.values(this._edgeObjs).forEach((mm => {
+             xm.hasNode(mm.v) && xm.hasNode(mm.w) && xm.setEdge(mm, this.edge(mm))
+           }));
+           let Qm = {},
+ ... (60 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L127` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L242-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L242-L257) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L127)

```diff
-         return null
+       };
+ 
+     function cm(mm, xm) {
+       mm[xm] ? mm[xm]++ : mm[xm] = 1
+     }
+ 
+     function Km(mm, xm) {
+       void 0 !== mm[xm] && !--mm[xm] && delete mm[xm]
+     }
+ 
+     function ym(mm, xm, Qm, am) {
+       let Xm = "" + xm,
+         Om = "" + Qm;
+       if (!mm && Xm > Om) {
+         let mm = Xm;
+         Xm = Om, Om = mm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L129-L130` → after: `L259-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L259-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L259-L379) · [Before (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L129-L130)

```diff
-       const Th = /^\s*api\.\w+\s*\(/,
-         Hh = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+       return Xm + "\x01" + Om + "\x01" + (void 0 === am ? "\0" : am)
+     }
+ 
+     function em(mm, xm) {
+       return ym(mm, xm.v, xm.w, xm.name)
+     }
+ 
+     function Fm(mm) {
+       let xm = {
+           options: {
+             directed: mm.isDirected(),
+             multigraph: mm.isMultigraph(),
+             compound: mm.isCompound()
+           },
+           nodes: bm(mm),
+           edges: Vm(mm)
+ ... (105 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L152` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L381-L383) · [Before (L132-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L132-L152)

```diff
-       function th(hh, bh, Bh) {
-         if (null === hh || hh.length > xh.r) return null;
-         const Vh = hh.split("\n"),
-           kh = [],
-           Oh = [];
-         let vh = "";
-         for (const xh of Vh) {
-           const hh = fh(xh) && !Kh(vh) ? Wh(xh, bh, Bh) : null;
-           null !== hh && mh(xh, hh, Bh) ? kh.push({
-             line: xh.trim(),
-             done: hh
-           }) : Oh.push(xh), "" === xh.trim() || /^\s*\/\//.test(xh) || (vh = xh)
-         }
-         const Zh = Oh.join("\n").trim(),
-           Rh = Zh.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           nh = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Rh);
- ... (5 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let xm, Qm = {},
+         am = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L155-L158` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L386-L387) · [Before (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L155-L158)

```diff
-         const bh = Th.exec(hh);
-         if (null === bh) return !1;
-         const Bh = Xh(hh, bh[0].length);
-         return null !== Bh && /^\s*;?\s*(?:\/\/.*)?$/.test(hh.slice(Bh + 1))
+         var Om, nm;
+         am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L160-L171` → after: `L389-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L389-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L389-L423) · [Before (L160-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L160-L171)

```diff
- 
-       function Xh(hh, bh) {
-         let Bh = 0,
-           xh = null;
-         for (let Vh = bh; Vh < hh.length; Vh++) {
-           const bh = hh[Vh];
-           if (null !== xh) "\\" === bh ? Vh++ : bh === xh && (xh = null);
-           else if ('"' === bh || "'" === bh || "`" === bh) xh = bh;
-           else if ("([{".includes(bh)) Bh++;
-           else if (")]}".includes(bh)) {
-             if (0 === Bh) return Vh;
-             Bh--
+       return mm.nodes().forEach((function(mm) {
+         xm = [], Xm(mm), xm.length && am.push(xm)
+       })), am
+     }
+     var Am = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((mm => mm.key))
+         }
+         has(mm) {
+           return mm in this._keyIndices
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L174-L198` → after: `L427-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L427-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L427-L473) · [Before (L174-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L174-L198)

```diff
-         return null
-       }
- 
-       function Kh(hh) {
-         const bh = hh.replace(/\/\/.*$/, "").trim();
-         return Hh.test(bh) && !/[{;]$/.test(bh)
-       }
- 
-       function mh(hh, bh, Bh) {
-         var xh, Vh;
-         if (!Oh.has(null !== (xh = Fh(hh)) && void 0 !== xh ? xh : "") || null === bh.line) return !0;
-         const kh = nh(hh),
-           vh = Dh(null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.constants) && void 0 !== Vh ? Vh : []);
-         return null !== kh && wh(kh, bh.line, vh)
-       }
- 
- ... (9 more removed lines; see GitHub link above)
+         removeMin() {
+           if (0 === this.size()) throw new Error("Queue underflow");
+           this._swap(0, this._arr.length - 1);
+           let mm = this._arr.pop();
+           return delete this._keyIndices[mm.key], this._heapify(0), mm.key
+         }
+         decrease(mm, xm) {
+           let Qm = this._keyIndices[mm];
+           if (void 0 === Qm) throw new Error(`Key not found: ${mm}`);
+           let am = this._arr[Qm].priority;
+           if (xm > am) throw new Error(`New priority is greater than current priority. Key: ${mm} Old: ${am} New: ${xm}`);
+           this._arr[Qm].priority = xm, this._decrease(Qm)
+         }
+         _heapify(mm) {
+           let xm = this._arr,
+             Qm = 2 * mm,
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L200-L205` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L475-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L475-L485) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L200-L205)

```diff
-         for (let nh = 1; nh < Math.max(hh.length, Oh.length); nh++) {
-           var oh, Wh;
-           const bh = null !== (oh = hh[nh]) && void 0 !== oh ? oh : vh[nh],
-             xh = null !== (Wh = Oh[nh]) && void 0 !== Wh ? Wh : vh[nh];
-           if (void 0 === bh || void 0 === xh) return !1;
-           if ((!kh || null === Rh(bh, Bh)) && Zh(bh) !== Zh(xh)) return !1
+         for (mm.nodes().forEach((function(mm) {
+             let Qm = mm === xm ? 0 : Number.POSITIVE_INFINITY;
+             nm[mm] = {
+               distance: Qm,
+               predecessor: ""
+             }, gm.add(mm, Qm)
+           })); gm.size() > 0;) {
+           Xm = gm.removeMin();
+           let mm = nm[Xm];
+           if (!mm || mm.distance === Number.POSITIVE_INFINITY) break;
+           Om = mm, am(Xm).forEach(Ym)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L207-L252` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L487-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L487-L504) · [Before (L207-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L207-L252)

```diff
-         return !0
-       }
-       const lh = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         Ch = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         ih = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         Yh = /`([^`\n]+)`/g,
-         Qh = 1e3;
- 
-       function Lh(hh, bh) {
-         if (null === bh || void 0 === bh || hh.length > Qh || !hh.includes("api.")) return null;
-         const Bh = new Set([...hh.matchAll(Vh.d)].map((hh => {
- ... (30 more removed lines; see GitHub link above)
+         return nm
+       }(mm, String(xm), Qm || Zm, am || function(xm) {
+         var Qm;
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+ 
+     function om(mm, xm, Qm) {
+       return mm.nodes().reduce((function(am, Xm) {
+         return am[Xm] = km(mm, Xm, xm, Qm), am
+       }), {})
+     }
+ 
+     function Sm(mm) {
+       let xm = 0,
+         Qm = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L255-L278` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L507-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L507-L530) · [Before (L255-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L255-L278)

```diff
-         var bh, Bh;
-         if (null === hh || void 0 === hh) return null;
-         const xh = (null !== (bh = hh.calls) && void 0 !== bh ? bh : []).flatMap((hh => {
-             let {
-               name: bh,
-               strings: Bh,
-               where: xh
-             } = hh;
-             return "onPlayerJoin" !== (0, Vh.h)(xh) || void 0 === Bh[0] ? [] : "giveItem" === bh ? [Bh[0]] : "applyEffect" === bh ? [`the ${Bh[0]} effect`] : []
-           })),
-           kh = (null !== (Bh = hh.messages) && void 0 !== Bh ? Bh : []).filter((hh => {
-             let {
-               where: bh
-             } = hh;
-             return "onPlayerJoin" === (0, Vh.h)(bh)
-           })).slice(0, dh).map((hh => {
- ... (8 more removed lines; see GitHub link above)
+         var gm;
+         let Ym = am[nm] = {
+           onStack: !0,
+           lowlink: xm,
+           index: xm++
+         };
+         if (Qm.push(nm), null == (gm = mm.successors(nm)) || gm.forEach((function(mm) {
+             if (mm in am) {
+               let xm = am[mm];
+               null != xm && xm.onStack && (Ym.lowlink = Math.min(Ym.lowlink, xm.index))
+             } else {
+               Om(mm);
+               let xm = am[mm];
+               xm && (Ym.lowlink = Math.min(Ym.lowlink, xm.lowlink))
+             }
+           })), Ym.lowlink === Ym.index) {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L281` → after: `L537-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L537-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L537-L583) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L281)

```diff
-       function Sh(hh) {
+     function Tm(mm) {
+       return Sm(mm).filter((function(xm) {
+         var Qm;
+         let am = xm[0];
+         return !!am && (xm.length > 1 || 1 === xm.length && (null != (Qm = mm.outEdges(am, am)) ? Qm : []).length > 0)
+       }))
+     }
+     var rm = () => 1;
+ 
+     function dm(mm, xm, Qm) {
+       return function(mm, xm, Qm) {
+         let am = {},
+           Xm = mm.nodes();
+         return Xm.forEach((function(mm) {
+           let Om = {};
+           am[mm] = Om, Om[mm] = {
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L283` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L585-L590) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L283)

```diff
-         return hh.length <= 1 ? null !== (bh = hh[0]) && void 0 !== bh ? bh : "" : `${hh.slice(0,-1).join(", ")} and ${hh[hh.length-1]}`
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var sm = class extends Error {
+       constructor(mm) {
+         super(mm), this.name = "CycleException"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L285` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L592) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L285)

```diff
-       const ah = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+     };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L287-L288` → after: `L594-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L594-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L594-L611) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L287-L288)

```diff
-       function Nh(hh) {
-         return new Set(hh.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((hh => "" === hh || ah.has(hh) ? [] : /^(?:minutes?|mins?)$/.test(hh) ? ["min"] : /^(?:seconds?|secs?)$/.test(hh) ? ["sec"] : [hh.length > 3 && hh … [truncated]
+     function Gm(mm) {
+       let xm = {},
+         Qm = {},
+         am = [];
+       if (mm.sinks().forEach((function Xm(Om) {
+           var nm;
+           if (Om in Qm) throw new sm;
+           Om in xm || (Qm[Om] = !0, xm[Om] = !0, null == (nm = mm.predecessors(Om)) || nm.forEach(Xm), delete Qm[Om], am.push(Om))
+         })), Object.keys(xm).length !== mm.nodeCount()) throw new sm;
+       return am
+     }
+ 
+     function fm(mm) {
+       try {
+         Gm(mm)
+       } catch (xm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L291-L296` → after: `L616-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L616-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L616-L653) · [Before (L291-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L291-L296)

```diff
-       function gh(hh, bh) {
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const xh = Nh(hh),
-           Vh = Nh(bh);
-         return xh.size >= 2 && xh.size >= Bh * Vh.size && [...xh].every((hh => Vh.has(hh)))
-       }
+     function hm(mm, xm, Qm, am, Xm) {
+       Array.isArray(xm) || (xm = [xm]);
+       let Om = xm => {
+           var Qm;
+           return null != (Qm = mm.isDirected() ? mm.successors(xm) : mm.neighbors(xm)) ? Qm : []
+         },
+         nm = {};
+       return xm.forEach((function(xm) {
+         if (!mm.hasNode(xm)) throw new Error("Graph does not have node: " + xm);
+         Xm = Um(mm, xm, "post" === Qm, nm, Om, am, Xm)
+       })), Xm
+     }
+ 
+     function Um(mm, xm, Qm, am, Xm, Om, nm) {
+       return xm in am || (am[xm] = !0, Qm || (nm = Om(nm, xm)), Xm(xm).forEach((function(xm) {
+         nm = Um(mm, xm, Qm, am, Xm, Om, nm)
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L299-L300` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L656-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L656-L661) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L299-L300)

```diff
-         var bh, Bh;
-         return void 0 === hh ? null : null !== (bh = null === (Bh = /\bapi\.(\w+)/.exec(hh)) || void 0 === Bh ? void 0 : Bh[1]) && void 0 !== bh ? bh : null
+         let Qm = mm.v === am ? mm.w : mm.v,
+           Xm = nm.priority(Qm);
+         if (void 0 !== Xm) {
+           let gm = xm(mm);
+           gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L302-L320` → after: `L663-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L663-L674) · [Before (L302-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L302-L320)

```diff
-       const sh = .7,
-         qh = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         zh = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function ch(hh, bh, Bh, Oh, nh) {
-         var oh, Th;
-         if (null === hh || null === bh || null === nh || void 0 === nh || hh.length > xh.r) return null;
-         const Hh = (null !== (oh = nh.messages) && void 0 !== oh ? oh : []).filter((hh => !hh.text.includes("\u2026"))),
-           th = Dh(nh.constants),
-           fh = [];
-         for (const xh of hh.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const bh = xh[1],
-             Bh = Object.hasOwn(kh, bh) ? kh[bh] : void 0,
-             Vh = void 0 === Bh ? null : Zh(hh, xh.index + xh[0].length),
-             Oh = null === Vh || void 0 === Bh ? null : Rh(Vh[Bh], th);
-           null !== Oh && fh.push({
- ... (3 more removed lines; see GitHub link above)
+       if (0 === mm.nodeCount()) return Xm;
+       mm.nodes().forEach((function(mm) {
+         nm.add(mm, Number.POSITIVE_INFINITY), Xm.setNode(mm)
+       }));
+       let cm = mm.nodes()[0];
+       void 0 !== cm && nm.decrease(cm, 0);
+       let Km = !1;
+       for (; nm.size() > 0;) {
+         if (am = nm.removeMin(), am in Om) Xm.setEdge(am, Om[am]);
+         else {
+           if (Km) throw new Error("Input graph is not connected: " + mm);
+           Km = !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L322-L357` → after: `L676-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L676-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L676-L697) · [Before (L322-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L322-L357)

```diff
-         if (/\breplace\b/i.test(bh)) {
-           var Xh, Kh, mh;
-           const hh = null === (Xh = /`([^`\n]+)`/.exec(bh)) || void 0 === Xh || null === (Kh = Xh[1]) || void 0 === Kh ? void 0 : Kh.replace(/\s+/g, " ").trim(),
-             Bh = void 0 === hh ? void 0 : Hh.find((bh => void 0 !== bh.line && bh.line.replace(/\s+/g, " ").trim() === hh));
-           return void 0 !== Bh && 1 === fh.length && Fh(Bh.line) === fh[0].name && gh(fh[0].text, Bh.text, sh) && vh(fh[0].text) !== vh(Bh.text) ? {
-             kind: "sameWords",
-             where: Bh.where,
-             line: null !== (mh = Bh.line) && void 0 !== mh ? mh : null,
-             text: Bh.text
-           } : null
-         }
-         const wh = new Set(nh.callbacks.map((hh => {
-             let {
-               name: bh
-             } = hh;
-             return bh
- ... (20 more removed lines; see GitHub link above)
+         null == (Qm = mm.nodeEdges(am)) || Qm.forEach(gm)
+       }
+       return Xm
+     }
+ 
+     function Bm(mm, xm, Qm, am) {
+       return function(mm, xm, Qm, am) {
+         if (void 0 === Qm) return km(mm, xm, Qm, am);
+         let Xm = !1,
+           Om = mm.nodes();
+         for (let nm = 0; nm < Om.length; nm++) {
+           let gm = Om[nm];
+           if (void 0 === gm) continue;
+           let Ym = am(gm);
+           for (let mm = 0; mm < Ym.length; mm++) {
+             let xm = Ym[mm];
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L360-L361` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L701-L702) · [Before (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L360-L361)

```diff
-         const Qh = ih.find((hh => void 0 !== hh.line && /\bapi\.sendMessage\b/.test(hh.line))),
-           Lh = qh.test(`${null!==Bh&&void 0!==Bh?Bh:""}\n${Oh}`);
+         return km(mm, xm, Qm, am)
+       }(mm, xm, Qm, null != am ? am : xm => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L363-L393` → after: `L704-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L704-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L704-L736) · [Before (L363-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L363-L393)

```diff
-         if ("onPlayerJoin" === Ch && void 0 !== Qh && Lh && fh.some((hh => {
-             let {
-               name: bh
-             } = hh;
-             return "sendMessage" === bh
-           }))) return {
-           kind: "secondMessage",
-           where: Qh.where,
-           line: null !== (ph = Qh.line) && void 0 !== ph ? ph : null,
-           text: Qh.text
-         };
-         const dh = (null !== (Th = nh.calls) && void 0 !== Th ? Th : []).filter((hh => "giveItem" === hh.name && (0, Vh.h)(hh.where) === Ch && void 0 !== hh.strings[0]));
-         return zh.test(null !== Bh && void 0 !== Bh ? Bh : "") && hh.split("\n").some((hh => /\bapi\.giveItem\s*\(/.test(hh) && null !== Wh(hh, bh, nh, !0))) && dh.length > 0 ? {
-           kind: "gives",
-           where: Ch,
-           items: [...new Set(dh.map((hh => hh.strings[0])))]
- ... (15 more removed lines; see GitHub link above)
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var pm = Ym;
+ 
+     function lm(mm, xm, Qm, am) {
+       let Xm = am;
+       for (; mm.hasNode(Xm);) Xm = mx(am);
+       return Qm.dummy = xm, mm.setNode(Xm, Qm), Xm
+     }
+ 
+     function Mm(mm) {
+       let xm = new pm({
+         multigraph: mm.isMultigraph()
+       }).setGraph(mm.graph());
+       return mm.nodes().forEach((Qm => {
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L395-L408` → after: `L738-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L738-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L738-L769) · [Before (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L395-L408)

```diff
-     },
-     10112: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         b: () => Vh,
-         d: () => xh,
-         h: () => kh,
-         l: () => Oh,
-         n: () => vh
-       });
-       const xh = /\b(?:on[A-Z]\w*|tick)\b/g,
-         Vh = /tick|loop|update/i;
- 
-       function kh(hh) {
-         return hh.split(" > ")[0].trim()
+     }
+ 
+     function Wm(mm) {
+       let xm = xx(Lm(mm) + 1).map((() => []));
+       return mm.nodes().forEach((Qm => {
+         let am = mm.node(Qm),
+           Xm = am.rank;
+         void 0 !== Xm && (xm[Xm] || (xm[Xm] = []), xm[Xm][am.order] = Qm)
+       })), xm
+     }
+ 
+     function jm(mm, xm, Qm, am) {
+       let Xm = {
+         width: 0,
+         height: 0
+       };
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L410-L412` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L771-L787) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L410-L412)

```diff
- 
-       function Oh(hh) {
-         return hh.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((hh => hh.split(">").map((hh => hh.trim()))))
+       return mm(...xm)
+     }
+ 
+     function Lm(mm) {
+       let xm = mm.nodes().map((xm => {
+         let Qm = mm.node(xm).rank;
+         return void 0 === Qm ? Number.MIN_VALUE : Qm
+       }));
+       return zm(Math.max, xm)
+     }
+ 
+     function Cm(mm, xm) {
+       let Qm = Date.now();
+       try {
+         return xm()
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L414-L415` → after: `L789-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L789-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L789-L913) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L414-L415)

```diff
- 
-       function vh(hh) {
+     }
+ 
+     function Rm(mm, xm) {
+       return xm()
+     }
+     var Hm = 0;
+ 
+     function mx(mm) {
+       return mm + "" + ++Hm
+     }
+ 
+     function xx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == xm && (xm = mm, mm = 0);
+       let am = mm => mm < xm;
+       Qm < 0 && (am = mm => xm < mm);
+ ... (109 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L417-L443` → after: `L915-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L915-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L915-L960) · [Before (L417-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L417-L443)

```diff
-         const Bh = hh.trim(),
-           xh = null === (bh = /^\((.*)\)$/.exec(Bh)) || void 0 === bh ? void 0 : bh[1];
-         if (void 0 === xh) return Bh;
-         let Vh = 0;
-         for (const kh of xh)
-           if (Vh += "(" === kh ? 1 : ")" === kh ? -1 : 0, Vh < 0) return Bh;
-         return xh.trim()
-       }
-     },
-     10104: (hh, bh, Bh) => {
-       Bh.d(bh, {
-         e: () => Qh,
-         h: () => Lh
-       });
-       var xh = Bh(10073),
-         Vh = Bh(8471);
- ... (11 more removed lines; see GitHub link above)
+         let Xm, Om = [],
+           nm = xm[xm.length - 1],
+           gm = xm[0];
+         for (; mm.nodeCount();) {
+           for (; Xm = gm.dequeue();) yx(mm, xm, Qm, Xm);
+           for (; Xm = nm.dequeue();) yx(mm, xm, Qm, Xm);
+           if (mm.nodeCount())
+             for (let nm = xm.length - 2; nm > 0; --nm)
+               if (Xm = null == (am = xm[nm]) ? void 0 : am.dequeue(), Xm) {
+                 Om = Om.concat(yx(mm, xm, Qm, Xm, !0) || []);
+                 break
+               }
+         }
+         return Om
+       }(Qm.graph, Qm.buckets, Qm.zeroIdx).flatMap((xm => mm.outEdges(xm.v, xm.w) || []))
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L445-L460` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L962-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L962-L965) · [Before (L445-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L445-L460)

```diff
-       function Th(hh, bh, Bh) {
-         let xh = 0,
-           Vh = bh;
-         for (; Vh >= 0 && Vh < hh.length; Vh += Bh) {
-           const bh = hh[Vh],
-             kh = 1 === Bh ? ")]}" : "([{";
-           if ((1 === Bh ? "([{" : ")]}").includes(bh)) xh++;
-           else if (kh.includes(bh)) {
-             if (0 === xh) break;
-             xh--
-           } else if (0 === xh) {
-             const xh = 1 === Bh ? hh.slice(Vh, Vh + 2) : hh.slice(Vh - 1, Vh + 1),
-               kh = ">" === bh && "=" === hh[Vh - 1];
-             if ("&&" === xh || "||" === xh || "?:,;".includes(bh) || "=" === bh && "<=" !== xh && ">=" !== xh || kh) break;
-             if ("!" === bh && -1 === Bh && "=" !== hh[Vh + 1]) return null
-           }
+         function Om(xm) {
+           Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
+             Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
+           })), delete am[xm])
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L479-L481` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L968-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L968-L973) · [Before (L479-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L479-L481)

```diff
-       function Kh(hh) {
-         return hh.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
+         function nm(Om) {
+           var gm;
+           Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
+             var gm, Ym;
+             Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
+               let am = new Set;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L483-L491` → after: `L975-L1190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L975-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L975-L1190) · [Before (L483-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L483-L491)

```diff
-       function mh(hh) {
-         const bh = Kh(hh);
-         return /^(?:cost|price)$/.test(bh.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(bh[0]) || /^(?:needed|required)$/.test(bh.at(-1)) ? {
-           bigger: "bigger = players need more",
-           smaller: "smaller = players need less"
-         } : null
+               function Xm(xm) {
+                 var Om;
+                 if (mm.sources().includes(xm)) return !0;
+                 am.add(xm);
+                 for (let nm of null != (Om = mm.inEdges(xm)) ? Om : [])
+                   if ((nm.v !== Qm.v || nm.w !== Qm.w) && !am.has(nm.v) && Xm(nm.v)) return !0;
+                 return !1
+               }
+               return Xm(xm)
+             }(mm, Xm.w, Xm) ? Qm.push(Xm) : nm(Xm.w)
+           })), delete am[Om])
+         }
+         let gm = Om;
+         return xm && "function" == typeof xm.node && (gm = nm), mm.sources().forEach(gm), mm.nodes().forEach(gm), Qm
+       }(mm, null != xm ? xm : null)).forEach((xm => {
+         let Qm = mm.edge(xm);
+ ... (200 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L493-L507` → after: `L1192-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1192-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/169.js#L1192-L1216) · [Before (L493-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/169.js#L493-L507)

```diff
-       const wh = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const lh = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         Ch = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function ih(hh, bh, Bh) {
-         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Oh = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (bh.length > nh) return null;
-         if (xh) return {
-           hint: `a bigger ${hh} makes \`${bh}\` true later, so it lasts longer`,
-           ...Hh
-         };
-         const vh = `a bigger ${hh} makes \`${bh}\` true ${Bh?"more":"less"} often`,
+     };
+     var Nx = Vx;
+ 
+     function wx(mm) {
+       kx(mm)
+     }
+     var Ix = function(mm) {
+       let xm = function(mm) {
+           let xm = {},
+             Qm = 0;
+ 
+           function am(Xm) {
+             let Om = Qm;
+             mm.children(Xm).forEach(am), xm[Xm] = {
+               low: Om,
+               lim: Qm++
+ ... (9 more added lines; see GitHub link above)
```
