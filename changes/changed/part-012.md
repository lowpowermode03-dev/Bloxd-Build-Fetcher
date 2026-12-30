# Changed — Bundle Modifications Report (Part 012 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `12 / 182` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 57. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20273-L20284` → after: `L676-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L676-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L676-L751) · [Before (L20273-L20284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20273-L20284)

```diff
-     Um.d(Hm, {
-       d: () => dm
-     })
-   },
-   9886: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Lm
-     });
-     const dm = Math.PI,
-       xm = 2 * dm,
-       Am = 1e-6,
-       Dm = xm - Am;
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

#### 58. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L753-L792) · [Before (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20286-L20296)

```diff
-     function Bm(mm) {
-       this._ += mm[0];
-       for (let Hm = 1, Um = mm.length; Hm < Um; ++Hm) this._ += arguments[Hm] + mm[Hm]
-     }
-     class Pm {
-       constructor(mm) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == mm ? Bm : function(mm) {
-           let Hm = Math.floor(mm);
-           if (!(Hm >= 0)) throw new Error(`invalid digits: ${mm}`);
-           if (Hm > 15) return Bm;
-           const Um = 10 ** Hm;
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

#### 59. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L794-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L794-L835) · [Before (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20298-L20299)

```diff
-             this._ += mm[0];
-             for (let Hm = 1, dm = mm.length; Hm < dm; ++Hm) this._ += Math.round(arguments[Hm] * Um) / Um + mm[Hm]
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

#### 60. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L837-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20301-L20372)

```diff
-         }(mm)
-       }
-       moveTo(mm, Hm) {
-         this._append`M${this._x0=this._x1=+mm},${this._y0=this._y1=+Hm}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(mm, Hm) {
-         this._append`L${this._x1=+mm},${this._y1=+Hm}`
-       }
-       quadraticCurveTo(mm, Hm, Um, dm) {
-         this._append`Q${+mm},${+Hm},${this._x1=+Um},${this._y1=+dm}`
-       }
-       bezierCurveTo(mm, Hm, Um, dm, xm, Am) {
-         this._append`C${+mm},${+Hm},${+Um},${+dm},${this._x1=+xm},${this._y1=+Am}`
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

#### 61. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/156.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/156.js#L20384-L20388)

```diff
-       if (!mm) {
-         if (dm) throw new Error(xm);
-         var Um = "function" === typeof Hm ? Hm() : Hm,
-           Am = Um ? "".concat(xm, ": ").concat(Um) : xm;
-         throw new Error(Am)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157, 714];
+ export const ids = [157];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L5-L15878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L5-L15878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L5-L15878) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   11033: (mm, Hm, Um) => {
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

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6` → after: `L15880-L19365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15880-L19365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L15880-L19365) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L6)

```diff
-       default: () => am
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
+ ... (3470 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8` → after: `L19367-L19373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19367-L19373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19367-L19373) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(8907),
+       Xm = Qm.n(am),
+       Om = Qm(8920),
+       nm = Qm.n(Om),
+       gm = Qm(8928),
+       Ym = Qm.n(gm),
+       cm = Qm(8925),
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10-L17` → after: `L19375-L19426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19375-L19426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19375-L19426) · [Before (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L10-L17)

```diff
-       Am = Um(7897),
-       Dm = Um(1997),
-       Bm = Um(1946),
-       Pm = Um(1471),
-       Lm = Um(11042),
-       Fm = Um(7951),
-       hm = Um(11010),
-       bm = Um(1361);
+       ym = Qm(9162),
+       em = Qm.n(ym),
+       Fm = function(mm) {
+         return 0 === mm ? 0 : mm > 0 ? 1 : -1
+       },
+       bm = function(mm) {
+         return Xm()(mm) && mm.indexOf("%") === mm.length - 1
+       },
+       Vm = function(mm) {
+         return Km()(mm) && !nm()(mm)
+       },
+       Dm = function(mm) {
+         return em()(mm)
+       },
+       um = function(mm) {
+         return Vm(mm) || Xm()(mm)
+ ... (36 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19-L42` → after: `L19428-L19533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19428-L19533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19428-L19533) · [Before (L19-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L19-L42)

```diff
-     function am() {
-       const {
-         t: mm
-       } = (0, Pm.I)(), Hm = (0, Dm.useNavigatePreserveSearch)(), {
-         label: Um,
-         goBack: dm
-       } = (0, Fm.l)();
-       return (0, bm.jsxs)("div", {
-         className: xm()("ShaderPackPublishPage AnimFadeIn", (0, Am.k)()),
-         children: [(0, bm.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, bm.jsx)(Bm.b, {
-             onClick: dm,
-             children: Um
-           })
-         }), (0, bm.jsx)("h1", {
- ... (8 more removed lines; see GitHub link above)
+     function om(mm, xm, Qm) {
+       return mm && mm.length ? mm.find((function(mm) {
+         return mm && ("function" === typeof xm ? xm(mm) : Ym()(mm, xm)) === Qm
+       })) : null
+     }
+     var Sm = function(mm) {
+         if (!mm || !mm.length) return null;
+         for (var xm = mm.length, Qm = 0, am = 0, Xm = 0, Om = 0, nm = 1 / 0, gm = -1 / 0, Ym = 0, cm = 0, Km = 0; Km < xm; Km++) Qm += Ym = mm[Km].cx || 0, am += cm = mm[Km].cy || 0, Xm += Ym * cm, Om += Ym * Ym, nm = Math.min(nm, Ym), gm = Math.max(gm, Ym);
+         var ym = xm * Om !== Qm * Qm ? (xm * Xm - Qm * am) / (xm * Om - Qm * Qm) : 0;
+         return {
+           xmin: nm,
+           xmax: gm,
+           a: ym,
+           b: (am - ym * Qm) / xm
+         }
+       },
+ ... (90 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L44-L45` → after: `L19535-L19543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19535-L19543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19535-L19543) · [Before (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L44-L45)

```diff
-         })]
-       })
+           return ("string" === xm ? String : Number)(mm)
+         }(mm, "string");
+         return "symbol" == am(xm) ? xm : xm + ""
+       }(xm)) in mm ? Object.defineProperty(mm, xm, {
+         value: Qm,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : mm[xm] = Qm, mm
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L48` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19633) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L48)

```diff
-   11010: (mm, Hm, Um) => {
+   9174: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L50-L62` → after: `L19635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19635) · [Before (L50-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L50-L62)

```diff
-       A: () => Xm,
-       E: () => bm,
-       H: () => Jm,
-       J: () => om,
-       L: () => zm,
-       P: () => Lm,
-       R: () => Bm,
-       V: () => Cm,
-       Z: () => nm,
-       ab: () => lm,
-       b: () => Pm,
-       c: () => Rm,
-       cb: () => cm,
+       C: () => sm,
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L64` → after: `L19637-L19638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19637-L19638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19637-L19638) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L64)

```diff
-       g: () => am,
+       h: () => rm,
+       i: () => dm,
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L66-L69` → after: `L19640-L19642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19640-L19642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19640-L19642) · [Before (L66-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L66-L69)

```diff
-       n: () => Fm,
-       q: () => jm,
-       t: () => um,
-       x: () => hm,
+       o: () => Em,
+       r: () => hm,
+       u: () => Nm,
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L73-L78` → after: `L19646-L19662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19646-L19662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19646-L19662) · [Before (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L73-L78)

```diff
-     var dm = Um(11013),
-       xm = Um(454),
-       Am = Um(7684),
-       Dm = Um(7951);
-     const Bm = `${Dm.f}/publish`,
-       Pm = "/docs/shaders";
+     var am = Qm(8928),
+       Xm = Qm.n(am),
+       Om = Qm(9162),
+       nm = Qm.n(Om),
+       gm = Qm(8907),
+       Ym = Qm.n(gm),
+       cm = Qm(8999),
+       Km = Qm.n(cm),
+       ym = Qm(8841),
+       em = Qm.n(ym),
+       Fm = Qm(54),
+       bm = Qm(9183),
+       Vm = Qm(8902),
+       Dm = Qm(9190),
+       um = Qm(9195),
+       Pm = ["children"],
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L80-L81` → after: `L19664-L19679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19664-L19679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19664-L19679) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L80-L81)

```diff
-     function Lm(mm) {
-       return `${Dm.f}/${encodeURIComponent(mm)}`
+     function Jm(mm, xm) {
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
+       }
+       return Xm
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L85` → after: `L19683-L19687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19683-L19687) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L85)

```diff
-       return mm.playerHasRank("developer") || mm.playerHasRank("admin")
+       return Am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, Am(mm)
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L87-L94` → after: `L19689-L19715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19689-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19689-L19715) · [Before (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L87-L94)

```diff
-     const hm = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
-       bm = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sky: "shaderPackListing:filterSky",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
+     var Zm = {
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

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L98` → after: `L19719-L19725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19719-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19719-L19725) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L98)

```diff
-       return mm.withFeatures.includes(Hm) ? "with" : mm.withoutFeatures.includes(Hm) ? "without" : null
+       var Qm = [],
+         am = [];
+       return am = Array.isArray(xm) ? xm.map((function(mm) {
+         return km(mm)
+       })) : [km(xm)], Tm(mm).forEach((function(mm) {
+         var xm = Xm()(mm, "type.displayName") || Xm()(mm, "type.name"); - 1 !== am.indexOf(xm) && Qm.push(mm)
+       })), Qm
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L101-L102` → after: `L19728-L19818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19728-L19818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19728-L19818) · [Before (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L101-L102)

```diff
-     function km(mm) {
-       return null === mm ? "with" : "with" === mm ? "without" : null
+     function dm(mm, xm) {
+       var Qm = rm(mm, xm);
+       return Qm && Qm[0]
+     }
+     var sm = function(mm) {
+         if (!mm || !mm.props) return !1;
+         var xm = mm.props,
+           Qm = xm.width,
+           am = xm.height;
+         return !(!(0, Vm.C)(Qm) || Qm <= 0 || !(0, Vm.C)(am) || am <= 0)
+       },
+       Gm = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       fm = function(mm) {
+         return mm && mm.type && Ym()(mm.type) && Gm.indexOf(mm.type) >= 0
+       },
+       hm = function(mm) {
+ ... (75 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L106` → after: `L19833-L19837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19833-L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19833-L19837) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L106)

```diff
-       return "with" === mm ? "only" : null === mm ? "include" : void 0
+       return nm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, nm(mm)
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L110-L114` → after: `L19841-L19846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19841-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19841-L19846) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L110-L114)

```diff
-       const Um = am(mm, Hm),
-         dm = mm => mm.filter((mm => mm !== Hm));
-       return {
-         withFeatures: null === Um ? [...mm.withFeatures, Hm] : dm(mm.withFeatures),
-         withoutFeatures: "with" === Um ? [...mm.withoutFeatures, Hm] : dm(mm.withoutFeatures)
+       var Qm = Object.keys(mm);
+       if (Object.getOwnPropertySymbols) {
+         var am = Object.getOwnPropertySymbols(mm);
+         xm && (am = am.filter((function(xm) {
+           return Object.getOwnPropertyDescriptor(mm, xm).enumerable
+         }))), Qm.push.apply(Qm, am)
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L126-L137` → after: `L19852-L19858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19852-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19852-L19858) · [Before (L126-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L126-L137)

```diff
-       var Hm, Um, xm;
-       const Dm = mm.get(Im),
-         Bm = (null !== (Hm = mm.get(sm)) && void 0 !== Hm ? Hm : Qm).split(","),
-         Pm = mm.get(Mm);
-       return {
-         section: "favourites" === Dm || "mine" === Dm ? Dm : "explore",
-         sort: null !== (Um = dm.E.find((Hm => Hm === mm.get(Nm)))) && void 0 !== Um ? Um : Km,
-         withFeatures: hm.filter((mm => Bm.includes(mm) && !Bm.includes(`-${mm}`))),
-         withoutFeatures: hm.filter((mm => Bm.includes(`-${mm}`))),
-         searchQuery: (null === (xm = mm.get(pm)) || void 0 === xm ? void 0 : xm.slice(0, dm.M)) || null,
-         pageNumber: (0, Am.f)(mm.get(Am.e)),
-         banned: "only" === Pm ? "with" : "include" === Pm ? null : "without"
+       for (var xm = 1; xm < arguments.length; xm++) {
+         var Qm = null != arguments[xm] ? arguments[xm] : {};
+         xm % 2 ? gm(Object(Qm), !0).forEach((function(xm) {
+           cm(mm, xm, Qm[xm])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(mm, Object.getOwnPropertyDescriptors(Qm)) : gm(Object(Qm)).forEach((function(xm) {
+           Object.defineProperty(mm, xm, Object.getOwnPropertyDescriptor(Qm, xm))
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L141-L157` → after: `L19863-L19881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19863-L19881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19863-L19881) · [Before (L141-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L141-L157)

```diff
-     function cm(mm, Hm) {
-       var Um;
-       const dm = Zm(Hm);
-       (0, Am.j)(mm, Im, "explore" === Hm.section ? null : Hm.section), (0, Am.j)(mm, Nm, Hm.sort === Km ? null : Hm.sort), (0, Am.j)(mm, sm, dm === Qm ? null : dm), (0, Am.j)(mm, pm, Hm.searchQuery), (0, Am.j)(mm, Mm, null !== (Um = Rm(Hm.banned)) && void 0 !== Um ? Um : null), ( … [truncated]
-     }
- 
-     function Xm(mm) {
-       const Hm = new URLSearchParams;
-       return cm(Hm, {
-         section: "explore",
-         sort: Km,
-         withFeatures: "strict" === mm ? [mm] : [mm, "strict"],
-         withoutFeatures: [],
-         searchQuery: null,
-         pageNumber: 1,
-         banned: "without"
- ... (1 more removed lines; see GitHub link above)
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

#### 22. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L159-L161` → after: `L19883-L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19883-L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19883-L19922) · [Before (L159-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L159-L161)

```diff
- 
-     function tm(mm) {
-       return Zm(mm) === Qm
+     var Km = function(mm) {
+       var xm = mm.children,
+         Qm = mm.formattedGraphicalItems,
+         nm = mm.legendWidth,
+         gm = mm.legendContent,
+         cm = (0, Om.i)(xm, am.c);
+       if (!cm) return null;
+       var Km, ym = am.c.defaultProps,
+         em = void 0 !== ym ? Ym(Ym({}, ym), cm.props) : {};
+       return Km = cm.props && cm.props.payload ? cm.props && cm.props.payload : "children" === gm ? (Qm || []).reduce((function(mm, xm) {
+         var Qm = xm.item,
+           am = xm.props,
+           Xm = am.sectors || am.data || [];
+         return mm.concat(Xm.map((function(mm) {
+           return {
+             type: cm.props.iconType || Qm.props.legendType,
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L164-L165` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19934-L19935) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L164-L165)

```diff
-     function jm(mm) {
-       return null !== mm.searchQuery || "with" === mm.banned || Zm(mm) !== Qm
+     function gm(mm, xm, Qm) {
+       return !0 === xm ? Xm()(mm, Qm) : nm()(xm) ? Xm()(mm, xm) : mm
```

#### 24. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L169-L172` → after: `L19951-L19955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19951-L19955) · [Before (L169-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L169-L172)

```diff
-       return hm.flatMap((Hm => {
-         const Um = am(mm, Hm);
-         return "with" === Um ? [Hm] : "without" === Um ? [`-${Hm}`] : []
-       })).join(",")
+       return nm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, nm(mm)
```

#### 25. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L174-L178` → after: `L19957-L19958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19957-L19958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19957-L19958) · [Before (L174-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L174-L178)

```diff
-     const Cm = {
-         popular: "shaderPackListing:sortPopular",
-         updated: "shaderPackListing:sortUpdated",
-         newest: "shaderPackListing:sortNewest"
-       },
+     var gm = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+       Ym = ["points", "pathLength"],
```

#### 26. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L180-L220` → after: `L19960-L19986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19960-L19986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19960-L19986) · [Before (L180-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L180-L220)

```diff
-         forest: "shaderPackListing:viewForest",
-         desert: "shaderPackListing:viewDesert",
-         water: "shaderPackListing:viewWater",
-         night: "shaderPackListing:viewNight",
-         cave: "shaderPackListing:viewCave"
-       };
- 
-     function om(mm) {
-       return Math.round(100 * Math.max(0, 1 - 1 / mm))
-     }
- 
-     function zm(mm, Hm, Um, xm) {
-       const Am = [];
-       mm.isBanned && Am.push({
-         tone: "warning",
-         text: xm("shaderPackListing:ownerBanned"),
- ... (25 more removed lines; see GitHub link above)
+         svg: ["viewBox", "children"],
+         polygon: Ym,
+         polyline: Ym
+       },
+       Km = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
+       ym = function(mm, xm) {
+         if (!mm || "function" === typeof mm || "boolean" === typeof mm) return null;
+         var Qm = mm;
+         if ((0, am.isValidElement)(mm) && (Qm = mm.props), !Om()(Qm)) return null;
+         var Xm = {};
+         return Object.keys(Qm).forEach((function(mm) {
+           Km.includes(mm) && (Xm[mm] = xm || function(xm) {
+             return Qm[mm](Qm, xm)
+           })
+         })), Xm
+       },
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L222-L227` → after: `L19988-L20003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19988-L20003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L19988-L20003) · [Before (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L222-L227)

```diff
-       return mm.listed || Am.push({
-         tone: "info",
-         text: xm("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), Am
-     }
+   },
+   9185: (mm, xm) => {
+     var Qm, am = Symbol.for("react.element"),
+       Xm = Symbol.for("react.portal"),
+       Om = Symbol.for("react.fragment"),
+       nm = Symbol.for("react.strict_mode"),
+       gm = Symbol.for("react.profiler"),
+       Ym = Symbol.for("react.provider"),
+       cm = Symbol.for("react.context"),
+       Km = Symbol.for("react.server_context"),
+       ym = Symbol.for("react.forward_ref"),
+       em = Symbol.for("react.suspense"),
+       Fm = Symbol.for("react.suspense_list"),
+       bm = Symbol.for("react.memo"),
+       Vm = Symbol.for("react.lazy"),
+       Dm = Symbol.for("react.offscreen");
```

#### 28. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L230` → after: `L20006-L20033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20006-L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20006-L20033) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L230)

```diff
-       return Math.max(1, Math.round(mm / 1024))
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
+                   case ym:
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L232-L234` → after: `L20035-L20036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20035-L20036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20035-L20036) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L232-L234)

```diff
- 
-     function um(mm, Hm, Um) {
-       return mm instanceof xm.b && mm.errorMessageForUser ? mm.errorMessageForUser : Hm(Um)
+     Qm = Symbol.for("react.module.reference"), xm.isFragment = function(mm) {
+       return um(mm) === Om
```

#### 30. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L237` → after: `L20039-L20053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20039-L20053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20039-L20053) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L237)

```diff
-   11114: (mm, Hm, Um) => {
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

#### 31. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L239-L240` → after: `L20055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20055) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L239-L240)

```diff
-       e: () => xm,
-       f: () => Am
+       e: () => Xm
```

#### 32. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L242-L247` → after: `L20057-L20059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20057-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20057-L20059) · [Before (L242-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L242-L247)

```diff
-     var dm = Um(25);
-     const xm = "shaderPack";
-     async function Am() {
-       var mm;
-       let Hm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (mm = await dm.e.getItem(xm, Hm)) && void 0 !== mm ? mm : null
+     const Xm = function() {
+       for (var mm, xm, Qm = 0, Xm = "", Om = arguments.length; Qm < Om; Qm++)(mm = arguments[Qm]) && (xm = am(mm)) && (Xm && (Xm += " "), Xm += xm);
+       return Xm
```

#### 33. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L250` → after: `L20062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20062) · [Before (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L250)

```diff
-   11013: (mm, Hm, Um) => {
+   9872: (mm, xm, Qm) => {
```

#### 34. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L252-L270` → after: `L20064-L20065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20064-L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20064-L20065) · [Before (L252-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L252-L270)

```diff
-       B: () => xm,
-       C: () => Km,
-       E: () => Am,
-       G: () => Bm,
-       H: () => Dm,
-       K: () => dm,
-       L: () => bm,
-       M: () => Fm,
-       Q: () => Mm,
-       R: () => hm,
-       U: () => Lm,
-       e: () => Rm,
-       f: () => Im,
-       i: () => lm,
-       k: () => am,
-       o: () => pm,
- ... (3 more removed lines; see GitHub link above)
+       c: () => Om,
+       f: () => gm
```

#### 35. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L272-L290` → after: `L20067-L20068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20067-L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20067-L20068) · [Before (L272-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L272-L290)

```diff
-     const dm = ["forest", "desert", "water", "night", "cave"];
-     const xm = {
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
-       Am = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var am = Qm(9877),
+       Xm = Qm(9879);
```

#### 36. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L292-L293` → after: `L20070-L20118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20070-L20118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20070-L20118) · [Before (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L292-L293)

```diff
-     function Lm(mm, Hm) {
-       return mm.slice(0, Hm).replace(/[\uD800-\uDBFF]$/, "")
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

#### 37. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L300-L302` → after: `L20122-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20122-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20122-L20125) · [Before (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L300-L302)

```diff
-       const Hm = mm,
-         Um = null === Hm || void 0 === Hm ? void 0 : Hm.files;
-       return "number" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.apiVersion) && "string" === typeof Hm.name && (null === Hm.author || "string" === typeof Hm.author) && (void 0 === Hm.keepCircleShadows || "boolean" === typeof Hm.keepCircleShadows) && "object" === typeof … [truncated]
+       var xm = mm.copy;
+       return mm.padding = mm.paddingOuter, delete mm.paddingInner, delete mm.paddingOuter, mm.copy = function() {
+         return nm(xm())
+       }, mm
```

#### 38. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L306-L311` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20134-L20141) · [Before (L306-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L306-L311)

```diff
-       return {
-         apiVersion: Hm.apiVersion,
-         name: mm.name,
-         author: mm.ownerName,
-         description: mm.description || null,
-         keepCircleShadows: !0 === Hm.keepCircleShadows
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(mm);
+           break;
+         default:
+           this.range(xm).domain(mm)
```

#### 39. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L317-L318` → after: `L20146-L20192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20146-L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20146-L20192) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L317-L318)

```diff
-     function Im(mm) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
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

#### 40. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L320-L321` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20194) · [Before (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L320-L321)

```diff
-     const Nm = "Screenshot generation failed.",
-       sm = "Its screenshots couldn't be generated:";
+     Set;
```

#### 41. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L323-L325` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20196-L20202) · [Before (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L323-L325)

```diff
-     function pm(mm) {
-       var Hm;
-       return mm === Nm || null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.startsWith(sm)) && void 0 !== Hm && Hm
+     function Xm(mm, xm) {
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) ? Qm.get(Xm) : xm
```

#### 42. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L329` → after: `L20206-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20206-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20206-L20211) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L329)

```diff
-       return `shaderPacks/${mm}/${Hm}.json`
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) ? Qm.get(Xm) : (Qm.set(Xm, xm), xm)
```

#### 43. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L332-L333` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20214-L20220) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L332-L333)

```diff
-     function Km(mm, Hm, Um, dm) {
-       return null === Hm.renderId ? Qm(mm, Hm.baselineVersion, Um, dm) : `${mm}/${function(mm,Hm,Um,dm){return`shaderPacks/${mm}/${Hm}/${Um}-${dm}.webp`}(Hm.packId,Hm.renderId,Um,dm)}`
+     function nm(mm, xm) {
+       let {
+         _intern: Qm,
+         _key: am
+       } = mm;
+       const Xm = am(xm);
+       return Qm.has(Xm) && (xm = Qm.get(Xm), Qm.delete(Xm)), xm
```

#### 44. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L336-L337` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20223-L20224) · [Before (L336-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L336-L337)

```diff
-     function Qm(mm, Hm, Um, dm) {
-       return `${mm}/${function(mm,Hm,Um){return`shaderPacks/baseline/${mm}/${Hm}-${Um}.webp`}(Hm,Um,dm)}`
+     function gm(mm) {
+       return null !== mm && "object" === typeof mm ? mm.valueOf() : mm
```

#### 45. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L339-L341` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20226-L20227) · [Before (L339-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L339-L341)

```diff
-   },
-   8784: (mm, Hm, Um) => {
-     var dm = Um(8787);
+     var Ym = Qm(9877);
+     const cm = Symbol("implicit");
```

#### 46. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L343` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20229-L20233) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L343)

```diff
-     function xm() {}
+     function Km() {
+       var mm = new am,
+         xm = [],
+         Qm = [],
+         Xm = cm;
```

#### 47. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L345-L350` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20235-L20239) · [Before (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L345-L350)

```diff
-     function Am() {}
-     Am.resetWarningCache = xm, mm.exports = function() {
-       function mm(mm, Hm, Um, xm, Am, Dm) {
-         if (Dm !== dm) {
-           var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Bm.name = "Invariant Violation", Bm
+       function Om(am) {
+         let Om = mm.get(am);
+         if (void 0 === Om) {
+           if (Xm !== cm) return Xm;
+           mm.set(am, Om = xm.push(am) - 1)
```

#### 48. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L354` → after: `L20263-L20269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20263-L20269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20263-L20269) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L354)

```diff
-       function Hm() {
+     function am(mm) {
+       return "object" === typeof mm && "length" in mm ? mm : Array.from(mm)
+     }
+   },
+   9822: (mm, xm, Qm) => {
+     function am(mm) {
+       return function() {
```

#### 49. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L384-L385` → after: `L20277-L20374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20277-L20374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20277-L20374) · [Before (L384-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L384-L385)

```diff
-   8775: (mm, Hm, Um) => {
-     mm.exports = Um(8784)()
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

#### 50. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L387-L388` → after: `L20376-L20390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20376-L20390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/157.js#L20376-L20390) · [Before (L387-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/157.js#L387-L388)

```diff
-   8787: mm => {
-     mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158];
+ export const ids = [158, 716];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L469` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L4-L5) · [Before (L4-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L4-L469)

```diff
-   11144: (mm, Hm, Um) => {
-     function dm(mm) {
-       return dm = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
-         return typeof mm
-       } : function(mm) {
-         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
-       }, dm(mm)
-     }
-     Object.defineProperty(Hm, "__esModule", {
-       value: !0
-     }), Hm.default = void 0;
-     var xm = hm(Um(1319)),
-       Am = function(mm, Hm) {
-         if (!Hm && mm && mm.__esModule) return mm;
-         if (null === mm || "object" !== dm(mm) && "function" !== typeof mm) return {
-           default: mm
- ... (450 more removed lines; see GitHub link above)
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L512-L515` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L48-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L48-L51) · [Before (L512-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L512-L515)

```diff
-   8775: (mm, Hm, Um) => {
-     mm.exports = Um(8784)()
-   },
-   8787: mm => {
+   8714: (mm, xm, Qm) => {
+     mm.exports = Qm(8720)()
+   },
+   8728: mm => {
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L518` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L54) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L518)

```diff
-   11147: (mm, Hm, Um) => {
+   11028: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L522-L529` → after: `L58-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L58-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L58-L335) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L522-L529)

```diff
-     var dm = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function mm(mm, Hm) {
-           var Um = -1;
-           return mm.some((function(mm, dm) {
-             return mm[0] === Hm && (Um = dm, !0)
-           })), Um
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

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L646-L698` → after: `L338-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L338-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L338-L380) · [Before (L646-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L646-L698)

```diff
-       hm = function(mm) {
-         return mm && mm.ownerDocument && mm.ownerDocument.defaultView || Am
-       },
-       bm = Nm(0, 0, 0, 0);
- 
-     function am(mm) {
-       return parseFloat(mm) || 0
-     }
- 
-     function km(mm) {
-       for (var Hm = [], Um = 1; Um < arguments.length; Um++) Hm[Um - 1] = arguments[Um];
-       return Hm.reduce((function(Hm, Um) {
-         return Hm + am(mm["border-" + Um + "-width"])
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

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L702-L799` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L384-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/158.js#L384-L389) · [Before (L702-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/158.js#L702-L799)

```diff
-       return {
-         x: mm,
-         y: Hm,
-         width: Um,
-         height: dm
-       }
-     }
-     var sm = function() {
-         function mm(mm) {
-           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Nm(0, 0, 0, 0), this.target = mm
-         }
-         return mm.prototype.isActive = function() {
-           var mm = Im(this.target);
-           return this.contentRect_ = mm, mm.width !== this.broadcastWidth || mm.height !== this.broadcastHeight
-         }, mm.prototype.broadcastRect = function() {
-           var mm = this.contentRect_;
- ... (82 more removed lines; see GitHub link above)
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+     }
+ 
+     function km(mm, xm, Qm, am) {
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L4-L11) · [Before (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L5-L16)

```diff
-   42424: (mm, Hm) => {
-     var Um = "anchor",
-       dm = [9875],
-       xm = "f13d",
-       Am = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Hm.b = {
-       prefix: "fas",
-       iconName: Um,
-       icon: [576, 512, dm, xm, Am]
-     }, Hm.d = Hm.b
-   },
-   11470: (mm, Hm) => {
+   11143: (mm, xm, Qm) => {
+     function am(mm) {
+       return am = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(mm) {
+         return typeof mm
+       } : function(mm) {
+         return mm && "function" == typeof Symbol && mm.constructor === Symbol && mm !== Symbol.prototype ? "symbol" : typeof mm
+       }, am(mm)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L448-L449) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L20-L28)

```diff
-     var Um = "bolt",
-       dm = [9889, "zap"],
-       xm = "f0e7",
-       Am = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Hm.definition = {
-       prefix: "fas",
-       iconName: Um,
-       icon: [448, 512, dm, xm, Am]
-     }, Hm.faBolt = Hm.definition, Hm.prefix = "fas", Hm.iconName = Um, Hm.width = 448, Hm.height = 512, Hm.ligatures = dm, Hm.unicode = xm, Hm.svgPathData = Am, Hm.aliases = dm
+     var Zm = Am;
+     xm.default = Zm
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L451-L457) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L30-L39)

```diff
-   11556: (mm, Hm) => {
-     var Um = "circle",
-       dm = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       xm = "f111",
-       Am = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Hm.c = {
-       prefix: "fas",
-       iconName: Um,
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.f = Hm.c
+   11136: (mm, xm, Qm) => {
+     var am;
+     xm.b = void 0;
+     var Xm = ((am = Qm(11143)) && am.__esModule ? am : {
+       default: am
+     }).default;
+     xm.b = Xm
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L459) · [Before (L41-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L41-L118)

```diff
-   42426: (mm, Hm) => {
-     var Um = "cloud",
-       dm = [9729],
-       xm = "f0c2",
-       Am = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     Hm.e = {
-       prefix: "fas",
-       iconName: Um,
-       icon: [576, 512, dm, xm, Am]
-     }, Hm.h = Hm.e
-   },
-   42432: (mm, Hm) => {
-     var Um = "club",
-       dm = [9827],
-       xm = "f327",
-       Am = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   11158: (mm, xm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L462-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L462-L466) · [Before (L121-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L121-L129)

```diff
-     });
-     var Um = "plus",
-       dm = [10133, 61543, "add"],
-       xm = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     Hm.definition = {
-       prefix: "fas",
-       iconName: Um,
-       icon: [448, 512, dm, "2b", xm]
-     }, Hm.faPlus = Hm.definition, Hm.prefix = "fas", Hm.iconName = Um, Hm.width = 448, Hm.height = 512, Hm.ligatures = dm, Hm.unicode = "2b", Hm.svgPathData = xm, Hm.aliases = dm
+     }), xm.capitalize = function(mm) {
+       return mm.charAt(0).toUpperCase() + mm.substr(1)
+     }, xm.clamp = function(mm, xm, Qm) {
+       return Math.min(Math.max(mm, xm), Qm)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L468-L469) · [Before (L131-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L131-L294)

```diff
-   12550: (mm, Hm) => {
-     var Um = "snowflake",
-       dm = [10052, 10054],
-       xm = "f2dc",
-       Am = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     Hm.e = {
-       prefix: "fas",
-       iconName: Um,
-       icon: [512, 512, dm, xm, Am]
-     }, Hm.f = Hm.e
-   },
-   42445: (mm, Hm) => {
-     var Um = "spade",
-       dm = [9824],
-       xm = "f2f4",
-       Am = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L512-L513) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L337-L338)

```diff
-   8775: (mm, Hm, Um) => {
-     mm.exports = Um(8784)()
+   8714: (mm, xm, Qm) => {
+     mm.exports = Qm(8720)()
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L515) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L340)

```diff
-   8787: mm => {
+   8728: mm => {
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L518-L520) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L343-L345)

```diff
-   43207: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Dm
+   11152: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => om
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L522-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L522-L691) · [Before (L347-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L347-L353)

```diff
-     var dm = Um(50);
-     const xm = dm.useLayoutEffect;
-     const Am = function(mm) {
-       var Hm = (0, dm.useRef)(mm);
-       return xm((function() {
-         Hm.current = mm
-       })), Hm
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

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L693-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L693-L721) · [Before (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L355-L357)

```diff
-     var Dm = function(mm) {
-       var Hm = Am(mm);
-       (0, dm.useEffect)((function() {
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

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L723-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L723-L791) · [Before (L359-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L359-L476)

```diff
-           var Um;
-           if (null != Hm.current && (Um = Hm.current(mm)), mm.defaultPrevented && (mm.returnValue = ""), "string" === typeof Um) return mm.returnValue = Um, Um
-         };
-         return window.addEventListener("beforeunload", mm),
-           function() {
-             window.removeEventListener("beforeunload", mm)
-           }
-       }), [])
-     }
-   },
-   43139: mm => {
-     var Hm, Um = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       dm = /OS X/.test(Um),
-       xm = /Opera/.test(Um),
-       Am = !/like Gecko/.test(Um) && !xm,
-       Dm = mm.exports = {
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

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L793-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/159.js#L793-L799) · [Before (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/159.js#L478-L482)

```diff
-     for (Hm = 58; Hm < 65; ++Hm) Dm[Hm] = String.fromCharCode(Hm);
-     for (Hm = 48; Hm < 58; ++Hm) Dm[Hm] = Hm - 48 + "";
-     for (Hm = 65; Hm < 91; ++Hm) Dm[Hm] = String.fromCharCode(Hm);
-     for (Hm = 96; Hm < 106; ++Hm) Dm[Hm] = "<num-" + (Hm - 96) + ">";
-     for (Hm = 112; Hm < 136; ++Hm) Dm[Hm] = "F" + (Hm - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(mm) {
+       km.prototype[mm] = function() {
+         var xm;
+         return (xm = Zm.get(this))[mm].apply(xm, arguments)
+       }
+     }));
+     const om = "undefined" !== typeof Om.ResizeObserver ? Om.ResizeObserver : km
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/160.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 161];
+ export const ids = [160];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/160.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   8799: (mm, Hm, Um) => {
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

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/160.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/160.js#L6-L7)

```diff
-       e: () => Dm,
-       h: () => Am
+       d: () => nm
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/160.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/160.js#L9-L17)

```diff
-     var dm = Um(1478),
-       xm = Um(1988);
-     async function Am(mm, Hm) {
-       try {
-         return await xm.d.getGame(mm, Hm, !0)
-       } catch (Um) {
-         if ((0, xm.g)(Um)) throw Um;
-         return console.error("Failed to get game, asking again", Um), await xm.d.getGame(mm, Hm, !0)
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

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L368-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/160.js#L368-L476) · [Before (L19-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/160.js#L19-L238)

```diff
-     async function Dm(mm) {
-       const Hm = await fetch(`${dm.clientSideServerUrls.s3Url}/${mm}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === Hm.status || 403 === Hm.status) return null;
-       if (!Hm.ok) throw new Error(`Failed to download the texture pack (${Hm.status})`);
-       return await Hm.json()
-     }
-   },
-   13867: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => bm,
-       i: () => Pm,
-       k: () => Lm,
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

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/160.js#L478-L482) · [Before (L240-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/160.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, bm.g)(Fm, lm, Um, !1),
-           postCookies: sm
-         },
-         matchedAt: km,
-         freshMs: bm.e
-       }
-     }
+     for (xm = 58; xm < 65; ++xm) nm[xm] = String.fromCharCode(xm);
+     for (xm = 48; xm < 58; ++xm) nm[xm] = xm - 48 + "";
+     for (xm = 65; xm < 91; ++xm) nm[xm] = String.fromCharCode(xm);
+     for (xm = 96; xm < 106; ++xm) nm[xm] = "<num-" + (xm - 96) + ">";
+     for (xm = 112; xm < 136; ++xm) nm[xm] = "F" + (xm - 111)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 162];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   8799: (mm, Hm, Um) => {
+   8734: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L9-L10)

```diff
-     var dm = Um(1478),
-       xm = Um(1988);
+     var am = Qm(1485),
+       Xm = Qm(1994);
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L13)

```diff
-         return await xm.d.getGame(mm, Hm, !0)
+         return await Xm.b.getGame(mm, xm, !0)
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L15-L16)

```diff
-         if ((0, xm.g)(Um)) throw Um;
-         return console.error("Failed to get game, asking again", Um), await xm.d.getGame(mm, Hm, !0)
+         if ((0, Xm.c)(Qm)) throw Qm;
+         return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L20)

```diff
-       const Hm = await fetch(`${dm.clientSideServerUrls.s3Url}/${mm}`, {
+       const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L26)

```diff
-       if (!Hm.ok) throw new Error(`Failed to download the texture pack (${Hm.status})`);
+       if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L30-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L30-L131) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L30)

```diff
-   45191: (mm, Hm, Um) => {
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

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/161.js#L135) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/161.js#L34)

```diff
-     var dm = Um(8799);
+     var am = Qm(8734);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 167, 206];
+ export const ids = [162];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8822: (mm, Hm, Um) => {
+   8734: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/162.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/162.js#L6-L7)

```diff
-       d: () => Fm,
-       g: () => Lm
+       e: () => nm,
+       h: () => Om
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/162.js#L9-L17) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/162.js#L9-L17)

```diff
-     var dm = Um(50),
-       xm = Um(1946),
-       Am = Um(1471),
-       Dm = Um(92),
-       Bm = Um(6691),
-       Pm = Um(1361);
- 
-     function Lm() {
-       return !(0, Dm.isMobile)()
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

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L208-L878` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/162.js#L38-L39) · [Before (L208-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/162.js#L208-L878)

```diff
-         loading: Um,
-         error: Am,
-         setError: Dm,
-         onFiles: async function(Um) {
-           if (!Bm.current) {
-             Bm.current = !0, xm(!0), Dm(null);
-             try {
-               await mm(await (0, Fm.d)(Um))
-             } catch (dm) {
-               dm instanceof hm.b ? Dm((0, bm.i)(Hm, dm.translationKey, dm.params)) : (console.error("Failed to load the shader pack", dm), Dm(Hm("shaderPack:unexpectedError")))
-             } finally {
-               Bm.current = !1, xm(!1)
-             }
-           }
-         }
-       }
- ... (655 more removed lines; see GitHub link above)
+         packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
+         fetchPack: am.e
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 296];
+ export const ids = [163, 168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   40141: (mm, Hm, Um) => {
+   8767: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L6)

```diff
-       e: () => Dm
+       c: () => Km,
+       f: () => cm
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L10` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L9-L18) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L8-L10)

```diff
-     var dm = Um(50);
-     const xm = 2e3,
-       Am = 10;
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

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L14-L19` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L22-L24) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L14-L19)

```diff
-         waiting: Hm,
-         store: Um,
-         data: Dm,
-         arrived: Bm,
-         onArrived: Pm,
-         onGaveUp: Lm
+         disabled: xm,
+         openFolderPicker: Qm,
+         onFiles: nm
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L21-L39` → after: `L26-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L26-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L26-L48) · [Before (L21-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L21-L39)

```diff
-       const Fm = (0, dm.useRef)({
-         arrived: Bm,
-         onArrived: Pm,
-         onGaveUp: Lm
-       });
-       Fm.current = {
-         arrived: Bm,
-         onArrived: Pm,
-         onGaveUp: Lm
-       }, (0, dm.useEffect)((() => {
-         Hm && Fm.current.arrived(Dm) && Fm.current.onArrived()
-       }), [Hm, Dm]), (0, dm.useEffect)((() => {
-         if (!Hm) return;
-         let mm, dm = !1,
-           Dm = 0;
-         const Bm = () => {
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

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L41-L47` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L50-L52) · [Before (L41-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L41-L47)

```diff
-           Pm = async () => {
-             Dm++, await Um.refresh(), dm || Fm.current.arrived(Um.getState().data) || (Dm >= Am ? Fm.current.onGaveUp() : Bm())
-           };
-         return Bm(), () => {
-           dm = !0, clearTimeout(mm)
-         }
-       }), [Hm, Um])
+           children: Km("general:chooseZip")
+         })]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L50-L52` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L55-L58) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L50-L52)

```diff
-   39810: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       EverythingMenu: () => Rl
+   11039: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => gm,
+       f: () => Ym
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L54-L80` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L60-L70) · [Before (L54-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L54-L80)

```diff
-     var dm = Um(50),
-       xm = Um(65),
-       Am = Um(1376),
-       Dm = Um(1172),
-       Bm = Um(4965),
-       Pm = Um(92),
-       Lm = Um(1471),
-       Fm = Um(2704),
-       hm = Um(7589),
-       bm = Um(1875),
-       am = Um(14),
-       km = Um(1321),
-       Rm = Um(1336),
-       lm = Um(1934),
-       Im = Um(483),
-       Nm = Um(469),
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

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L83` → after: `L73-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L73-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L73-L103) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L83)

```diff
-       return Xm.has(mm) ? Fm.gameBridge.lookup("kp", null) : null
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

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L87-L89` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L107-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L107-L123) · [Before (L87-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L87-L89)

```diff
-       if (!(0, Nm.L)(am.d.get("clientEscMenuOptions")[mm])) return am.d.get("clientEscMenuOptions")[mm];
-       const Hm = tm(mm);
-       return null !== Hm ? Hm[Xm.get(mm)] : qm.f.getItem(mm)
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

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L92-L93` → after: `L144-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L144-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L144-L200) · [Before (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L92-L93)

```diff
-     function Zm(mm, Hm, Um) {
-       return null !== Um && mm >= Hm && Um > mm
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

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L97-L109` → after: `L204-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L204-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L204-L221) · [Before (L97-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L97-L109)

```diff
-       let Hm, Um = null;
-       const dm = {
-         own(dm) {
-           const xm = function(mm, Hm) {
-             if ((0, Nm.L)(qm.f.getItem(mm))) return null;
-             const Um = "vertical" === Xm.get(mm) ? 1 : 0;
-             return (0, Mm.c)((0, hm.h)()[Um], Hm[Um], (0, pm.d)(Hm)[Um])
-           }(mm, dm);
-           return void 0 !== Hm && xm === Hm || (Um = xm), Um
-         },
-         toSave(mm, Um, xm) {
-           const Am = dm.own(xm);
-           return Hm = Zm(mm, Um, Am) ? Am : mm, Hm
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

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L123-L132` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L236-L239) · [Before (L123-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L123-L132)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm;
-       if ("useTouchControls" === mm) return void(0, cm.b)(Hm);
-       mm in am.d.get("clientEscMenuOptions") && am.d.setClientEscMenuOptions({
-         [mm]: Hm
-       });
-       const dm = tm(mm);
-       null !== dm && Fm.gameBridge.send("setChunkAddDistance", {
-         ...dm,
-         [Xm.get(mm)]: Hm
-       }), qm.f.setItem(mm, Um)
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const am = {};
+       for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
+       return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L140` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L243) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L140)

```diff
-       return Object.keys(mm).some((mm => mm.startsWith("__reactFiber$")))
+       return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
```

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L145-L146` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L247-L250) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L145-L146)

```diff
-       var Hm;
-       return (null !== (Hm = mm.textContent) && void 0 !== Hm ? Hm : "").replace(/\s+/g, " ").trim()
+       const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
+       if (0 === xm.size) return [];
+       const Qm = Km([...xm.values()]);
+       return 0 === Qm[0].length ? [] : Qm
```

#### 17. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L150-L158` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L254) · [Before (L150-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L150-L158)

```diff
-       for (const Hm of function(mm) {
-           const Hm = new Set;
-           for (const Um of mm.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) Hm.add(Um);
-           for (const Um of [mm, ...mm.querySelectorAll(Sm)])
-             for (const mm of Um.children) Hm.add(mm);
-           return [...Hm]
-         }(mm))
-         if (!em(Hm) || !Hm.matches(Sm) && um.test(rm(Hm))) return Hm;
-       return null
+       return Xm.map((xm => xm(mm)))
```

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L162` → after: `L259-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L259-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L259-L269) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L162)

```diff
-       return mm.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+       const xm = Xm.map((xm => new Set(mm.map(xm)))),
+         Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
+         am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
+       if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
+       let Om = null;
+       for (let nm = 0; nm < Xm.length; nm++) {
+         if (1 === xm[nm].size) continue;
+         const Qm = ym(mm, Xm[nm]).flatMap(Km);
+         (null === Om || Qm.length < Om.length) && (Om = Qm)
+       }
+       return Om
```

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L166-L173` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L272-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L272-L274) · [Before (L166-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L166-L173)

```diff
-     function Vm(mm) {
-       const Hm = document.createTreeWalker(mm, NodeFilter.SHOW_TEXT, {
-         acceptNode: mm => {
-           var Hm, Um;
-           return Em.has(null !== (Hm = null === (Um = mm.parentElement) || void 0 === Um ? void 0 : Um.tagName.toUpperCase()) && void 0 !== Hm ? Hm : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
-         }
-       });
-       for (let Am = Hm.nextNode(); null !== Am; Am = Hm.nextNode()) {
+     function ym(mm, xm) {
+       const Qm = new Map;
+       for (const Xm of mm) {
```

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L175-L179` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L276-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L276-L277) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L175-L179)

```diff
-         const mm = (null !== (Um = Am.textContent) && void 0 !== Um ? Um : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
-         if ("" !== mm) {
-           var dm, xm;
-           return (null !== (dm = null === (xm = mm.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === xm ? void 0 : xm[0]) && void 0 !== dm ? dm : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
-         }
+         const mm = xm(Xm);
+         Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
```

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L181` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L279) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L181)

```diff
-       return ""
+       return [...Qm.values()]
```

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L184-L186` → after: `L295-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L295-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L295-L306) · [Before (L184-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L184-L186)

```diff
-     function Wm(mm, Hm) {
-       const Um = ym(Hm).slice(0, 40) || "blank";
-       return `${(ym(mm.toLowerCase())||"none").slice(0,Math.max(23,zm.Ab-1-Um.length))}:${Um}`.slice(0, zm.Ab)
+     function ym(mm) {
+       let {
+         href: xm,
+         text: Qm
+       } = mm;
+       return (0, gm.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: xm,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Qm
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L203` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L311) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L203)

```diff
-         setApplySettingsCallback: Hm
+         className: xm
```

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L206-L207` → after: `L314-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L314-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L314-L353) · [Before (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L206-L207)

```diff
-         clientEscMenuOptions: Um
-       } = (0, am.l)(["clientEscMenuOptions"]), [xm, Am] = (0, dm.useState)(!1), [Dm, Bm] = (0, dm.useState)(!1), [Pm, Lm] = (0, dm.useState)(6400), [Fm, hm] = (0, dm.useState)(3600), [bm, km] = (0, dm.useState)(!1), [Rm, lm] = (0, dm.useState)(!1);
+         t: Qm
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
+ ... (24 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L209-L222` → after: `L355-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L355-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L355-L388) · [Before (L209-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L209-L222)

```diff
-       function Im(mm) {
-         const Hm = "screenshot" === mm ? Bm : Am;
-         Hm(!0);
-         const Um = bm ? "normals" : Rm ? "depth" : null;
-         dH.devTools.downloadScene(mm, {
-           width: Pm,
-           height: Fm,
-           colouring: Um
-         }).catch((mm => {
-           console.error("Couldn't download the scene", mm)
-         })).finally((() => {
-           Hm(!1)
-         }))
-       }
+     function Jm(mm) {
+       var xm, Qm, ym;
+       let {
+         existing: Jm,
+         onPublished: Zm
+       } = mm;
+       const {
+         t: km
+       } = (0, bm.A)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, Km.d)(), [Tm, rm] = (0, am.useState)(null), [dm, sm] = (0, am.useState)(0), [Gm, fm] = (0, am.useState)(null !== (xm = null === Jm || void 0 === Jm ? void 0 : Jm.name) && void 0 !== xm ? xm : ""), hm = (0, am.useRef)(Gm), Um = (0, am.useRef)(""), Nm = mm => {
+         hm.current = mm, fm(mm)
+       }, [wm, Im] = (0, am.useState)(null !== (Qm = null === Jm || void 0 === Jm ? void 0 : Jm.description) && void 0 !== Qm ? Qm : ""), Em = (0, am.useRef)(wm), Bm = (0, am.useRef)(""), pm = mm => {
+         Em.current = mm, Im(mm)
+       }, [lm, Mm] = (0, am.useState)(!1), {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L224-L267` → after: `L390-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L390-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L390-L400) · [Before (L224-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L224-L267)

```diff
-         className: "DeveloperToolsCategory",
-         children: [(0, AH.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, AH.jsx)("div", {
-             className: "SettingLabel",
-             children: "Console logs"
-           }), (0, AH.jsx)(wm.d, {
-             onClick: xH.h,
-             children: "Open Console"
-           })]
-         }), (0, AH.jsx)(UH.c, {
-           label: "Disable Ambient Occlusion",
-           checked: Um.disableAmbientOcclusion,
-           onClick: mm => {
-             am.d.setClientEscMenuOptions({
-               disableAmbientOcclusion: mm
- ... (28 more removed lines; see GitHub link above)
+         className: "ShaderPackPublishForm",
+         children: [(0, tm.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: Jm ? km("shaderPackListing:uploadIntro", {
+             minutes: String(Xm.N / 6e4)
+           }) : km("shaderPackListing:publishIntro")
+         }), (0, tm.jsx)(Pm.e, {
+           className: "ShaderPackPublishIntro"
+         }), zm && (0, tm.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: km("shaderPackListing:publishNeedsLogin")
```

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L269-L292` → after: `L402-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L402-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L402-L411) · [Before (L269-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L269-L292)

```diff
-           label: "Hide Nametags",
-           checked: Um.hideNametags,
-           onClick: mm => {
-             am.d.setClientEscMenuOptions({
-               hideNametags: mm
-             })
-           },
-           circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
-         }), dH.devTools.supports("sceneDownload") && (0, AH.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, AH.jsx)(UH.c, {
-             label: "Apply normal-based coloring",
-             checked: bm,
-             onClick: mm => {
-               km(mm), mm && lm(!1)
-             },
- ... (8 more removed lines; see GitHub link above)
+           busy: im,
+           disabled: im || lm,
+           onFiles: mm => {
+             rm(null), qm(mm)
+           }
+         }), Tm && (0, tm.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, tm.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: Tm.pack.manifest.name
```

#### 28. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L294-L308` → after: `L413-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L413-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L413-L426) · [Before (L294-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L294-L308)

```diff
-             className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
-             children: [(0, AH.jsx)("div", {
-               className: "SettingLabel",
-               children: "Screenshot size in pixels (width x height)"
-             }), (0, AH.jsx)(mH.b, {
-               className: "SettingsTextInput SmallTextLight",
-               onValueChange: (mm, Hm) => {
-                 const Um = parseInt(mm) || 6400;
-                 Lm(Um)
-               },
-               placeholderText: "width",
-               maxLength: 10,
-               defaultValue: Pm.toString()
-             }), (0, AH.jsx)("span", {
-               children: "X"
+             className: "ShaderPackPublishPackSize",
+             children: [km("shaderPackListing:sizeValue", {
+               kilobytes: String((0, um.G)(Tm.sourceBytes))
+             }), " \xb7", " ", km("shaderPackListing:filesValue", {
+               files: String(Tm.pack.files.length)
+             })]
+           }), (0, tm.jsx)(Am, {
+             picked: Tm
+           })]
+         }), !Jm && (0, tm.jsxs)(tm.Fragment, {
+           children: [(0, tm.jsxs)("label", {
+             className: "ShaderPackPublishField",
+             children: [(0, tm.jsx)("span", {
+               children: km("general:name")
```

#### 29. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L310-L332` → after: `L428-L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L428-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L428-L436) · [Before (L310-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L310-L332)

```diff
-               className: "SettingsTextInput SmallTextLight",
-               onValueChange: (mm, Hm) => {
-                 const Um = parseInt(mm) || 3600;
-                 hm(Um)
-               },
-               placeholderText: "height",
-               maxLength: 10,
-               defaultValue: Fm.toString()
-             }), (0, AH.jsxs)("div", {
-               className: "DeveloperToolsCategoryExportButtons",
-               children: [(0, AH.jsxs)(wm.d, {
-                 onClick: () => {
-                   Im("screenshot")
-                 },
-                 disabled: Dm,
-                 children: [Dm && (0, AH.jsx)(HH.e, {}), "Download Screenshot"]
- ... (7 more removed lines; see GitHub link above)
+               className: "ShaderPackPublishInput",
+               defaultValue: Gm,
+               maxLength: Xm.H,
+               onValueChange: Nm
+             }, dm), Tm && Cm && (0, tm.jsx)("span", {
+               className: "ShaderPackPublishHint",
+               children: km("shaderPackListing:nameTooShort", {
+                 min: String(Xm.J)
+               })
```

#### 30. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L334-L336` → after: `L438-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L438-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L438-L448) · [Before (L334-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L334-L336)

```diff
-           }), (0, AH.jsx)("div", {
-             className: "SettingBox SettingsBoxWarning",
-             children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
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
```

#### 31. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L338-L365` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L450-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L450-L456) · [Before (L338-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L338-L365)

```diff
-         })]
-       })
-     }
-     var BH = Um(4741),
-       PH = Um(6311),
-       LH = Um(1385),
-       FH = Um(39741),
-       hH = Um(5604),
-       bH = Um(5626),
-       aH = Um(1533),
-       kH = Um(785),
-       RH = Um(1997),
-       lH = Um(5190);
- 
-     function IH() {
-       const {
- ... (12 more removed lines; see GitHub link above)
+         }), Wm && (0, tm.jsx)("div", {
+           className: "ShaderPackPublishNote Error",
+           children: Wm
+         }), (0, tm.jsxs)(Ym.l, {
+           className: "ShaderPackPublishButton",
+           disabled: !Rm,
+           loading: lm,
```

#### 32. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L367-L371` → after: `L458-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L458-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L458-L488) · [Before (L367-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L367-L371)

```diff
-             (0, lH.h)(), Um((0, kH.h)({
-               name: Hm.getPlayerName()
-             }), {
-               state: lH.c
-             })
+             !async function() {
+               var mm;
+               if (!Tm) return;
+               const {
+                 name: xm,
+                 description: Qm
+               } = null !== Jm && void 0 !== Jm ? Jm : {
+                 name: Lm,
+                 description: wm.trim()
+               }, am = {
+                 packId: null !== (mm = null === Jm || void 0 === Jm ? void 0 : Jm.packId) && void 0 !== mm ? mm : null,
+                 name: xm,
+                 description: Qm,
+                 apiVersion: Tm.pack.manifest.apiVersion,
+                 files: (0, nm.v)(Tm.pack.files),
+                 keepCircleShadows: !0 === Tm.pack.manifest.keepCircleShadows
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L374-L375` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L491-L492) · [Before (L374-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L374-L375)

```diff
-             name: "pen"
-           }), " ", mm("general:edit")]
+             name: "upload"
+           }), " ", km(Jm ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
```

#### 34. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L400` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L500) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L400)

```diff
-         preview: Hm
+         picked: Qm
```

#### 35. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L404-L410` → after: `L504-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L504-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L504-L532) · [Before (L404-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L404-L410)

```diff
-       } = (0, Lm.I)(), dm = (0, zH.b)().retiredRankRefundTextKey, xm = (0, JH.j)(Hm, dm), Am = Hm.premiumCurrency.toLocaleString();
-       return (0, AH.jsx)(AH.Fragment, {
-         children: Um(dm, {
-           time: xm,
-           amount: Am,
-           superFriendLimit: (0, ZH.e)([vH.p.rank]),
-           friendLimit: (0, ZH.e)([])
+       } = (0, bm.A)(), {
+         validation: Xm
+       } = Qm;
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
+ ... (13 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L415-L421` → after: `L576-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L576-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L576-L584) · [Before (L415-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L415-L421)

```diff
-     function TH(mm, Hm) {
-       nH.NotificationProvider.showAlertPopup({
-         title: mm,
-         textOpts: Hm,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
-       })
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+       })), Om
```

#### 37. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L424-L426` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L587-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L587-L589) · [Before (L424-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L424-L426)

```diff
-     function eH(mm, Hm, Um) {
-       const dm = Hm instanceof sH.b ? Hm.errorMessageForUser : null;
-       null === dm && console.error(`Retired rank refund: ${mm} failed:`, Hm), TH(null !== dm && void 0 !== dm ? dm : Um)
+     function gm() {
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return Xm
```

#### 38. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16339` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L592) · [Before (L16339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16339)

```diff
-   40082: (mm, Hm, Um) => {
+   11082: (mm, xm, Qm) => {
```

#### 39. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16343-L16354` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L595-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L595-L596) · [Before (L16343-L16354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16343-L16354)

```diff
-       d: () => xm,
-       f: () => Bm,
-       g: () => hm,
-       i: () => Lm,
-       m: () => Dm,
-       n: () => Rm,
-       q: () => lm,
-       s: () => sm,
-       t: () => am,
-       v: () => bm,
-       w: () => Pm,
-       y: () => Fm
+       e: () => Fm,
+       g: () => ym
```

#### 40. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16356-L16392` → after: `L598-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L598-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L598-L604) · [Before (L16356-L16392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16356-L16392)

```diff
-     var dm = Um(151);
-     const xm = "bedwarsHud:",
-       Am = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function Dm(mm) {
-       if ("" !== mm) return {
-         "--team": (0, dm.E)(mm),
-         "--teamText": (0, dm.F)(mm)
-       }
-     }
- 
-     function Bm(mm) {
-       return `${(0,dm.A)(mm)} Bed`
-     }
- 
-     function Pm(mm) {
- ... (21 more removed lines; see GitHub link above)
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
+     const Ym = 100,
+       cm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 41. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16395-L16410` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L607-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L607-L617) · [Before (L16395-L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16395-L16410)

```diff
-       switch (mm) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-         case "slowerRespawns":
-           return null
+       var xm;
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
```

#### 42. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16420-L16422` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L622-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L622-L623) · [Before (L16420-L16422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16420-L16422)

```diff
-       return km.has(Hm) ? mm(`${xm}upgrade_${Hm}`, {
-         level: (0, dm.x)(Um)
-       }) : mm("alarm" === Hm && Um >= 2 ? `${xm}upgrade_recallAlarm` : `${xm}upgrade_${Hm}`)
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
+       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
```

#### 43. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16424-L16430` → after: `L625-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L625-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L625-L637) · [Before (L16424-L16430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16424-L16430)

```diff
- 
-     function lm(mm) {
-       return mm.chest ? null : Am.map((Hm => {
-         let Um = 0;
-         for (const xm of mm.player) {
-           var dm;
-           if ((null === xm || void 0 === xm ? void 0 : xm.name) === Hm) Um += null !== (dm = xm.amount) && void 0 !== dm ? dm : 1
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
```

#### 44. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16432-L16527` → after: `L639-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L639-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L639-L669) · [Before (L16432-L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16432-L16527)

```diff
-         return Um
-       })).join(",")
-     }
- 
-     function Im(mm) {
-       return mm.split(",").map(Number)
-     }
- 
-     function Nm(mm, Hm) {
-       const Um = null === Hm ? void 0 : Im(Hm);
-       return Object.fromEntries(Am.map(((Hm, dm) => {
-         var xm;
-         const Am = mm[Hm],
-           Dm = null !== (xm = null === Am || void 0 === Am ? void 0 : Am.amount) && void 0 !== xm ? xm : 0,
-           Bm = null === Am || void 0 === Am ? void 0 : Am.inventoryAmount;
-         return [Hm, Um && void 0 !== Bm ? Math.max(0, Dm + Um[dm] - Bm) : Dm]
- ... (80 more removed lines; see GitHub link above)
+       }(Om);
+       if (!nm) return null;
+       let Ym = !1;
+       nm.lost.then((() => {
+         Ym = !0
+       }));
+       try {
+         const Qm = await Promise.all(xm.validationModules.map((xm => async function(mm, xm, Qm) {
+           xm.pushErrorScope("validation");
+           const am = xm.createShaderModule({
+               code: Qm.code
+             }),
+             Xm = xm.popErrorScope(),
+             {
+               messages: Om
+             } = await am.getCompilationInfo(),
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16557-L16822` → after: `L673-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L673-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L673-L686) · [Before (L16557-L16822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L16557-L16822)

```diff
-       const Um = await Rm(mm, Hm);
-       if ("taken" !== Um.outcome) return Um;
-       for (const dm of Im) {
-         const Um = lm(Hm, dm),
-           xm = await Rm(mm, Um);
-         if ("taken" !== xm.outcome) return xm
-       }
-       return {
-         outcome: "taken"
-       }
-     }
-   },
-   39942: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       d: () => Am,
- ... (250 more removed lines; see GitHub link above)
+       var Qm, am;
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

#### 46. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17012-L17045` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L689) · [Before (L17012-L17045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17012-L17045)

```diff
-     function xm(mm) {
-       let Hm, Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof mm) {
-         if (!Number.isFinite(mm)) return "0";
-         if (Math.abs(mm) < 100) {
-           const Hm = mm < 0 ? "-" : "",
-             Um = Math.abs(mm);
-           return Um >= 10 ? `${Hm}${Um.toFixed(1).replace(/\.0$/,"")}` : `${Hm}${Um.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         Hm = BigInt(Math.floor(mm))
-       } else Hm = mm;
-       const xm = Hm < 0n ? -Hm : Hm,
-         Am = Hm < 0n ? "-" : "",
-         Dm = xm.toString();
-       if (Dm.length <= Um) return `${Am}${Dm}`;
-       const Bm = 3 * Math.floor((Dm.length - 1) / 3);
- ... (18 more removed lines; see GitHub link above)
+     function bm(mm, xm, Qm) {
```

#### 47. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17047-L17048` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L691-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L691-L696) · [Before (L17047-L17048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17047-L17048)

```diff
-         threshold: Number(Hm),
-         suffix: Um
+         headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
+         ok: 0 === xm.length,
+         errors: xm.slice(0, Ym),
+         moreErrors: Math.max(0, xm.length - Ym),
+         offInStrict: Qm.offInStrict,
+         warnings: Qm.warnings
```

#### 48. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17127` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L700) · [Before (L17127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17127)

```diff
-   10451: (mm, Hm, Um) => {
+   8762: (mm, xm, Qm) => {
```

#### 49. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17199-L17200` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L711) · [Before (L17199-L17200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17199-L17200)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 50. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17219` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L730) · [Before (L17219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17219)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 51. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17228` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L739) · [Before (L17228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17228)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 52. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17236` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L747) · [Before (L17236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17236)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 53. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17239` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L750) · [Before (L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17239)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 54. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17265` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L776) · [Before (L17265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17265)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 55. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L17300` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/163.js#L811) · [Before (L17300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/163.js#L17300)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 167, 206];
+ export const ids = [164, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8811: (mm, Hm, Um) => {
+   39846: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6` → after: `L6-L16471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L16471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L6-L16471) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L6)

```diff
-       d: () => dm.j,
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
+ ... (16450 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L8` → after: `L16473-L16588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16473-L16588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16473-L16588) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L8)

```diff
-       i: () => dm.v
+       i: () => nm,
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
+ ... (100 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16590) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L10)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L16` → after: `L16596-L16609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16596-L16609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16596-L16609) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L16)

```diff
-   44675: (mm, Hm, Um) => {
+   11097: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm,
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
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L19-L39` → after: `L16613-L16652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16613-L16652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16613-L16652) · [Before (L19-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L19-L39)

```diff
-       installListedShaderPack: () => bm
-     });
-     var dm = Um(11013),
-       xm = Um(8818),
-       Am = Um(1478),
-       Dm = Um(11061),
-       Bm = Um(8811),
-       Pm = Um(6419),
-       Lm = Um(6431),
-       Fm = Um(11107),
-       hm = Um(11093);
-     async function bm(mm) {
-       const Hm = await (0, Dm.loadPageShaderPackCompiler)();
-       if (null === Hm) return {
-         kind: "failed",
-         reason: "compiler"
- ... (5 more removed lines; see GitHub link above)
+       h: () => Vm,
+       j: () => bm
+     });
+     var am = Qm(433),
+       Xm = Qm(1518),
+       Om = Qm(1485),
+       nm = Qm(1397),
+       gm = Qm(2397);
+     const Ym = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function cm(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L43-L89` → after: `L16663-L16688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16663-L16688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16663-L16688) · [Before (L43-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L43-L89)

```diff
-       const Um = await async function(mm) {
-         let {
-           packId: Hm,
-           sourceHash: Um
-         } = mm;
-         try {
-           const mm = await fetch(`${Am.clientSideServerUrls.s3Url}/${(0,dm.Q)(Hm,Um)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!mm.ok) return console.error(`Failed to download shader pack ${Hm} (${mm.status})`), null;
-           const xm = await mm.json();
-           return "object" !== typeof xm || null === xm ? (console.error(`Shader pack ${Hm}'s source isn't an object`), null) : xm
-         } catch (xm) {
-           return console.error(`Failed to download shader pack ${Hm}`, xm), null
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

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L91-L95` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16690) · [Before (L91-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L91-L95)

```diff
-         kind: "loaded",
-         stored: (0, Fm.toStoredShaderPack)(am, bm, {
-           packId: mm.packId,
-           sourceHash: mm.sourceHash
-         })
+         outcome: "taken"
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L99` → after: `L16694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16694) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L99)

```diff
-   11078: (mm, Hm, Um) => {
+   39648: (mm, xm, Qm) => {
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L102` → after: `L16697-L16698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16697-L16698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16697-L16698) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L102)

```diff
-       shaderPackTextures: () => Bm
+       g: () => Om,
+       i: () => nm
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L104-L106` → after: `L16700-L16729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16700-L16729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16700-L16729) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L104-L106)

```diff
-     var dm = Um(8818);
-     let xm = null,
-       Am = null;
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

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L109-L116` → after: `L16732-L16733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16732-L16733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16732-L16733) · [Before (L109-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L109-L116)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: Hm,
-           textureNameToIndex: Um,
-           textureAnimationData: Am
-         } = mm;
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
-       })), Am
+       var mm;
+       return null === (mm = am.e.get("showDistantNametags")) || void 0 === mm || mm
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L120` → after: `L16737-L16753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16737-L16753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L16737-L16753) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L120)

```diff
-       if (null === xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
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

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L124` → after: `L17208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17208) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L124)

```diff
-   11093: (mm, Hm, Um) => {
+   10417: (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L127-L128` → after: `L17211-L17214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17211-L17214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17211-L17214) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L127-L128)

```diff
-       f: () => am,
-       i: () => hm
+       c: () => um,
+       g: () => bm,
+       h: () => ym,
+       k: () => em
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L130-L136` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17216-L17222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17216-L17222) · [Before (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L130-L136)

```diff
-     var dm = Um(6435),
-       xm = Um(11102),
-       Am = Um(11107),
-       Dm = Um(11078),
-       Bm = Um(807);
-     const Pm = 100,
-       Lm = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L140-L150` → after: `L17226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17226) · [Before (L140-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L140-L150)

```diff
-       const Um = null !== (Hm = mm.warnings) && void 0 !== Hm ? Hm : [],
-         dm = mm.errors.length > 0 && 0 === mm.moreErrors && mm.errors.every((mm => null !== mm.file && Lm.some((Hm => mm.message.includes(Hm))) && Um.some((Hm => Hm.file === mm.file && Hm.line === mm.line))));
-       return dm ? {
-         forWarnings: dm,
-         errors: Um,
-         warnings: []
-       } : {
-         forWarnings: dm,
-         errors: mm.errors,
-         warnings: Um
-       }
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L153-L155` → after: `L17229-L17230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17229-L17230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17229-L17230) · [Before (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L153-L155)

```diff
-     function hm(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Bm.y)();
-       return bm(mm, mm.GV(Hm, (0, Dm.shaderPackTextures)()), Um, dm)
+     function ym(mm) {
+       return cm.has(mm)
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L157-L202` → after: `L17232-L17234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17232-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17232-L17234) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L157-L202)

```diff
-     async function bm(mm, Hm, Um, xm) {
-       if (Hm.errors.length > 0) return km(mm, Hm.errors, Hm);
-       const Am = await
-       function(mm) {
-         return (0, Bm.b)(mm, "validate the shader pack")
-       }(xm);
-       if (!Am) return null;
-       if (void 0 !== Um && (0, dm.s)(Um)) return km(mm, [], Hm);
-       const Dm = await async function(mm) {
-         try {
-           return await mm.requestDevice()
-         } catch (Hm) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hm), null
-         }
-       }(Am);
-       if (!Dm) return null;
- ... (30 more removed lines; see GitHub link above)
+ 
+     function em(mm) {
+       return Km(mm) || ym(mm)
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L204-L218` → after: `L17236-L17239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17236-L17239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17236-L17239) · [Before (L204-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L204-L218)

```diff
-     async function am(mm, Hm) {
-       var Um, dm;
-       let Pm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Hm.GV((0, Am.storedShaderPackFiles)(mm), (0, Dm.shaderPackTextures)());
-       if (!(0, Am.shaderPackNeedsCheck)(mm, Hm) || (0, Am.isOtherApiVersion)(mm) || null !== (Um = mm.validation) && void 0 !== Um && Um.failedInGame) return mm;
-       const Lm = await bm(Hm, Pm(), (0, xm.shippedPresetOf)(mm), (0, Bm.y)());
-       if (!Lm) return mm;
-       const Fm = !1 === (null === (dm = mm.validation) || void 0 === dm ? void 0 : dm.ok) && !mm.validation.fromRecheck,
-         hm = {
-           ...mm,
-           validation: Fm ? Lm : {
-             ...Lm,
-             fromRecheck: !0
-           }
-         };
-       return await (0, Am.replaceShaderPack)(mm, hm, Hm) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), hm
+     const Fm = ["SuperGem", "MemberCore"];
+ 
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L221-L229` → after: `L17243-L17249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17243-L17249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17243-L17249) · [Before (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L221-L229)

```diff
-     function km(mm, Hm, Um) {
-       return {
-         headerVersion: (0, Am.pageShaderPackValidationVersion)(mm),
-         ok: 0 === Hm.length,
-         errors: Hm.slice(0, Pm),
-         moreErrors: Math.max(0, Hm.length - Pm),
-         offInStrict: Um.offInStrict,
-         warnings: Um.warnings
-       }
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
+     }
+ 
+     function um(mm) {
+       var xm, Qm;
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L232` → after: `L17252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17252) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L232)

```diff
-   8818: (mm, Hm, Um) => {
+   10422: (mm, xm, Qm) => {
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L237` → after: `L17255-L17317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17255-L17317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17255-L17317) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L237)

```diff
-       g: () => Dm,
+       f: () => Xm
+     });
+     const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10575: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       i: () => Om
+     });
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
+   },
+   39912: (mm, xm, Qm) => {
+     Qm.d(xm, {
+ ... (47 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L242-L243` → after: `L17325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17325) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L242-L243)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L262` → after: `L17344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17344) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L262)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L271` → after: `L17353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17353) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L271)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L279` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17361) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L279)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 29. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L282` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17364) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L282)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 30. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L308` → after: `L17390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17390) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L308)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 31. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L343` → after: `L17425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R17425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L17425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/164.js#L17425) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/164.js#L343)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 167, 206, 207, 210];
+ export const ids = [165, 168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   8811: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L7-L8) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L7-L8)

```diff
-       g: () => xm,
-       i: () => dm.v
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L10)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L16-L205` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L16) · [Before (L16-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L16-L205)

```diff
-   11107: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       forgetOwnShaderPack: () => Mm,
-       forgetShaderPackActiveHint: () => zm,
-       isOtherApiVersion: () => Zm,
-       isShaderPackActive: () => tm,
-       loadOwnShaderPack: () => pm,
-       pageShaderPackValidationVersion: () => Cm,
-       reconcileStoredShaderPackHint: () => om,
-       removeShaderPack: () => cm,
-       removeShaderPackIf: () => Xm,
-       replaceShaderPack: () => Km,
-       restoreOwnShaderPack: () => sm,
-       saveShaderPack: () => Im,
-       shaderPackNeedsCheck: () => nm,
-       storedPackOutcome: () => jm,
- ... (174 more removed lines; see GitHub link above)
+   44316: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L210` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L104) · [Before (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L210)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L215` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L109) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L215)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L221` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L115) · [Before (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L221)

```diff
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L230` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L124) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L230)

```diff
-   8818: (mm, Hm, Um) => {
+   11082: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L235` → after: `L127-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L127-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L127-L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L235)

```diff
-       g: () => Dm,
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
+       return am ? {
+ ... (93 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L240-L241` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L243) · [Before (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L240-L241)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L260` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L262) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L260)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L269` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L271) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L269)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L277` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L279) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L277)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 15. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L280` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L282) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L280)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 16. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L306` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L308) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L306)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 17. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L341` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/165.js#L343) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/165.js#L341)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L2)

```diff
- export const ids = [166, 167, 206];
+ export const ids = [166, 168, 207, 208, 211];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   8811: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L7-L8) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L7-L8)

```diff
-       g: () => xm,
-       i: () => dm.v
+       f: () => Xm,
+       j: () => am.o
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L10)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L16) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L16)

```diff
-   43023: (mm, Hm, Um) => {
+   11093: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L21` → after: `L18-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L18-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L18-L34) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L18-L21)

```diff
-       ShaderPackPage: () => am,
-       harnessShaderPackMode: () => Im,
-       setHarnessUrlShaderPack: () => lm,
-       shaderPackPage: () => Rm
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

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L23-L38` → after: `L36-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L36-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L36-L53) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L23-L38)

```diff
-     var dm = Um(92),
-       xm = (Um(6413), Um(6435)),
-       Am = Um(6419),
-       Dm = (Um(8811), Um(6409)),
-       Bm = Um(1072),
-       Pm = Um(11114),
-       Lm = Um(6392),
-       Fm = Um(6431);
-     Um(11078);
-     const hm = {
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

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L40-L42` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L55-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L55-L133) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L40-L42)

```diff
-       },
-       bm = {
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

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L44-L142` → after: `L135-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L135-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L135-L180) · [Before (L44-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L44-L142)

```diff
-     class am {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, Dm.i)(dm.featureFlags.settings.canUseShaderPacks) && !(0, Fm.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), km().then((mm => {
-             mm && (0, Bm.h)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, Bm.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, Dm.f)(dm.featureFlags.settings.canUseShaderPacks)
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

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L145` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L183-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L183-L189) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L145)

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

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L148` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L192) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L148)

```diff
-   11114: (mm, Hm, Um) => {
+   11097: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L150-L151` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L194-L195) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L150-L151)

```diff
-       e: () => xm,
-       f: () => Am
+       b: () => Xm,
+       d: () => Om
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L153` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L197) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L153)

```diff
-     var dm = Um(25);
+     var am = Qm(32);
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L161` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L205) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L161)

```diff
-   11078: (mm, Hm, Um) => {
+   11074: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L163` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L207) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L163)

```diff
-       d: () => Dm,
+       c: () => nm,
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L166` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L210) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L166)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L171` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L215) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L171)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L177` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L221) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L177)

```diff
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L186` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L230) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L186)

```diff
-   8818: (mm, Hm, Um) => {
+   8762: (mm, xm, Qm) => {
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L188-L191` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L232-L233) · [Before (L188-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L188-L191)

```diff
-       A: () => Fm,
-       E: () => bm,
-       c: () => Bm,
-       g: () => Dm,
+       e: () => gm,
+       h: () => nm,
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L196-L197` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L241) · [Before (L196-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L196-L197)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 22. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L216` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L260) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L216)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 23. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L225` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L269) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L225)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 24. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L233` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L277) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L233)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 25. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L236` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L280) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L236)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 26. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L262` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L306) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L262)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 27. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L297` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/166.js#L341) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/166.js#L297)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 206];
+ export const ids = [167, 168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L4)

```diff
-   11078: (mm, Hm, Um) => {
+   8753: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L6` → after: `L6-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L6-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L6-L163) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L6)

```diff
-       d: () => Dm,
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

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L9` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L166) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L9)

```diff
-     var dm = Um(8818);
+     var am = Qm(8762);
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L14` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L171) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L14)

```diff
-       return Am ??= Promise.all([Um.e(102), Um.e(178)]).then((() => Um(44663))).then((mm => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L20` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L177) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L20)

```diff
-         return xm ??= (0, dm.n)(Um, Am, Hm), xm
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L29` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L186) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L29)

```diff
-   8818: (mm, Hm, Um) => {
+   8762: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L31-L34` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L188-L189) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L31-L34)

```diff
-       A: () => Fm,
-       E: () => bm,
-       c: () => Bm,
-       g: () => Dm,
+       e: () => gm,
+       h: () => nm,
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L39-L40` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L197) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L39-L40)

```diff
-       w: () => Am,
-       y: () => Lm
+       x: () => em
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L59` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L216) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L59)

```diff
-         if ("string" !== typeof dm) return `${Um} isn't text.`;
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L68` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L225) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L68)

```diff
-           if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
+           if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L76` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L233) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L76)

```diff
-             if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
+             if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L79` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L236) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L79)

```diff
-           return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
+           return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L105` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L262) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L105)

```diff
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L140` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/167.js#L297) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/167.js#L140)

```diff
-           return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L3)

```diff
- export const ids = [168];
+ export const ids = [168, 207];
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L5-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L4-L7) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L5-L13)

```diff
-   10223: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       Graph: () => rm,
-       debug: () => ZU,
-       default: () => nU,
-       graphlib: () => Am,
-       layout: () => kU,
-       util: () => CU,
-       version: () => DH
+   11074: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       shaderPackTextures: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L15-L614` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L9-L11) · [Before (L15-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L15-L614)

```diff
-     var dm = Object.defineProperty,
-       xm = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? dm(mm, Hm, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Um
-       }) : mm[Hm] = Um)(mm, "symbol" != typeof Hm ? Hm + "" : Hm, Um),
-       Am = {};
-     ((mm, Hm) => {
-       for (var Um in Hm) dm(mm, Um, {
-         get: Hm[Um],
-         enumerable: !0
-       })
-     })(Am, {
-       Graph: () => rm,
-       alg: () => Im
- ... (584 more removed lines; see GitHub link above)
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L616-L625` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L13-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L13-L20) · [Before (L616-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L616-L625)

```diff
-     function om(mm, Hm, Um, dm, xm) {
-       Array.isArray(Hm) || (Hm = [Hm]);
-       let Am = Hm => {
-           var Um;
-           return null != (Um = mm.isDirected() ? mm.successors(Hm) : mm.neighbors(Hm)) ? Um : []
-         },
-         Dm = {};
-       return Hm.forEach((function(Hm) {
-         if (!mm.hasNode(Hm)) throw new Error("Graph does not have node: " + Hm);
-         xm = zm(mm, Hm, "post" === Um, Dm, Am, dm, xm)
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

#### 5. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L629-L677` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L24-L25) · [Before (L629-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L629-L677)

```diff
-     function zm(mm, Hm, Um, dm, xm, Am, Dm) {
-       return Hm in dm || (dm[Hm] = !0, Um || (Dm = Am(Dm, Hm)), xm(Hm).forEach((function(Hm) {
-         Dm = zm(mm, Hm, Um, dm, xm, Am, Dm)
-       })), Um && (Dm = Am(Dm, Hm))), Dm
-     }
- 
-     function Jm(mm, Hm, Um) {
-       return om(mm, Hm, Um, (function(mm, Hm) {
-         return mm.push(Hm), mm
-       }), [])
-     }
- 
-     function um(mm, Hm) {
-       return Jm(mm, Hm, "post")
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+     function gm() {
+       if (null === Xm) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 6. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L680-L713` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L28-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L28-L42) · [Before (L680-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L680-L713)

```diff
- 
-     function Sm(mm, Hm, Um, dm) {
-       return function(mm, Hm, Um, dm) {
-         if (void 0 === Um) return Qm(mm, Hm, Um, dm);
-         let xm = !1,
-           Am = mm.nodes();
-         for (let Dm = 0; Dm < Am.length; Dm++) {
-           let Bm = Am[Dm];
-           if (void 0 === Bm) continue;
-           let Pm = dm(Bm);
-           for (let mm = 0; mm < Pm.length; mm++) {
-             let Hm = Pm[mm];
-             if (!Hm) continue;
-             let dm = Hm.v === Bm ? Hm.v : Hm.w;
-             Um({
-               v: dm,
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

#### 7. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L716-L737` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L45) · [Before (L716-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L716-L737)

```diff
-       let Hm = new rm({
-         multigraph: mm.isMultigraph()
-       }).setGraph(mm.graph());
-       return mm.nodes().forEach((Um => {
-         mm.children(Um).length || Hm.setNode(Um, mm.node(Um))
-       })), mm.edges().forEach((Um => {
-         Hm.setEdge(Um, mm.edge(Um))
-       })), Hm
-     }
- 
-     function Em(mm, Hm) {
-       let Um, dm, xm = mm.x,
-         Am = mm.y,
-         Dm = Hm.x - xm,
-         Bm = Hm.y - Am,
-         Pm = mm.width / 2,
- ... (6 more removed lines; see GitHub link above)
+       return mm === am
```

#### 8. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L741-L771` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L49) · [Before (L741-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L741-L771)

```diff
-       let Hm = HH(Gm(mm) + 1).map((() => []));
-       return mm.nodes().forEach((Um => {
-         let dm = mm.node(Um),
-           xm = dm.rank;
-         void 0 !== xm && (Hm[xm] || (Hm[xm] = []), Hm[xm][dm.order] = Um)
-       })), Hm
-     }
- 
-     function Wm(mm, Hm, Um, dm) {
-       let xm = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (xm.rank = Um, xm.order = dm), gm(mm, "border", xm, Hm)
-     }
-     var Om = 65535;
- ... (15 more removed lines; see GitHub link above)
+       return [...mm.features]
```

#### 9. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L775-L787` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L56-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L56-L63) · [Before (L775-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L775-L787)

```diff
-       let Hm = mm.nodes().map((Hm => {
-         let Um = mm.node(Hm).rank;
-         return void 0 === Um ? Number.MIN_VALUE : Um
-       }));
-       return fm(Math.max, Hm)
-     }
- 
-     function wm(mm, Hm) {
-       let Um = Date.now();
-       try {
-         return Hm()
-       } finally {
-         console.log(mm + " time: " + (Date.now() - Um) + "ms")
+       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
+       const xm = [];
+       for (const [Qm, am] of Object.entries(mm)) {
+         if ("string" !== typeof am) return `${Qm} isn't text.`;
+         xm.push({
+           path: Qm,
+           source: am
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L797-L806` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L84-L85) · [Before (L797-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L797-L806)

```diff
-       return mm + "" + ++im
-     }
- 
-     function HH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == Hm && (Hm = mm, mm = 0);
-       let dm = mm => mm < Hm;
-       Um < 0 && (dm = mm => Hm < mm);
-       let xm = [];
-       for (let Am = mm; dm(Am); Am += Um) xm.push(Am);
+       const xm = {};
+       for (const Qm of mm) xm[Qm.path] = Qm.source;
```

#### 11. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L811-L842` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L90) · [Before (L811-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L811-L842)

```diff
-       let Um = {};
-       for (let dm of Hm) void 0 !== mm[dm] && (Um[dm] = mm[dm]);
-       return Um
-     }
- 
-     function dH(mm, Hm) {
-       let Um;
-       return Um = "string" == typeof Hm ? mm => mm[Hm] : Hm, Object.entries(mm).reduce(((mm, Hm) => {
-         let [dm, xm] = Hm;
-         return mm[dm] = Um(xm, dm), mm
-       }), {})
-     }
-     var xH = "\0";
- 
-     function AH(mm, Hm, Um) {
-       var dm, xm, Am, Dm, Bm, Pm;
- ... (16 more removed lines; see GitHub link above)
+       return mm < xm ? -1 : mm > xm ? 1 : 0
```

#### 12. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L847-L985` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L94-L97) · [Before (L847-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L847-L985)

```diff
-       mm._prev._next = mm._next, mm._next._prev = mm._prev, delete mm._next, delete mm._prev
-     }
- 
-     function PH(mm, Hm) {
-       if ("_next" !== mm && "_prev" !== mm) return Hm
-     }
-     var LH = class {
-         constructor() {
-           xm(this, "_sentinel");
-           let mm = {};
-           mm._next = mm._prev = mm, this._sentinel = mm
-         }
-         dequeue() {
-           let mm = this._sentinel,
-             Hm = mm._prev;
-           if (Hm !== mm) return BH(Hm), Hm
- ... (123 more removed lines; see GitHub link above)
+       const xm = new TextEncoder;
+       let Qm = 0;
+       for (const {
+           source: am
```

#### 13. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L987-L1044` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L99) · [Before (L987-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L987-L1044)

```diff
-         let Bm = Am;
-         return Hm && "function" == typeof Hm.node && (Bm = Dm), mm.sources().forEach(Bm), mm.nodes().forEach(Bm), Um
-       }(mm, null != Hm ? Hm : null)).forEach((Hm => {
-         let Um = mm.edge(Hm);
-         mm.removeEdge(Hm), Um.forwardName = Hm.name, Um.reversed = !0, mm.setEdge(Hm.w, Hm.v, Um, mH("rev"))
-       }))
-     }
- 
-     function RH(mm) {
-       mm.graph().dummyChains = [], mm.edges().forEach((Hm => function(mm, Hm) {
-         let Um, dm, xm, Am = Hm.v,
-           Dm = mm.node(Am).rank,
-           Bm = Hm.w,
-           Pm = mm.node(Bm).rank,
-           Lm = Hm.name,
-           Fm = mm.edge(Hm),
- ... (42 more removed lines; see GitHub link above)
+         of mm) Qm += xm.encode(am).byteLength;
```

#### 14. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1075-L1122` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L104-L107) · [Before (L1075-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L1075-L1122)

```diff
-       mm = function(mm) {
-         let Hm = (new rm).setGraph(mm.graph());
-         return mm.nodes().forEach((Um => Hm.setNode(Um, mm.node(Um)))), mm.edges().forEach((Um => {
-           let dm = Hm.edge(Um.v, Um.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             xm = mm.edge(Um);
-           Hm.setEdge(Um.v, Um.w, {
-             weight: dm.weight + xm.weight,
-             minlen: Math.max(dm.minlen, xm.minlen)
-           })
-         })), Hm
-       }(mm), lH(mm);
-       let Hm, Um, dm = NH(mm);
-       for (tH(dm), vH(dm, mm); Hm = ZH(dm);) Um = CH(dm, mm, Hm), nH(dm, mm, Hm, Um)
- ... (32 more removed lines; see GitHub link above)
+       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
+       if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
+       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
+       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
```

#### 15. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1126-L1283` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L112-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L112-L119) · [Before (L1126-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L1126-L1283)

```diff
-       arguments.length < 2 && (Hm = mm.nodes()[0]), jH(mm, {}, 1, Hm)
-     }
- 
-     function jH(mm, Hm, Um, dm, xm) {
-       let Am = Um,
-         Dm = mm.node(dm);
-       Hm[dm] = !0;
-       let Bm = mm.neighbors(dm);
-       return Bm && Bm.forEach((xm => {
-         Object.hasOwn(Hm, xm) || (Um = jH(mm, Hm, Um, xm, dm))
-       })), Dm.low = Am, Dm.lim = Um++, xm ? Dm.parent = xm : delete Dm.parent, Um
-     }
- 
-     function ZH(mm) {
-       return mm.edges().find((Hm => mm.edge(Hm).cutvalue < 0))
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

#### 16. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1285-L1326` → after: `L121-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L121-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L121-L132) · [Before (L1285-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L1285-L1326)

```diff
-       let Lm = Wm(mm, "_bt"),
-         Fm = Wm(mm, "_bb"),
-         hm = mm.node(Dm);
-       mm.setParent(Lm, Dm), hm.borderTop = Lm, mm.setParent(Fm, Dm), hm.borderBottom = Fm, Pm.forEach((Bm => {
-         var Pm;
-         SH(mm, Hm, Um, dm, xm, Am, Bm);
-         let hm = mm.node(Bm),
-           bm = hm.borderTop ? hm.borderTop : Bm,
-           am = hm.borderBottom ? hm.borderBottom : Bm,
-           km = hm.borderTop ? dm : 2 * dm,
-           Rm = bm !== am ? 1 : xm - (null != (Pm = Am[Dm]) ? Pm : 0) + 1;
-         mm.setEdge(Lm, bm, {
-           weight: km,
-           minlen: Rm,
-           nestingEdge: !0
-         }), mm.setEdge(am, Fm, {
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

#### 17. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1328-L1664` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L134-L137) · [Before (L1328-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L1328-L1664)

```diff
-         Bm = xm[Hm][Am - 1],
-         Pm = gm(mm, "border", Dm, Um);
-       xm[Hm][Am] = Pm, mm.setParent(Pm, dm), Bm && mm.setEdge(Bm, Pm, {
-         weight: 1
-       })
-     }
- 
-     function yH(mm) {
-       var Hm;
-       let Um = null == (Hm = mm.graph().rankdir) ? void 0 : Hm.toLowerCase();
-       ("bt" === Um || "rl" === Um) && function(mm) {
-         mm.nodes().forEach((Hm => WH(mm.node(Hm)))), mm.edges().forEach((Hm => {
-           var Um;
-           let dm = mm.edge(Hm);
-           null == (Um = dm.points) || Um.forEach(WH), Object.hasOwn(dm, "y") && WH(dm)
-         }))
- ... (321 more removed lines; see GitHub link above)
+         gm = new Set(Xm.map((mm => {
+           let [xm] = mm;
+           return nm(xm)?.root ?? xm
+         }))),
```

#### 18. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L1666-L2077` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L139-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L139-L141) · [Before (L1666-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L1666-L2077)

```diff
-           dm.has(mm) || dm.set(mm, []), dm.get(mm).push(Hm)
-         };
-       for (let Am of mm.nodes()) {
-         let Hm = mm.node(Am);
-         if ("number" == typeof Hm.rank && xm(Hm.rank, Am), "number" == typeof Hm.minRank && "number" == typeof Hm.maxRank)
-           for (let mm = Hm.minRank; mm <= Hm.maxRank; mm++) mm !== Hm.rank && xm(mm, Am)
-       }
-       return Hm.map((function(Hm) {
-         return UU(mm, Hm, Um, dm.get(Hm) || [])
-       }))
-     }
- 
-     function AU(mm, Hm, Um, dm) {
-       let xm = !0,
-         Am = new rm;
-       mm.forEach((function(mm) {
- ... (396 more removed lines; see GitHub link above)
+           const am = mm.replace(/_?0$/, "");
+           return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
+         },
```

#### 19. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2079-L2083` → after: `L143-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L143-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L143-L154) · [Before (L2079-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L2079-L2083)

```diff
-       xm.forEach((Hm => {
-         let Um = mm.node(Hm);
-         Um && Um.rankdir && Am[Hm] && Bm.set(Hm, (mm.children(Hm) || []).filter((mm => mm !== Hm)))
-       }));
-       let Pm = new Set([...Bm.values()].flat()),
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

#### 20. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2085-L2177` → after: `L156-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L156-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L156-L180) · [Before (L2085-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L2085-L2177)

```diff
-       Bm.forEach(((Hm, Um) => {
-         Pm.has(Um) || Lm.set(Um, (Hm => {
-           let Um = [],
-             dm = (mm.children(Hm) || []).filter((mm => mm !== Hm));
-           for (; dm.length > 0;) {
-             let Hm = dm.shift();
-             Um.push(Hm), (mm.children(Hm) || []).filter((mm => mm !== Hm)).forEach((mm => dm.push(mm)))
-           }
-           return Um
-         })(Um))
-       }));
-       let Fm = new Set([...Lm.values()].flat()),
-         hm = mm => {
-           for (let [Hm, Um] of Lm)
-             if (Um.includes(mm)) return Hm;
-           return mm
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

#### 21. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2179-L2488` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L182-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L182-L203) · [Before (L2179-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L2179-L2488)

```diff
-             node: dm,
-             parent: xm
-           } = Hm;
-           mm.setNode(Um, dm), void 0 !== xm && mm.setParent(Um, xm)
-         })), Dm.forEach((Hm => {
-           let {
-             edge: Um,
-             label: dm
-           } = Hm;
-           mm.setEdge(Um, dm)
-         })), dm.nodes().forEach((Hm => {
-           if (Hm === Um) return;
-           let xm = dm.node(Hm),
-             Am = mm.node(Hm);
-           Am && xm && "number" == typeof xm.x && "number" == typeof xm.y && (Am.x = Fm + (xm.x - bm), Am.y = hm + (xm.y - am))
-         })), delete Lm._dagreClusterSubgraph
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

#### 22. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L2490-L2493` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/168.js#L205-L207) · [Before (L2490-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/168.js#L2490-L2493)

```diff
-         }))
-       }(mm))), {
-         graph: mm,
-         rawNodes: Lm
+         })),
+         aliases: [...Fm.values()],
+         layers: ym
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L112` → after: `L5-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L5-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L5-L102) · [Before (L4-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L4-L112)

```diff
-     10269: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         c: () => Jm,
-         f: () => Lm,
-         j: () => bm,
-         n: () => Xm,
-         p: () => rm,
-         s: () => Im,
-         t: () => hm,
-         u: () => Pm,
-         x: () => Rm,
-         z: () => Cm
-       });
-       var dm = Um(10237),
-         xm = Um(10277);
-       const Am = {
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

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L114-L119` → after: `L104-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L104-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L104-L141) · [Before (L114-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L114-L119)

```diff
-           if (!Dm.has(Hm)) continue;
-           const Mm = bm.flatMap((mm => {
-               const Hm = Lm(mm, Rm);
-               return null === Hm ? [] : [Hm]
-             })),
-             Km = 0 === Mm.length ? void 0 : (null !== (lm = Um.calls) && void 0 !== lm ? lm : []).find((mm => mm.name === Hm && (0, xm.i)(mm.where) === km && mm.strings.join("\n") === Mm.join("\n") && (void 0 === mm.line || hm(bm[0], mm.line, km, Um)) && (Fm || void 0 === mm.line … [truncated]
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

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L121-L124` → after: `L143-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L143-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L143-L218) · [Before (L121-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L121-L124)

```diff
-           if (void 0 !== Km) return {
-             where: Km.where,
-             line: null !== (sm = Km.line) && void 0 !== sm ? sm : null,
-             text: Km.strings.join(", ")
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

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L127` → after: `L242-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L242-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L242-L257) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L127)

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

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L129-L130` → after: `L259-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L259-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L259-L379) · [Before (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L129-L130)

```diff
-       const am = /^\s*api\.\w+\s*\(/,
-         km = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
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

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L152` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L381-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L381-L383) · [Before (L132-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L132-L152)

```diff
-       function Rm(mm, Hm, Um) {
-         if (null === mm || mm.length > dm.z) return null;
-         const xm = mm.split("\n"),
-           Am = [],
-           Dm = [];
-         let Bm = "";
-         for (const dm of xm) {
-           const mm = lm(dm) && !Nm(Bm) ? bm(dm, Hm, Um) : null;
-           null !== mm && sm(dm, mm, Um) ? Am.push({
-             line: dm.trim(),
-             done: mm
-           }) : Dm.push(dm), "" === dm.trim() || /^\s*\/\//.test(dm) || (Bm = dm)
-         }
-         const Pm = Dm.join("\n").trim(),
-           Lm = Pm.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           Fm = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(Lm);
- ... (5 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       let xm, Qm = {},
+         am = [];
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L155-L158` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L386-L387) · [Before (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L155-L158)

```diff
-         const Hm = am.exec(mm);
-         if (null === Hm) return !1;
-         const Um = Im(mm, Hm[0].length);
-         return null !== Um && /^\s*;?\s*(?:\/\/.*)?$/.test(mm.slice(Um + 1))
+         var Om, nm;
+         am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L160-L171` → after: `L389-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L389-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L389-L423) · [Before (L160-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L160-L171)

```diff
- 
-       function Im(mm, Hm) {
-         let Um = 0,
-           dm = null;
-         for (let xm = Hm; xm < mm.length; xm++) {
-           const Hm = mm[xm];
-           if (null !== dm) "\\" === Hm ? xm++ : Hm === dm && (dm = null);
-           else if ('"' === Hm || "'" === Hm || "`" === Hm) dm = Hm;
-           else if ("([{".includes(Hm)) Um++;
-           else if (")]}".includes(Hm)) {
-             if (0 === Um) return xm;
-             Um--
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

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L174-L198` → after: `L427-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L427-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L427-L473) · [Before (L174-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L174-L198)

```diff
-         return null
-       }
- 
-       function Nm(mm) {
-         const Hm = mm.replace(/\/\/.*$/, "").trim();
-         return km.test(Hm) && !/[{;]$/.test(Hm)
-       }
- 
-       function sm(mm, Hm, Um) {
-         var dm, xm;
-         if (!Dm.has(null !== (dm = um(mm)) && void 0 !== dm ? dm : "") || null === Hm.line) return !0;
-         const Am = Fm(mm),
-           Bm = gm(null !== (xm = null === Um || void 0 === Um ? void 0 : Um.constants) && void 0 !== xm ? xm : []);
-         return null !== Am && pm(Am, Hm.line, Bm)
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

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L200-L205` → after: `L475-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L475-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L475-L485) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L200-L205)

```diff
-         for (let Fm = 1; Fm < Math.max(mm.length, Dm.length); Fm++) {
-           var hm, bm;
-           const Hm = null !== (hm = mm[Fm]) && void 0 !== hm ? hm : Bm[Fm],
-             dm = null !== (bm = Dm[Fm]) && void 0 !== bm ? bm : Bm[Fm];
-           if (void 0 === Hm || void 0 === dm) return !1;
-           if ((!Am || null === Lm(Hm, Um)) && Pm(Hm) !== Pm(dm)) return !1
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

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L207-L252` → after: `L487-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L487-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L487-L504) · [Before (L207-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L207-L252)

```diff
-         return !0
-       }
-       const Mm = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         Km = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         Qm = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         qm = /`([^`\n]+)`/g,
-         cm = 1e3;
- 
-       function Xm(mm, Hm) {
-         if (null === Hm || void 0 === Hm || mm.length > cm || !mm.includes("api.")) return null;
-         const Um = new Set([...mm.matchAll(xm.h)].map((mm => {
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

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L255-L278` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L507-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L507-L530) · [Before (L255-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L255-L278)

```diff
-         var Hm, Um;
-         if (null === mm || void 0 === mm) return null;
-         const dm = (null !== (Hm = mm.calls) && void 0 !== Hm ? Hm : []).flatMap((mm => {
-             let {
-               name: Hm,
-               strings: Um,
-               where: dm
-             } = mm;
-             return "onPlayerJoin" !== (0, xm.i)(dm) || void 0 === Um[0] ? [] : "giveItem" === Hm ? [Um[0]] : "applyEffect" === Hm ? [`the ${Um[0]} effect`] : []
-           })),
-           Am = (null !== (Um = mm.messages) && void 0 !== Um ? Um : []).filter((mm => {
-             let {
-               where: Hm
-             } = mm;
-             return "onPlayerJoin" === (0, xm.i)(Hm)
-           })).slice(0, jm).map((mm => {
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

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L281` → after: `L537-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L537-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L537-L583) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L281)

```diff
-       function nm(mm) {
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

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L283` → after: `L585-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L585-L590) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L283)

```diff
-         return mm.length <= 1 ? null !== (Hm = mm[0]) && void 0 !== Hm ? Hm : "" : `${mm.slice(0,-1).join(", ")} and ${mm[mm.length-1]}`
+         return null != (Qm = mm.outEdges(xm)) ? Qm : []
+       })
+     }
+     var sm = class extends Error {
+       constructor(mm) {
+         super(mm), this.name = "CycleException"
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L285` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L592) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L285)

```diff
-       const om = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+     };
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L287-L288` → after: `L594-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L594-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L594-L611) · [Before (L287-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L287-L288)

```diff
-       function zm(mm) {
-         return new Set(mm.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((mm => "" === mm || om.has(mm) ? [] : /^(?:minutes?|mins?)$/.test(mm) ? ["min"] : /^(?:seconds?|secs?)$/.test(mm) ? ["sec"] : [mm.length > 3 && mm … [truncated]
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

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L291-L296` → after: `L616-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L616-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L616-L653) · [Before (L291-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L291-L296)

```diff
-       function Jm(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const dm = zm(mm),
-           xm = zm(Hm);
-         return dm.size >= 2 && dm.size >= Um * xm.size && [...dm].every((mm => xm.has(mm)))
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

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L299-L300` → after: `L656-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L656-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L656-L661) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L299-L300)

```diff
-         var Hm, Um;
-         return void 0 === mm ? null : null !== (Hm = null === (Um = /\bapi\.(\w+)/.exec(mm)) || void 0 === Um ? void 0 : Um[1]) && void 0 !== Hm ? Hm : null
+         let Qm = mm.v === am ? mm.w : mm.v,
+           Xm = nm.priority(Qm);
+         if (void 0 !== Xm) {
+           let gm = xm(mm);
+           gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L302-L320` → after: `L663-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L663-L674) · [Before (L302-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L302-L320)

```diff
-       const Tm = .7,
-         em = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         Sm = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function rm(mm, Hm, Um, Dm, Fm) {
-         var hm, am;
-         if (null === mm || null === Hm || null === Fm || void 0 === Fm || mm.length > dm.z) return null;
-         const km = (null !== (hm = Fm.messages) && void 0 !== hm ? hm : []).filter((mm => !mm.text.includes("\u2026"))),
-           Rm = gm(Fm.constants),
-           lm = [];
-         for (const dm of mm.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const Hm = dm[1],
-             Um = Object.hasOwn(Am, Hm) ? Am[Hm] : void 0,
-             xm = void 0 === Um ? null : Pm(mm, dm.index + dm[0].length),
-             Dm = null === xm || void 0 === Um ? null : Lm(xm[Um], Rm);
-           null !== Dm && lm.push({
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

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L322-L357` → after: `L676-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L676-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L676-L697) · [Before (L322-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L322-L357)

```diff
-         if (/\breplace\b/i.test(Hm)) {
-           var Im, Nm, sm;
-           const mm = null === (Im = /`([^`\n]+)`/.exec(Hm)) || void 0 === Im || null === (Nm = Im[1]) || void 0 === Nm ? void 0 : Nm.replace(/\s+/g, " ").trim(),
-             Um = void 0 === mm ? void 0 : km.find((Hm => void 0 !== Hm.line && Hm.line.replace(/\s+/g, " ").trim() === mm));
-           return void 0 !== Um && 1 === lm.length && um(Um.line) === lm[0].name && Jm(lm[0].text, Um.text, Tm) && Bm(lm[0].text) !== Bm(Um.text) ? {
-             kind: "sameWords",
-             where: Um.where,
-             line: null !== (sm = Um.line) && void 0 !== sm ? sm : null,
-             text: Um.text
-           } : null
-         }
-         const pm = new Set(Fm.callbacks.map((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return Hm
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

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L360-L361` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L701-L702) · [Before (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L360-L361)

```diff
-         const cm = Qm.find((mm => void 0 !== mm.line && /\bapi\.sendMessage\b/.test(mm.line))),
-           Xm = em.test(`${null!==Um&&void 0!==Um?Um:""}\n${Dm}`);
+         return km(mm, xm, Qm, am)
+       }(mm, xm, Qm, null != am ? am : xm => {
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L363-L393` → after: `L704-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L704-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L704-L736) · [Before (L363-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L363-L393)

```diff
-         if ("onPlayerJoin" === Km && void 0 !== cm && Xm && lm.some((mm => {
-             let {
-               name: Hm
-             } = mm;
-             return "sendMessage" === Hm
-           }))) return {
-           kind: "secondMessage",
-           where: cm.where,
-           line: null !== (tm = cm.line) && void 0 !== tm ? tm : null,
-           text: cm.text
-         };
-         const jm = (null !== (am = Fm.calls) && void 0 !== am ? am : []).filter((mm => "giveItem" === mm.name && (0, xm.i)(mm.where) === Km && void 0 !== mm.strings[0]));
-         return Sm.test(null !== Um && void 0 !== Um ? Um : "") && mm.split("\n").some((mm => /\bapi\.giveItem\s*\(/.test(mm) && null !== bm(mm, Hm, Fm, !0))) && jm.length > 0 ? {
-           kind: "gives",
-           where: Km,
-           items: [...new Set(jm.map((mm => mm.strings[0])))]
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

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L395-L408` → after: `L738-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L738-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L738-L769) · [Before (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L395-L408)

```diff
-     },
-     10277: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         d: () => xm,
-         h: () => dm,
-         i: () => Am,
-         l: () => Dm,
-         o: () => Bm
-       });
-       const dm = /\b(?:on[A-Z]\w*|tick)\b/g,
-         xm = /tick|loop|update/i;
- 
-       function Am(mm) {
-         return mm.split(" > ")[0].trim()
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

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L410-L412` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L771-L787) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L410-L412)

```diff
- 
-       function Dm(mm) {
-         return mm.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((mm => mm.split(">").map((mm => mm.trim()))))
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

#### 25. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L414-L415` → after: `L789-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L789-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L789-L913) · [Before (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L414-L415)

```diff
- 
-       function Bm(mm) {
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

#### 26. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L417-L443` → after: `L915-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L915-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L915-L960) · [Before (L417-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L417-L443)

```diff
-         const Um = mm.trim(),
-           dm = null === (Hm = /^\((.*)\)$/.exec(Um)) || void 0 === Hm ? void 0 : Hm[1];
-         if (void 0 === dm) return Um;
-         let xm = 0;
-         for (const Am of dm)
-           if (xm += "(" === Am ? 1 : ")" === Am ? -1 : 0, xm < 0) return Um;
-         return dm.trim()
-       }
-     },
-     10263: (mm, Hm, Um) => {
-       Um.d(Hm, {
-         c: () => cm,
-         d: () => Xm
-       });
-       var dm = Um(10237),
-         xm = Um(8660);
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

#### 27. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L445-L460` → after: `L962-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L962-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L962-L965) · [Before (L445-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L445-L460)

```diff
-       function am(mm, Hm, Um) {
-         let dm = 0,
-           xm = Hm;
-         for (; xm >= 0 && xm < mm.length; xm += Um) {
-           const Hm = mm[xm],
-             Am = 1 === Um ? ")]}" : "([{";
-           if ((1 === Um ? "([{" : ")]}").includes(Hm)) dm++;
-           else if (Am.includes(Hm)) {
-             if (0 === dm) break;
-             dm--
-           } else if (0 === dm) {
-             const dm = 1 === Um ? mm.slice(xm, xm + 2) : mm.slice(xm - 1, xm + 1),
-               Am = ">" === Hm && "=" === mm[xm - 1];
-             if ("&&" === dm || "||" === dm || "?:,;".includes(Hm) || "=" === Hm && "<=" !== dm && ">=" !== dm || Am) break;
-             if ("!" === Hm && -1 === Um && "=" !== mm[xm + 1]) return null
-           }
+         function Om(xm) {
+           Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
+             Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
+           })), delete am[xm])
```

#### 28. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L479-L481` → after: `L968-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L968-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L968-L973) · [Before (L479-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L479-L481)

```diff
-       function Nm(mm) {
-         return mm.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
-       }
+         function nm(Om) {
+           var gm;
+           Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
+             var gm, Ym;
+             Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
+               let am = new Set;
```

#### 29. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L483-L491` → after: `L975-L1190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L975-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L975-L1190) · [Before (L483-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L483-L491)

```diff
-       function sm(mm) {
-         const Hm = Nm(mm);
-         return /^(?:cost|price)$/.test(Hm.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(Hm[0]) || /^(?:needed|required)$/.test(Hm.at(-1)) ? {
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

#### 30. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L493-L507` → after: `L1192-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1192-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1192-L1216) · [Before (L493-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L493-L507)

```diff
-       const pm = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const Mm = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         Km = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function Qm(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Dm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (Hm.length > Fm) return null;
-         if (dm) return {
-           hint: `a bigger ${mm} makes \`${Hm}\` true later, so it lasts longer`,
-           ...km
-         };
-         const Bm = `a bigger ${mm} makes \`${Hm}\` true ${Um?"more":"less"} often`,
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

#### 31. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L509-L514` → after: `L1218-L1229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1218-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1218-L1229) · [Before (L509-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L509-L514)

```diff
-             var xm, Am;
-             if (null === Hm || ! function(mm) {
-                 const Hm = Nm(mm);
-                 return Hm.includes("void") || Hm.includes("height") || "y" === Hm.at(-1) && Hm.some((mm => Km.test(mm)))
-               }(mm) || !Mm.test(Hm)) return null;
-             const [Dm, Bm] = dm ? ["sooner", "later"] : ["later", "sooner"], Pm = null !== Um && /^-?\d+(?:\.\d+)?$/.test(Um.trim()) ? Number(Um) : null, Lm = null !== (xm = null === Um || void 0 === Um || null === (Am = Um.trim().split(".")[1]) || void 0 === Am ? void 0 : Am.len … [truncated]
+             let Xm, Om = [],
+               nm = [],
+               gm = Math.min(xm[Qm].low, xm[am].low),
+               Ym = Math.max(xm[Qm].lim, xm[am].lim);
+             Xm = Qm;
+             do {
+               Xm = mm.parent(Xm), Om.push(Xm)
+             } while (Xm && (xm[Xm].low > gm || Ym > xm[Xm].lim));
+             let cm = Xm,
+               Km = am;
+             for (;
+               (Km = mm.parent(Km)) !== cm;) nm.push(Km);
```

#### 32. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L516-L518` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1231-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1231-L1232) · [Before (L516-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L516-L518)

```diff
-               bigger: `higher = players are caught ${Dm}`,
-               smaller: `lower = players are caught ${Bm}`,
-               example: hm
+               path: Om.concat(nm.reverse()),
+               lca: cm
```

#### 33. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L520-L529` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1234-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1234-L1244) · [Before (L520-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L520-L529)

```diff
-           }(mm, xm, Am, Um !== Dm);
-         var Lm;
-         return null === Pm ? Um && null !== xm && Im.test(xm) ? {
-           hint: Bm,
-           ...lm
-         } : {
-           hint: Bm,
-           ...null !== (Lm = sm(mm)) && void 0 !== Lm ? Lm : {
-             bigger: null,
-             smaller: null
+           }(mm, xm, Xm.v, Xm.w),
+           nm = Om.path,
+           gm = Om.lca,
+           Ym = 0,
+           cm = nm[Ym],
+           Km = !0;
+         for (; Qm !== Xm.w;) {
+           if (am = mm.node(Qm), Km) {
+             for (;
+               (cm = nm[Ym]) !== gm && mm.node(cm).maxRank < am.rank;) Ym++;
+             cm === gm && (Km = !1)
```

#### 34. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L531-L534` → after: `L1246-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1246-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1246-L1250) · [Before (L531-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L531-L534)

```diff
-         } : {
-           hint: `${Bm}: ${Pm.bigger}${Pm.example}`,
-           bigger: Pm.bigger,
-           smaller: Pm.smaller
+           if (!Km) {
+             for (; Ym < nm.length - 1 && mm.node(nm[Ym + 1]).minRank <= am.rank;) Ym++;
+             cm = nm[Ym]
+           }
+           void 0 !== cm && mm.setParent(Qm, cm), Qm = mm.successors(Qm)[0]
```

#### 35. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L536` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1252-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1252-L1253) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L536)

```diff
-       }
+       }))
+     };
```

#### 36. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L538-L570` → after: `L1255-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1255-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1255-L1258) · [Before (L538-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L538-L570)

```diff
-       function qm(mm, Hm) {
-         const Um = (0, dm.j)(mm);
-         if (function(mm, Hm) {
-             const Um = new RegExp(`^\\s*${(0,dm.j)(mm)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...Hm.matchAll(/\bsetTimeout\s*\(/g)].some((mm => {
-               const dm = function(mm, Hm) {
-                 let Um = 0,
-                   dm = null,
-                   xm = -1;
-                 for (let Am = Hm; Am < mm.length; Am++) {
-                   const Hm = mm[Am];
-                   if (null !== dm) "\\" === Hm ? Am++ : Hm === dm && (dm = null);
-                   else if ('"' === Hm || "'" === Hm || "`" === Hm) dm = Hm;
-                   else if ("([{".includes(Hm)) Um++;
-                   else if (")]}".includes(Hm)) {
-                     if (0 === Um) return -1 === xm ? null : mm.slice(xm + 1, Am);
- ... (17 more removed lines; see GitHub link above)
+     function Ex(mm) {
+       let xm = lm(mm, "root", {}, "_root"),
+         Qm = function(mm) {
+           let xm = {};
```

#### 37. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L572` → after: `L1260-L1288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1260-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1260-L1288) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L572)

```diff
-       function cm(mm, Hm) {
+           function Qm(am, Xm) {
+             let Om = mm.children(am);
+             Om && Om.length && Om.forEach((mm => Qm(mm, Xm + 1))), xm[am] = Xm
+           }
+           return mm.children(Xx).forEach((mm => Qm(mm, 1))), xm
+         }(mm),
+         am = Object.values(Qm),
+         Xm = zm(Math.max, am) - 1,
+         Om = 2 * Xm + 1;
+       mm.graph().nestingRoot = xm, mm.edges().forEach((xm => mm.edge(xm).minlen *= Om));
+       let nm = function(mm) {
+         return mm.edges().reduce(((xm, Qm) => xm + mm.edge(Qm).weight), 0)
+       }(mm) + 1;
+       mm.children(Xx).forEach((am => {
+         Bx(mm, xm, Om, nm, Xm, Qm, am)
+       })), mm.graph().nodeRankFactor = Om
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L574-L593` → after: `L1290-L1448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1290-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1290-L1448) · [Before (L574-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L574-L593)

```diff
-         return null !== (Um = function(mm, Hm, Um) {
-           const Am = `${(0,dm.j)(mm)}(?![\\w$])`,
-             Fm = mm => (0, xm.g)(mm, new RegExp(Am), xm.n).length > 0;
-           for (const dm of (0, xm.g)(Hm, new RegExp(Am, "g"), xm.n)) {
-             const Am = Hm.slice(0, dm.index),
-               km = Hm.slice(dm.index + mm.length),
-               Rm = (0, xm.g)(Am, Dm, (0, xm.l)("<>=!"))[0];
-             if (void 0 !== Rm && Pm.test(km)) {
-               const dm = Rm[1],
-                 xm = am(Hm, Am.length - Rm[0].length - 1, -1);
-               if (null !== xm && !Fm(xm)) {
-                 const Hm = dm.startsWith(">") && bm(mm) && hm.test(xm);
-                 return Qm(mm, `${xm} ${dm} ${mm}`, dm.startsWith("<"), Hm, xm, Um, pm.test(km))
-               }
-             }
-             const lm = Bm.exec(km);
- ... (4 more removed lines; see GitHub link above)
+         Bx(mm, xm, Qm, am, Xm, Om, gm);
+         let ym = mm.node(gm),
+           em = ym.borderTop ? ym.borderTop : gm,
+           Fm = ym.borderBottom ? ym.borderBottom : gm,
+           bm = ym.borderTop ? am : 2 * am,
+           Vm = em !== Fm ? 1 : Xm - (null != (Ym = Om[nm]) ? Ym : 0) + 1;
+         mm.setEdge(cm, em, {
+           weight: bm,
+           minlen: Vm,
+           nestingEdge: !0
+         }), mm.setEdge(Fm, Km, {
+           weight: bm,
+           minlen: Vm,
+           nestingEdge: !0
+         })
+       })), mm.parent(nm) || mm.setEdge(xm, cm, {
+ ... (143 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L645-L651` → after: `L1452-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1452-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1452-L1496) · [Before (L645-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L645-L651)

```diff
-         function km(mm) {
-           var Hm, Um, dm, xm;
-           const Am = Pm(mm, 1 / 0);
-           if ("" === Am) return "empty";
-           const Dm = null !== (Hm = null === (Um = Am.match(hm)) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0,
-             Bm = null !== (dm = null === (xm = Am.match(am)) || void 0 === xm ? void 0 : xm.length) && void 0 !== dm ? dm : 0;
-           return Dm > 0 && (bm.test(Am) ? Dm >= Bm : Dm >= 2 && Dm > Bm) ? "updateNotes" : "description"
+           function am(xm) {
+             return Qm => {
+               Qm.in.push(xm), 0 === --Qm.indegree && mm.push(Qm)
+             }
+           }
+           for (; mm.length;) {
+             let Xm = mm.pop();
+             xm.push(Xm), Xm.in.reverse().forEach(Qm(Xm)), Xm.out.forEach(am(Xm))
+           }
+           return xm.filter((mm => !mm.merged)).map((mm => Qx(mm, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Qm).filter((mm => !mm.indegree)))
+     }
+ 
+     function Hx(mm, xm, Qm, am, Xm) {
+       let Om = {},
+         nm = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L653-L655` → after: `L1498-L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1498-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1498-L1562) · [Before (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L653-L655)

```diff
- 
-         function Rm(mm) {
-           return `game-text-${mm}`
+       }(gm, nm, !!Ym));
+       for (let [um, Pm] of Object.entries(Om)) {
+         let mm = Km.findIndex((mm => mm.vs[0] === um));
+         Km.splice(mm + 1, 0, Pm)
+       }
+       Vm = mQ(em, ym, Vm), Km.forEach((mm => {
+         Vm += mm.vs.length, em.push(mm.vs), Fm += mm.barycenter * mm.weight, bm += mm.weight, Vm = mQ(em, ym, Vm)
+       }));
+       let Dm = {
+         vs: em.flat(1)
+       };
+       return bm && (Dm.barycenter = Fm / bm, Dm.weight = bm), Dm
+     }
+ 
+     function mQ(mm, xm, Qm) {
+       let am;
+ ... (49 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L657-L661` → after: `L1564-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1564-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1564-L1595) · [Before (L657-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L657-L661)

```diff
- 
-         function lm() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
+       }));
+       let om = Rx(km, Qm);
+       ! function(mm, xm) {
+         mm.forEach((mm => {
+           mm.vs = mm.vs.flatMap((mm => xm[mm] ? xm[mm].vs : mm))
+         }))
+       }(om, Zm);
+       let Sm = {},
+         Tm = !1;
+       for (let dm = 0; dm < om.length; dm++)
+         for (let xm = dm + 1; xm < om.length; xm++)
+           if (om[dm] && om[xm] && null != (Om = om[dm]) && Om.barycenter && null != (nm = om[xm]) && nm.barycenter && (null == (gm = om[dm]) ? void 0 : gm.barycenter) === om[xm].barycenter) {
+             let Qm = null != (cm = null == (Ym = om[dm]) ? void 0 : Ym.vs[0]) ? cm : "",
+               am = null != (ym = null == (Km = om[xm]) ? void 0 : Km.vs[0]) ? ym : "",
+               Xm = mm.node(Qm),
+               Om = mm.node(am);
+ ... (16 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L663-L668` → after: `L1597-L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1597-L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1597-L1639) · [Before (L663-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L663-L668)

```diff
-         const Im = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
- 
-         function Nm(mm, Hm) {
-           let Um = Hm;
-           for (let dm = ""; Um !== dm;) dm = Um, Um = Um.replace(Im, "");
-           return `<${mm}>\n${Um}\n</${mm}>`
+       }
+       return Object.defineProperty(rm, "result", {
+         value: rm,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(rm, "usedBias", {
+         value: Tm,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), rm
+     }
+ 
+     function QQ(mm, xm, Qm, am) {
+       am || (am = mm.nodes());
+ ... (27 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L670-L681` → after: `L1641-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1641-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1641-L1661) · [Before (L670-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L670-L681)

```diff
-         const sm = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           pm = .15,
-           Mm = 100,
-           Km = "Messages my game sends";
+       })), Om
+     }
+ 
+     function aQ(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof xm.customOrder) return void xm.customOrder(mm, aQ);
+       let am = Lm(mm),
+         Xm = XQ(mm, xx(1, am + 1), "inEdges"),
+         Om = XQ(mm, xx(am - 1, -1, -1), "outEdges"),
+         nm = zx(mm, Qm);
+       if (nQ(mm, nm), xm.disableOptimalOrderHeuristic) return;
+       let gm, Ym = Number.POSITIVE_INFINITY,
+         cm = xm.constraints || [];
+       for (let Km = 0, ym = 0; ym < 4; ++Km, ++ym) {
+         OQ(Km % 2 ? Xm : Om, Km % 4 >= 2, cm, Qm), nm = Wm(mm);
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L683-L706` → after: `L1663-L1695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1663-L1695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1663-L1695) · [Before (L683-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L683-L706)

```diff
-         function Qm(mm) {
-           return mm.map((mm => {
-                 let {
-                   text: Hm,
-                   where: Um,
-                   line: dm
-                 } = mm;
-                 return void 0 === dm ? `- ${Um}: ${JSON.stringify(Fm(Hm,Mm))}` : `- ${Um}, current line ${xm=dm,xm.includes("`")?`\`\` ${xm} \`\``: `\`${xm}\``
-               }
-               `;var xm}))}const qm=/[<>*/%+]|-\s*[\w(]|[!=]==?/,cm=.2;function Xm(mm){return mm>=1e3?Math.round(mm/100)/10+"k":String(mm)}function tm(mm,Hm){return mm.length>Hm?`
-               $ {
-                 Lm(mm, Hm - 2)
-               }
-               \u2026.
-               `:mm}function jm(mm,Hm,Um){const dm=[];let xm=0;for(const[Am,Dm]of mm.entries()){const Bm=mm.length-Am-1,Pm=Bm>0?Um(Bm).length+1:0;if(xm+Dm.length+1+Pm>Hm){const xm=mm.length-Am;return 0===dm.length&&Um(xm).length>Hm?[]:[...dm,Um(xm)]}dm.push(Dm),xm+=Dm.length+1}ret … [truncated]
-               $ {
- ... (8 more removed lines; see GitHub link above)
+     function XQ(mm, xm, Qm) {
+       let am = new Map,
+         Xm = (mm, xm) => {
+           am.has(mm) || am.set(mm, []), am.get(mm).push(xm)
+         };
+       for (let Om of mm.nodes()) {
+         let xm = mm.node(Om);
+         if ("number" == typeof xm.rank && Xm(xm.rank, Om), "number" == typeof xm.minRank && "number" == typeof xm.maxRank)
+           for (let mm = xm.minRank; mm <= xm.maxRank; mm++) mm !== xm.rank && Xm(mm, Om)
+       }
+       return xm.map((function(xm) {
+         return QQ(mm, xm, Qm, am.get(xm) || [])
+       }))
+     }
+ 
+     function OQ(mm, xm, Qm, am) {
+ ... (17 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L708-L712` → after: `L1697-L1740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1697-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1697-L1740) · [Before (L708-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L708-L712)

```diff
-               `:"";return`
-               $ {
-                 Pm
-               }($ {
-                   Um
+             }))
+           }(mm, Om, gm.vs)
+       }))
+     }
+ 
+     function nQ(mm, xm) {
+       Object.values(xm).forEach((xm => xm.forEach(((xm, Qm) => mm.node(xm).order = Qm))))
+     }
+ 
+     function gQ(mm, xm, Qm) {
+       if (xm > Qm) {
+         let mm = xm;
+         xm = Qm, Qm = mm
+       }
+       let am = mm[xm];
+       am || (mm[xm] = am = {}), am[Qm] = !0
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L714-L715` → after: `L1742-L1747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1742-L1747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1742-L1747) · [Before (L714-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L714-L715)

```diff
-                 $ {
-                   Am || Dm ? "" : ", not in my code yet"
+                 if (nm && (cm += Qm ? nm : -nm), nm = void 0, cm += (gm.dummy ? xm : mm) / 2, cm += (Ym.dummy ? xm : mm) / 2, cm += Ym.width / 2, Object.hasOwn(Ym, "labelpos")) switch (Ym.labelpos.toLowerCase()) {
+                   case "l":
+                     nm = Ym.width / 2;
+                     break;
+                   case "r":
+                     nm = -Ym.width / 2
```

#### 47. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L717-L748` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1749) · [Before (L717-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L717-L748)

```diff
-                 $ {
-                   Lm
-                 })`})),Pm=Um?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
-               Code goes in the callback
-               for what it does, naming its parameters as here: $ {
-                 Bm.join(", ")
-               }.$ {
-                 Pm
-               }
-               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
-               t parse / ;
- 
-               function Tm(mm) {
-                 return mm.omitted.some((mm => um.test(mm)))
-               }
-               const em = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), Sm = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, rm = /snapshot|balance|heartbeat|periodic|autosave/i;
- ... (16 more removed lines; see GitHub link above)
+                 return nm && (cm += Qm ? nm : -nm), cm
```

#### 48. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L750-L789` → after: `L1751-L1761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1751-L1761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1751-L1761) · [Before (L750-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L750-L789)

```diff
- 
-               function Em(mm, Hm, Um) {
-                 var xm;
-                 let Dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hm.length;
-                 const Bm = mm => Math.floor(Um * sm[mm]),
-                   Pm = [],
-                   Lm = mm.sources.map((mm => `${mm.name} (${Xm(mm.chars)} characters)`)),
-                   hm = `Code: ${Xm(mm.totalChars)} characters, ${mm.codeBlockCount} code block${1===mm.codeBlockCount?"":"s"}, ${mm.style}. Largest: ${Lm.join(", ")}.`;
-                 Pm.push(tm(hm, Bm("sources")));
-                 const bm = new Map;
-                 for (const dm of mm.events) {
-                   var am;
-                   const mm = dm.isLiteralType ? dm.eventType : `(${dm.eventType})`;
-                   bm.set(mm, [...null !== (am = bm.get(mm)) && void 0 !== am ? am : [], dm])
-                 }
-                 const km = new Map([...bm].map((mm => {
- ... (24 more removed lines; see GitHub link above)
+             }(Om.nodesep, Om.edgesep, am);
+           return xm.forEach((xm => {
+             let am;
+             xm.forEach((xm => {
+               let Om = Qm[xm];
+               if (void 0 !== Om) {
+                 if (Xm.setNode(Om), void 0 !== am) {
+                   let gm = Qm[am];
+                   if (void 0 !== gm) {
+                     let Qm = Xm.edge(gm, Om);
+                     Xm.setEdge(gm, Om, Math.max(nm(mm, xm, am), Qm || 0))
```

#### 49. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L975-L978` → after: `L1771-L1826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1771-L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1771-L1826) · [Before (L975-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L975-L978)

```diff
-               function Pm(mm) {
-                 const Hm = new Map;
-                 for (const {
-                     name: Am
+       function Ym(mm, xm) {
+         let Qm = nm.nodes().slice(),
+           am = {},
+           Xm = Qm.pop();
+         for (; Xm;) {
+           if (am[Xm]) mm(Xm);
+           else {
+             am[Xm] = !0, Qm.push(Xm);
+             for (let mm of xm(Xm)) Qm.push(mm)
+           }
+           Xm = Qm.pop()
+         }
+       }
+       return Ym((function(mm) {
+         let xm = nm.inEdges(mm);
+         Om[mm] = xm ? xm.reduce(((mm, xm) => {
+ ... (40 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L980-L1008` → after: `L1828-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1828-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1828-L1852) · [Before (L980-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L980-L1008)

```diff
-                   of mm) {
-                   var Um, dm, xm;
-                   const mm = null !== (Um = null === (dm = Bm(Am)) || void 0 === dm ? void 0 : dm.key) && void 0 !== Um ? Um : Am;
-                   Hm.set(mm, (null !== (xm = Hm.get(mm)) && void 0 !== xm ? xm : 0) + 1)
-                 }
-                 return Hm
-               }
- 
-               function Lm(mm, Hm) {
-                 var Um;
-                 const dm = null === (Um = Bm(mm)) || void 0 === Um ? void 0 : Um.key;
-                 return void 0 !== dm && 1 === Hm.get(dm) ? dm : null
-               }
- 
-               function Fm(mm) {
-                 const Hm = mm.trim();
- ... (13 more removed lines; see GitHub link above)
+                 }(mm, xm),
+                 Km = cm ? mm.node(cm).order : nm;
+               (cm || xm === gm) && (am.slice(Om, Ym + 1).forEach((xm => {
+                 let am = mm.predecessors(xm);
+                 am && am.forEach((am => {
+                   let Om = mm.node(am),
+                     nm = Om.order;
+                   (nm < Xm || Km < nm) && (!Om.dummy || !mm.node(xm).dummy) && gQ(Qm, am, xm)
+                 }))
+               })), Om = Ym + 1, Xm = Km)
+             })), am
+           })), Qm
+         }(mm, am), function(mm, xm) {
+           let Qm = {};
+ 
+           function am(xm, am, Xm, Om, nm) {
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1010-L1085` → after: `L1854-L1866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1854-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1854-L1866) · [Before (L1010-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L1010-L1085)

```diff
- 
-               function bm(mm) {
-                 return null === mm || void 0 === mm ? null : new Map(mm.constants.flatMap((mm => {
-                   const Hm = hm(mm);
-                   return null === Hm ? [] : [
-                     [mm.name, Hm]
-                   ]
-                 })))
-               }
- 
-               function am(mm) {
-                 const Hm = hm(mm);
-                 if (null === Hm) return null;
-                 const Um = Bm(mm.name);
-                 return `current line \`${Hm}\`${null===Um?"":` inside \`${Um.object}\``}`
-               }
- ... (60 more removed lines; see GitHub link above)
+             }))
+           }
+           return xm.length && xm.reduce((function(xm, Qm) {
+             let Xm = -1,
+               Om = -1,
+               nm = 0;
+             return Qm.forEach(((gm, Ym) => {
+               if ("border" === mm.node(gm).dummy) {
+                 let xm = mm.predecessors(gm);
+                 if (xm && xm.length) {
+                   let gm = xm[0];
+                   if (void 0 === gm) return;
+                   Om = mm.node(gm).order, am(Qm, nm, Ym, Xm, Om), nm = Ym, Xm = Om
```

#### 52. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1088-L1188` → after: `L1869-L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1869-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1869-L1915) · [Before (L1088-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L1088-L1188)

```diff
- 
-               function Qm(mm, Hm) {
-                 return mm === Hm || Hm.startsWith(`${mm}.`)
-               }
-             }, 10237: (mm, Hm, Um) => {
-               Um.d(Hm, {
-                 C: () => pm,
-                 G: () => Km,
-                 J: () => lm,
-                 K: () => sm,
-                 M: () => Mm,
-                 Q: () => Nm,
-                 T: () => hm,
-                 W: () => Lm,
-                 _: () => am,
-                 c: () => km,
- ... (85 more removed lines; see GitHub link above)
+               am(Qm, nm, Qm.length, Om, xm.length)
+             })), Qm
+           })), Qm
+         }(mm, am)),
+         Om = {};
+       ["u", "d"].forEach((nm => {
+         Qm = "u" === nm ? am : Object.values(am).reverse(), ["l", "r"].forEach((am => {
+           "r" === am && (Qm = Qm.map((mm => Object.values(mm).reverse())));
+           let gm = function(mm, xm, Qm, am, Xm) {
+               let Om = {},
+                 nm = {},
+                 gm = {};
+               return xm.forEach((mm => {
+                 mm.forEach(((mm, xm) => {
+                   Om[mm] = mm, nm[mm] = mm, gm[mm] = xm
+                 }))
+ ... (31 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L1191-L1193` → after: `L1961-L2600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1961-L2600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/169.js#L1961-L2600) · [Before (L1191-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/169.js#L1191-L1193)

```diff
-           };
-           Object.freeze(modules);
-           for (const mm in modules) Object.freeze(modules[mm]);
+             let nm = Object.values(mm).map((mm => {
+               let xm = mm[am];
+               return void 0 !== xm ? xm : 0
+             })).sort(((mm, xm) => mm - xm));
+             return ((null != (Xm = nm[1]) ? Xm : 0) + (null != (Om = nm[2]) ? Om : 0)) / 2
+           })) : {}
+         }(Om, mm.graph().align)
+     }
+ 
+     function KQ(mm, xm, Qm) {
+       var am;
+       if (!Qm) return !1;
+       let Xm = null == (am = xm.node(mm)) ? void 0 : am.edgeObj;
+       if (!Xm || xm.node(mm).edgeLabel.reversed) return !1;
+       let Om = Qm.indexOf(null == Xm ? void 0 : Xm.v),
+         nm = Qm.indexOf(null == Xm ? void 0 : Xm.w);
+ ... (624 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4-L189` → after: `L4-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/170.js#L4-L1193) · [Before (L4-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/170.js#L4-L189)

```diff
-   10250: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     const dm = {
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
+     10209: (mm, xm, Qm) => {
+       Qm.d(xm, {
+         d: () => Nm,
+         e: () => cm,
+         f: () => em,
+         g: () => Tm,
+         k: () => pm,
+         n: () => um,
+         r: () => ym,
+         u: () => Ym,
+         w: () => Vm,
+         y: () => Gm
+       });
+       var am = Qm(10163),
+         Xm = Qm(10216);
+       const Om = {
+ ... (1174 more added lines; see GitHub link above)
```
