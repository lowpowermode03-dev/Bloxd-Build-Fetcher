# Changed — Bundle Modifications Report (Part 022 / 091)

- **Updated at**: `2026-12-23T01:02 JST`
- **Part**: `22 / 91` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 58. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L20286-L20296` → after: `L753-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L753-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/151.js#L753-L792) · [Before (L20286-L20296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/151.js#L20286-L20296)

```diff
-     function UE(EE) {
-       this._ += EE[0];
-       for (let mE = 1, XE = EE.length; mE < XE; ++mE) this._ += arguments[mE] + EE[mE]
-     }
-     class DE {
-       constructor(EE) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == EE ? UE : function(EE) {
-           let mE = Math.floor(EE);
-           if (!(mE >= 0)) throw new Error(`invalid digits: ${EE}`);
-           if (mE > 15) return UE;
-           const XE = 10 ** mE;
+     function em() {
+       var kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         mk = Jm(Jm({}, Mm), kk),
+         Gk = mk.accept,
+         hk = mk.disabled,
+         ck = mk.getFilesFromEvent,
+         xk = mk.maxSize,
+         Hk = mk.minSize,
+         Jk = mk.multiple,
+         dk = mk.maxFiles,
+         Zk = mk.onDragEnter,
+         jk = mk.onDragLeave,
+         Mk = mk.onDragOver,
+         nk = mk.onDrop,
+         ek = mk.onDropAccepted,
+         Xk = mk.onDropRejected,
+ ... (24 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L20298-L20299` → after: `L794-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L794-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/151.js#L794-L835) · [Before (L20298-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/151.js#L20298-L20299)

```diff
-             this._ += EE[0];
-             for (let mE = 1, uE = EE.length; mE < uE; ++mE) this._ += Math.round(arguments[mE] * XE) / XE + EE[mE]
+             return Vk(kk) ? [{
+               description: "Files",
+               accept: Object.entries(kk).filter((function(kk) {
+                 var mk = uk(kk, 2),
+                   Gk = mk[0],
+                   Qk = mk[1],
+                   hk = !0;
+                 return fk(Gk) || (console.warn('Skipped "'.concat(Gk, '" because it is not a valid MIME type. Check https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types for a list of valid MIME types.')), hk = !1), Array.isArray(Qk) && Qk.every … [truncated]
+               })).reduce((function(kk, mk) {
+                 var Gk = uk(mk, 2),
+                   Qk = Gk[0],
+                   hk = Gk[1];
+                 return vk(vk({}, kk), {}, Sk({}, Qk, hk))
+               }), {})
+             }] : kk
+           }(Gk)
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L20301-L20372` → after: `L837-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L837-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/151.js#L837-L1076) · [Before (L20301-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/151.js#L20301-L20372)

```diff
-         }(EE)
-       }
-       moveTo(EE, mE) {
-         this._append`M${this._x0=this._x1=+EE},${this._y0=this._y1=+mE}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(EE, mE) {
-         this._append`L${this._x1=+EE},${this._y1=+mE}`
-       }
-       quadraticCurveTo(EE, mE, XE, uE) {
-         this._append`Q${+EE},${+mE},${this._x1=+XE},${this._y1=+uE}`
-       }
-       bezierCurveTo(EE, mE, XE, uE, OE, pE) {
-         this._append`C${+EE},${+mE},${+XE},${+uE},${this._x1=+OE},${this._y1=+pE}`
- ... (56 more removed lines; see GitHub link above)
+       }), [Ok, km, Ek, cm]);
+       var Hm = (0, Qk.useRef)([]),
+         jm = function(kk) {
+           Yk.current && Yk.current.contains(kk.target) || (kk.preventDefault(), Hm.current = [])
+         };
+       (0, Qk.useEffect)((function() {
+         return qk && (document.addEventListener("dragover", yk, !1), document.addEventListener("drop", jm, !1)),
+           function() {
+             qk && (document.removeEventListener("dragover", yk), document.removeEventListener("drop", jm))
+           }
+       }), [Yk, qk]), (0, Qk.useEffect)((function() {
+         return !hk && pk && Yk.current && Yk.current.focus(),
+           function() {}
+       }), [Yk, pk, hk]);
+       var em = (0, Qk.useCallback)((function(kk) {
+           ik ? ik(kk) : console.error(kk)
+ ... (224 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L20384-L20388` → after: `L1080-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR1080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L1080-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/151.js#L1080-L1111) · [Before (L20384-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/151.js#L20384-L20388)

```diff
-       if (!EE) {
-         if (uE) throw new Error(OE);
-         var XE = "function" === typeof mE ? mE() : mE,
-           pE = XE ? "".concat(OE, ": ").concat(XE) : OE;
-         throw new Error(pE)
+       switch (mk.type) {
+         case "focus":
+           return Jm(Jm({}, kk), {}, {
+             bD: !0
+           });
+         case "blur":
+           return Jm(Jm({}, kk), {}, {
+             bD: !1
+           });
+         case "openDialog":
+           return Jm(Jm({}, nm), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+           return Jm(Jm({}, kk), {}, {
+             isFileDialogActive: !1
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152, 702];
+ export const ids = [152];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L5` → after: `L5-L16018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L5-L16018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L5-L16018) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L4-L5)

```diff
-   8052: (EE, mE, XE) => {
-     var uE = XE(8061);
+   9266: function(kk, mk, Gk) {
+     var Qk;
+     ! function() {
+       var hk, ck = 1e9,
+         xk = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         Hk = !0,
+         Jk = "[DecimalError] ",
+         dk = Jk + "Invalid argument: ",
+         Zk = Jk + "Exponent out of range: ",
+         jk = Math.floor,
+ ... (15998 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L9-L15` → after: `L18591-L18603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR18591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L18591-L18603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L18591-L18603) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L9-L15)

```diff
-     function pE() {}
-     pE.resetWarningCache = OE, EE.exports = function() {
-       function EE(EE, mE, XE, OE, pE, lE) {
-         if (lE !== uE) {
-           var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw UE.name = "Invariant Violation", UE
-         }
+     function Ix(kk, mk, Gk) {
+       return ic()(kk) || ic()(mk) ? Gk : (0, lx.y)(mk) ? Dc()(kk, mk, Gk) : Tc()(mk) ? mk(kk) : Gk
+     }
+ 
+     function Tx(kk, mk, Gk, Qk) {
+       var hk = wc()(kk, (function(kk) {
+         return Ix(kk, mk)
+       }));
+       if ("number" === Gk) {
+         var ck = hk.filter((function(kk) {
+           return (0, lx.z)(kk) || parseFloat(kk)
+         }));
+         return ck.length ? [Pc()(ck), oc()(ck)] : [1 / 0, -1 / 0]
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L18` → after: `L19025-L19191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19025-L19191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19025-L19191) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L18)

```diff
-       function mE() {
+             function hk(hk) {
+               var ck, xk, Hk = Array.from(kk.apply(this, arguments), qc),
+                 Jk = Hk.length,
+                 dk = -1;
+               for (const kk of hk)
+                 for (ck = 0, ++dk; ck < Jk; ++ck)(Hk[ck][dk] = [0, +Qk(kk, Hk[ck].key, dk, hk)]).data = kk;
+               for (ck = 0, xk = (0, Uc.e)(mk(Hk)); ck < Jk; ++ck) Hk[xk[ck]].index = ck;
+               return Gk(Hk, xk), Hk
+             }
+             return hk.keys = function(mk) {
+               return arguments.length ? (kk = "function" === typeof mk ? mk : (0, gc.e)(Array.from(mk)), hk) : kk
+             }, hk.value = function(kk) {
+               return arguments.length ? (Qk = "function" === typeof kk ? kk : (0, gc.e)(+kk), hk) : Qk
+             }, hk.order = function(kk) {
+               return arguments.length ? (mk = null == kk ? lc : "function" === typeof kk ? kk : (0, gc.e)(Array.from(kk)), hk) : mk
+             }, hk.offset = function(kk) {
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L21-L43` → after: `L19236-L19425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19236-L19425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19236-L19425) · [Before (L21-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L21-L43)

```diff
-       EE.isRequired = EE;
-       var XE = {
-         array: EE,
-         bigint: EE,
-         bool: EE,
-         func: EE,
-         number: EE,
-         object: EE,
-         string: EE,
-         symbol: EE,
-         any: EE,
-         arrayOf: mE,
-         element: EE,
-         elementType: EE,
-         instanceOf: mE,
-         node: EE,
- ... (7 more removed lines; see GitHub link above)
+   },
+   9198: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Mk,
+       f: () => jk
+     });
+     var Qk = Gk(9057);
+ 
+     function hk(kk) {
+       return hk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, hk(kk)
+     }
+ 
+ ... (174 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L45` → after: `L19427-L19465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19427-L19465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19427-L19465) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L45)

```diff
-       return XE.PropTypes = XE, XE
+ 
+     function Lk(kk, mk, Gk) {
+       return kk && kk.length ? kk.find((function(kk) {
+         return kk && ("function" === typeof mk ? mk(kk) : Jk()(kk, mk)) === Gk
+       })) : null
+     }
+     var ik = function(kk) {
+         if (!kk || !kk.length) return null;
+         for (var mk = kk.length, Gk = 0, Qk = 0, hk = 0, ck = 0, xk = 1 / 0, Hk = -1 / 0, Jk = 0, dk = 0, Zk = 0; Zk < mk; Zk++) Gk += Jk = kk[Zk].cx || 0, Qk += dk = kk[Zk].cy || 0, hk += Jk * dk, ck += Jk * Jk, xk = Math.min(xk, Jk), Hk = Math.max(Hk, Jk);
+         var jk = mk * ck !== Gk * Gk ? (mk * hk - Gk * Qk) / (mk * ck - Gk * Gk) : 0;
+         return {
+           xmin: xk,
+           xmax: Hk,
+           a: jk,
+           b: (Qk - jk * Gk) / mk
+         }
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L48-L49` → after: `L19468-L19476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19468-L19476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19468-L19476) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L48-L49)

```diff
-   8044: (EE, mE, XE) => {
-     EE.exports = XE(8052)()
+   9291: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Qk
+     });
+     var Qk = function(kk, mk) {
+       var Gk = kk.alwaysShow,
+         Qk = kk.ifOverflow;
+       return Gk && (Qk = "extendDomain"), Qk === mk
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L51-L52` → after: `L19478-L19484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19478-L19484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19478-L19484) · [Before (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L51-L52)

```diff
-   8061: EE => {
-     EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   8475: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Qk
+     });
+     var Qk = function(kk, mk) {
+       for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk]
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L54-L56` → after: `L19486-L19490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19486-L19490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19486-L19490) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L54-L56)

```diff
-   10075: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       default: () => CE
+   9288: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => Hk,
+       g: () => Mk,
+       j: () => dk
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L58-L64` → after: `L19492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19492) · [Before (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L58-L64)

```diff
-     var uE = XE(2050),
-       OE = XE(1991),
-       pE = XE(1530),
-       lE = XE(10077),
-       UE = XE(10056),
-       DE = XE(7930),
-       qE = XE(1412);
+     Gk(8469), Gk(68), Gk(8314);
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L66-L88` → after: `L19494-L19901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19494-L19901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19494-L19901) · [Before (L66-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L66-L88)

```diff
-     function CE() {
-       const {
-         t: EE
-       } = (0, pE.F)(), mE = (0, uE.useNavigatePreserveSearch)();
-       return (0, UE.e)(), (0, qE.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, qE.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, qE.jsx)(OE.d, {
-             onClick: () => {
-               mE(DE.X)
-             },
-             children: EE("shaderPackListing:backToPacks")
-           })
-         }), (0, qE.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
- ... (7 more removed lines; see GitHub link above)
+     function Qk(kk) {
+       return Qk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, Qk(kk)
+     }
+ 
+     function hk(kk, mk) {
+       var Gk = Object.keys(kk);
+       if (Object.getOwnPropertySymbols) {
+         var Qk = Object.getOwnPropertySymbols(kk);
+         mk && (Qk = Qk.filter((function(mk) {
+           return Object.getOwnPropertyDescriptor(kk, mk).enumerable
+         }))), Gk.push.apply(Gk, Qk)
+       }
+ ... (392 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L90` → after: `L19903-L19921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR19903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L19903-L19921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/152.js#L19903-L19921) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/152.js#L90)

```diff
-         })]
+         })))
+       }), []) : (Gk || []).map((function(kk) {
+         var mk = kk.item,
+           Gk = mk.type.defaultProps,
+           Qk = void 0 !== Gk ? Jk(Jk({}, Gk), mk.props) : {},
+           ck = Qk.dataKey,
+           xk = Qk.name,
+           Hk = Qk.legendType;
+         return {
+           inactive: Qk.hide,
+           dataKey: ck,
+           type: Mk.iconType || Hk || "square",
+           color: (0, hk.M)(mk),
+           value: xk || ck,
+           payload: Qk
+         }
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153];
+ export const ids = [153, 709];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L35` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L4-L14) · [Before (L4-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L4-L35)

```diff
-   10171: (EE, mE, XE) => {
-     function uE(EE) {
-       return uE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(EE) {
-         return typeof EE
-       } : function(EE) {
-         return EE && "function" == typeof Symbol && EE.constructor === Symbol && EE !== Symbol.prototype ? "symbol" : typeof EE
-       }, uE(EE)
-     }
-     Object.defineProperty(mE, "__esModule", {
-       value: !0
-     }), mE.default = void 0;
-     var OE = IE(XE(1392)),
-       pE = function(EE, mE) {
-         if (!mE && EE && EE.__esModule) return EE;
-         if (null === EE || "object" !== uE(EE) && "function" !== typeof EE) return {
-           default: EE
- ... (16 more removed lines; see GitHub link above)
+   10319: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Zk
+     });
+     var Qk = Gk(1976),
+       hk = Gk(1913),
+       ck = Gk(1424),
+       xk = Gk(10326),
+       Hk = Gk(10299),
+       Jk = Gk(7863),
+       dk = Gk(1322);
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L37-L74` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L16-L26) · [Before (L37-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L37-L74)

```diff
-     function CE(EE) {
-       if ("function" !== typeof WeakMap) return null;
-       var mE = new WeakMap,
-         XE = new WeakMap;
-       return (CE = function(EE) {
-         return EE ? XE : mE
-       })(EE)
-     }
- 
-     function IE(EE) {
-       return EE && EE.__esModule ? EE : {
-         default: EE
-       }
-     }
- 
-     function cE(EE, mE) {
- ... (22 more removed lines; see GitHub link above)
+     function Zk() {
+       const {
+         t: kk
+       } = (0, ck.F)(), mk = (0, Qk.useNavigatePreserveSearch)();
+       return (0, Hk.d)(), (0, dk.jsxs)("div", {
+         className: "ShaderPackPublishPage AnimFadeIn",
+         children: [(0, dk.jsx)("div", {
+           className: "ShaderPackPublishBack",
+           children: (0, dk.jsx)(hk.b, {
+             onClick: () => {
+               mk(Jk.W)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L76-L416` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L28-L37) · [Before (L76-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L76-L416)

```diff
-             e: function(EE) {
-               throw EE
-             },
-             f: OE
-           }
-         }
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }
-       var pE, lE = !0,
-         UE = !1;
-       return {
-         s: function() {
-           XE = XE.call(EE)
-         },
-         n: function() {
-           var EE = XE.next();
- ... (325 more removed lines; see GitHub link above)
+             children: kk("shaderPackListing:backToPacks")
+           })
+         }), (0, dk.jsx)("h1", {
+           className: "ShaderPackPublishTitle",
+           children: kk("shaderPackListing:publishTitle")
+         }), (0, dk.jsx)(xk.ShaderPackPublishForm, {
+           existing: null,
+           onPublished: kk => {
+             mk((0, Jk.$)(kk.packId), {
+               replace: !0
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L419-L465` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L40-L41) · [Before (L419-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L419-L465)

```diff
-         }]) && ME(mE.prototype, XE), uE && ME(mE, uE), Object.defineProperty(mE, "prototype", {
-           writable: !1
-         }), lE
-       }(pE.Component);
-     JE(yE, "propTypes", {
-       min: lE.default.number,
-       max: lE.default.number,
-       step: lE.default.number,
-       value: lE.default.number,
-       orientation: lE.default.string,
-       tooltip: lE.default.bool,
-       reverse: lE.default.bool,
-       labels: lE.default.object,
-       handleLabel: lE.default.string,
-       format: lE.default.func,
-       onChangeStart: lE.default.func,
- ... (31 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L468-L469` → after: `L44-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L44-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L44-L58) · [Before (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L468-L469)

```diff
-   8052: (EE, mE, XE) => {
-     var uE = XE(8061);
+   10389: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => hk,
+       g: () => ck
+     });
+     var Qk = Gk(39);
+     const hk = "shaderPack";
+     async function ck() {
+       var kk;
+       let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
+     }
+   },
+   8002: (kk, mk, Gk) => {
+     var Qk = Gk(8008);
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L512-L513` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L101-L102) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L512-L513)

```diff
-   8044: (EE, mE, XE) => {
-     EE.exports = XE(8052)()
+   7997: (kk, mk, Gk) => {
+     kk.exports = Gk(8002)()
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L515` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/153.js#L104) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/153.js#L515)

```diff
-   8061: EE => {
+   8008: kk => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L4-L11) · [Before (L5-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L5-L16)

```diff
-   41179: (EE, mE) => {
-     var XE = "anchor",
-       uE = [9875],
-       OE = "f13d",
-       pE = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     mE.b = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.f = mE.b
-   },
-   10471: (EE, mE) => {
+   10424: (kk, mk, Gk) => {
+     function Qk(kk) {
+       return Qk = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
+         return typeof kk
+       } : function(kk) {
+         return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
+       }, Qk(kk)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L448-L449) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L20-L28)

```diff
-     var XE = "bolt",
-       uE = [9889, "zap"],
-       OE = "f0e7",
-       pE = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [448, 512, uE, OE, pE]
-     }, mE.faBolt = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
+     var Rk = Ck;
+     mk.default = Rk
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L451-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L451-L457) · [Before (L30-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L30-L39)

```diff
-   10548: (EE, mE) => {
-     var XE = "circle",
-       uE = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       OE = "f111",
-       pE = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     mE.c = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [512, 512, uE, OE, pE]
-     }, mE.d = mE.c
+   10416: (kk, mk, Gk) => {
+     var Qk;
+     mk.e = void 0;
+     var hk = ((Qk = Gk(10424)) && Qk.__esModule ? Qk : {
+       default: Qk
+     }).default;
+     mk.e = hk
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L459) · [Before (L41-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L41-L118)

```diff
-   41181: (EE, mE) => {
-     var XE = "cloud",
-       uE = [9729],
-       OE = "f0c2",
-       pE = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     mE.d = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [576, 512, uE, OE, pE]
-     }, mE.e = mE.d
-   },
-   41183: (EE, mE) => {
-     var XE = "club",
-       uE = [9827],
-       OE = "f327",
-       pE = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   10434: (kk, mk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L462-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L462-L466) · [Before (L121-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L121-L129)

```diff
-     });
-     var XE = "plus",
-       uE = [10133, 61543, "add"],
-       OE = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     mE.definition = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [448, 512, uE, "2b", OE]
-     }, mE.faPlus = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = "2b", mE.svgPathData = OE, mE.aliases = uE
+     }), mk.capitalize = function(kk) {
+       return kk.charAt(0).toUpperCase() + kk.substr(1)
+     }, mk.clamp = function(kk, mk, Gk) {
+       return Math.min(Math.max(kk, mk), Gk)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L468-L469) · [Before (L131-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L131-L294)

```diff
-   11528: (EE, mE) => {
-     var XE = "snowflake",
-       uE = [10052, 10054],
-       OE = "f2dc",
-       pE = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     mE.c = {
-       prefix: "fas",
-       iconName: XE,
-       icon: [512, 512, uE, OE, pE]
-     }, mE.d = mE.c
-   },
-   41200: (EE, mE) => {
-     var XE = "spade",
-       uE = [9824],
-       OE = "f2f4",
-       pE = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   8002: (kk, mk, Gk) => {
+     var Qk = Gk(8008);
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L512-L513) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L337-L338)

```diff
-   8044: (EE, mE, XE) => {
-     EE.exports = XE(8052)()
+   7997: (kk, mk, Gk) => {
+     kk.exports = Gk(8002)()
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L515) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L340)

```diff
-   8061: EE => {
+   8008: kk => {
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L518-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L518-L520) · [Before (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L343-L345)

```diff
-   42003: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => lE
+   10426: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       default: () => Lk
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L522-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L522-L691) · [Before (L347-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L347-L353)

```diff
-     var uE = XE(86);
-     const OE = uE.useLayoutEffect;
-     const pE = function(EE) {
-       var mE = (0, uE.useRef)(EE);
-       return OE((function() {
-         mE.current = EE
-       })), mE
+     var Qk = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function kk(kk, mk) {
+           var Gk = -1;
+           return kk.some((function(kk, Qk) {
+             return kk[0] === mk && (Gk = Qk, !0)
+           })), Gk
+         }
+         return function() {
+           function mk() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(mk.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (154 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L693-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L693-L721) · [Before (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L355-L357)

```diff
-     var lE = function(EE) {
-       var mE = pE(EE);
-       (0, uE.useEffect)((function() {
+ 
+     function gk(kk) {
+       return hk ? Uk(kk) ? function(kk) {
+         var mk = kk.getBBox();
+         return lk(0, 0, mk.width, mk.height)
+       }(kk) : Xk(kk) : Mk
+     }
+ 
+     function lk(kk, mk, Gk, Qk) {
+       return {
+         x: kk,
+         y: mk,
+         width: Gk,
+         height: Qk
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L723-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L723-L791) · [Before (L359-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L359-L476)

```diff
-           var XE;
-           if (null != mE.current && (XE = mE.current(EE)), EE.defaultPrevented && (EE.returnValue = ""), "string" === typeof XE) return EE.returnValue = XE, XE
-         };
-         return window.addEventListener("beforeunload", EE),
-           function() {
-             window.removeEventListener("beforeunload", EE)
-           }
-       }), [])
-     }
-   },
-   41910: EE => {
-     var mE, XE = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       uE = /OS X/.test(XE),
-       OE = /Opera/.test(XE),
-       pE = !/like Gecko/.test(XE) && !OE,
-       lE = EE.exports = {
- ... (102 more removed lines; see GitHub link above)
+           var mk = kk.x,
+             Gk = kk.y,
+             Qk = kk.width,
+             hk = kk.height,
+             ck = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             xk = Object.create(ck.prototype);
+           return Zk(xk, {
+             x: mk,
+             y: Gk,
+             width: Qk,
+             height: hk,
+             top: Gk,
+             right: mk + Qk,
+             bottom: hk + Gk,
+             left: mk
+           }), xk
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L793-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/154.js#L793-L799) · [Before (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/154.js#L478-L482)

```diff
-     for (mE = 58; mE < 65; ++mE) lE[mE] = String.fromCharCode(mE);
-     for (mE = 48; mE < 58; ++mE) lE[mE] = mE - 48 + "";
-     for (mE = 65; mE < 91; ++mE) lE[mE] = String.fromCharCode(mE);
-     for (mE = 96; mE < 106; ++mE) lE[mE] = "<num-" + (mE - 96) + ">";
-     for (mE = 112; mE < 136; ++mE) lE[mE] = "F" + (mE - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(kk) {
+       Pk.prototype[kk] = function() {
+         var mk;
+         return (mk = Rk.get(this))[kk].apply(mk, arguments)
+       }
+     }));
+     const Lk = "undefined" !== typeof ck.ResizeObserver ? ck.ResizeObserver : Pk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR3) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/155.js#L3) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 156];
+ export const ids = [155];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/155.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/155.js#L4)

```diff
-   8074: (EE, mE, XE) => {
+   41517: (kk, mk) => {
+     var Gk = "anchor",
+       Qk = [9875],
+       hk = "f13d",
+       ck = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     mk.e = {
+       prefix: "fas",
+       iconName: Gk,
+       icon: [576, 512, Qk, hk, ck]
+     }, mk.f = mk.e
+   },
+   10744: (kk, mk) => {
+     Object.defineProperty(mk, "__esModule", {
+       value: !0
+     });
+     var Gk = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/155.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/155.js#L6-L7)

```diff
-       d: () => lE,
-       h: () => pE
+       e: () => xk
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/155.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/155.js#L9-L17)

```diff
-     var uE = XE(1547),
-       OE = XE(2032);
-     async function pE(EE, mE) {
-       try {
-         return await OE.b.getGame(EE, mE, !0)
-       } catch (XE) {
-         if ((0, OE.c)(XE)) throw XE;
-         return console.error("Failed to get game, asking again", XE), await OE.b.getGame(EE, mE, !0)
-       }
+     var Qk = Gk(68);
+     const hk = Qk.useLayoutEffect;
+     const ck = function(kk) {
+       var mk = (0, Qk.useRef)(kk);
+       return hk((function() {
+         mk.current = kk
+       })), mk
+     };
+     var xk = function(kk) {
+       var mk = ck(kk);
+       (0, Qk.useEffect)((function() {
+         var kk = function(kk) {
+           var Gk;
+           if (null != mk.current && (Gk = mk.current(kk)), kk.defaultPrevented && (kk.returnValue = ""), "string" === typeof Gk) return kk.returnValue = Gk, Gk
+         };
+         return window.addEventListener("beforeunload", kk),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L19-L238` → after: `L368-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L368-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/155.js#L368-L476) · [Before (L19-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/155.js#L19-L238)

```diff
-     async function lE(EE) {
-       const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === mE.status || 403 === mE.status) return null;
-       if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
-       return await mE.json()
-     }
-   },
-   12910: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => cE,
-       e: () => DE,
-       f: () => qE,
- ... (204 more removed lines; see GitHub link above)
+   },
+   42330: kk => {
+     var mk, Gk = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       Qk = /OS X/.test(Gk),
+       hk = /Opera/.test(Gk),
+       ck = !/like Gecko/.test(Gk) && !hk,
+       xk = kk.exports = {
+         0: Qk ? "<menu>" : "<UNK>",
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

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L240-L248` → after: `L478-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L478-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/155.js#L478-L482) · [Before (L240-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/155.js#L240-L248)

```diff
-       return {
-         target: {
-           ...await (0, cE.d)(CE, AE, XE, !1),
-           postCookies: JE
-         },
-         matchedAt: ME,
-         freshMs: cE.b
-       }
-     }
+     for (mk = 58; mk < 65; ++mk) xk[mk] = String.fromCharCode(mk);
+     for (mk = 48; mk < 58; ++mk) xk[mk] = mk - 48 + "";
+     for (mk = 65; mk < 91; ++mk) xk[mk] = String.fromCharCode(mk);
+     for (mk = 96; mk < 106; ++mk) xk[mk] = "<num-" + (mk - 96) + ">";
+     for (mk = 112; mk < 136; ++mk) xk[mk] = "F" + (mk - 111)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [156];
+ export const ids = [156, 157];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L4)

```diff
-   8074: (EE, mE, XE) => {
+   8023: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L6-L10) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L6-L10)

```diff
-       d: () => lE,
-       h: () => pE
-     });
-     var uE = XE(1547),
-       OE = XE(2032);
+       e: () => xk,
+       g: () => ck
+     });
+     var Qk = Gk(1439),
+       hk = Gk(1958);
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L15)

```diff
-         if ((0, OE.c)(XE)) throw XE;
+         if ((0, hk.f)(Gk)) throw Gk;
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L20)

```diff
-       const mE = await fetch(`${uE.clientSideServerUrls.s3Url}/${EE}`, {
+       const mk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${kk}`, {
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L26)

```diff
-       if (!mE.ok) throw new Error(`Failed to download the texture pack (${mE.status})`);
+       if (!mk.ok) throw new Error(`Failed to download the texture pack (${mk.status})`);
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L30-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L30-L131) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L30)

```diff
-   43936: (EE, mE, XE) => {
+   13136: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => Mk,
+       h: () => Jk,
+       i: () => dk,
+       k: () => jk,
+       o: () => nk
+     });
+     var Qk = Gk(730),
+       hk = Gk(1473),
+       ck = Gk(2345);
+     const xk = 5e3;
+ 
+     function Hk(kk) {
+       return kk.code !== Qk.i.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.Nm ? null : void 0 !== kk.debugResult.error ? (0, ck.c)(kk.debugResult.error) ? "unreachable" : null : kk.message === Qk.j || kk.message === Qk.f ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L135) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L34)

```diff
-     var uE = XE(8074);
+     var Qk = Gk(8023);
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L139-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/156.js#L139-L246) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/156.js#L38-L39)

```diff
-         packKey: async mE => (await (0, uE.h)(EE, mE)).customTexturePackKey,
-         fetchPack: uE.d
+         packKey: async mk => (await (0, Qk.g)(kk, mk)).customTexturePackKey,
+         fetchPack: Qk.e
+       }
+     }
+   },
+   55342: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       fetchGuestContext: () => ek,
+       guestJoinTarget: () => Ck,
+       guestJoinWithPack: () => Uk,
+       guestPackForGame: () => Xk,
+       invalidateGuestTrafficCode: () => qk
+     });
+     var Qk = Gk(1473),
+       hk = Gk(1439),
+       ck = Gk(1958),
+ ... (92 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/157.js#L4)

```diff
-   8091: (EE, mE, XE) => {
+   8023: (kk, mk, Gk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/157.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/157.js#L6-L7)

```diff
-       d: () => CE,
-       h: () => qE
+       e: () => xk,
+       g: () => ck
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/157.js#L9-L17) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/157.js#L9-L17)

```diff
-     var uE = XE(86),
-       OE = XE(1991),
-       pE = XE(1530),
-       lE = XE(129),
-       UE = XE(6125),
-       DE = XE(1412);
- 
-     function qE() {
-       return !(0, lE.isMobile)()
+     var Qk = Gk(1439),
+       hk = Gk(1958);
+     async function ck(kk, mk) {
+       try {
+         return await hk.b.getGame(kk, mk, !0)
+       } catch (Gk) {
+         if ((0, hk.f)(Gk)) throw Gk;
+         return console.error("Failed to get game, asking again", Gk), await hk.b.getGame(kk, mk, !0)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L208-L659` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/157.js#L38-L39) · [Before (L208-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/157.js#L208-L659)

```diff
-         loading: XE,
-         error: pE,
-         setError: lE,
-         onFiles: async function(XE) {
-           if (!UE.current) {
-             UE.current = !0, OE(!0), lE(null);
-             try {
-               await EE(await (0, CE.b)(XE))
-             } catch (uE) {
-               uE instanceof IE.e ? lE((0, cE.h)(mE, uE.translationKey, uE.params)) : (console.error("Failed to load the shader pack", uE), lE(mE("shaderPack:unexpectedError")))
-             } finally {
-               UE.current = !1, OE(!1)
-             }
-           }
-         }
-       }
- ... (436 more removed lines; see GitHub link above)
+         packKey: async mk => (await (0, Qk.g)(kk, mk)).customTexturePackKey,
+         fetchPack: Qk.e
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L3)

```diff
- export const ids = [158];
+ export const ids = [158, 163, 201];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L4-L7) · [Before (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L5-L30)

```diff
-   9514: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       Graph: () => FE,
-       debug: () => sX,
-       default: () => BX,
-       graphlib: () => pE,
-       layout: () => MX,
-       util: () => RX,
-       version: () => pm
-     });
-     var uE = Object.defineProperty,
-       OE = (EE, mE, XE) => ((EE, mE, XE) => mE in EE ? uE(EE, mE, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: XE
- ... (10 more removed lines; see GitHub link above)
+   8064: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Zk,
+       d: () => dk
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L32-L260` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L9-L14) · [Before (L32-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L32-L260)

```diff
-     var lE = Object.defineProperty,
-       UE = (EE, mE) => {
-         for (var XE in mE) lE(EE, XE, {
-           get: mE[XE],
-           enumerable: !0
-         })
-       },
-       DE = class {
-         constructor(EE) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (213 more removed lines; see GitHub link above)
+     var Qk = Gk(68),
+       hk = Gk(1913),
+       ck = Gk(1424),
+       xk = Gk(110),
+       Hk = Gk(6081),
+       Jk = Gk(1322);
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L262-L263` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L16-L17) · [Before (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L262-L263)

```diff
-     function cE(EE, mE) {
-       return IE(EE, mE.v, mE.w, mE.name)
+     function dk() {
+       return !(0, xk.isMobile)()
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L267-L271` → after: `L21-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L21-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L21-L48) · [Before (L267-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L267-L271)

```diff
-       let mE = {
-           options: {
-             directed: EE.isDirected(),
-             multigraph: EE.isMultigraph(),
-             compound: EE.isCompound()
+       let {
+         disabled: mk,
+         openFolderPicker: Gk,
+         onFiles: xk
+       } = kk;
+       const {
+         t: Zk
+       } = (0, ck.F)(), jk = (0, Qk.useRef)(null);
+       return (0, Jk.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, Jk.jsx)("input", {
+           ref: jk,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L273-L288` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L50-L52) · [Before (L273-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L273-L288)

```diff
-           nodes: ME(EE),
-           edges: eE(EE)
-         },
-         XE = EE.graph();
-       return void 0 !== XE && (mE.value = structuredClone(XE)), mE
-     }
- 
-     function ME(EE) {
-       return EE.nodes().map((mE => {
-         let XE = EE.node(mE),
-           uE = EE.parent(mE),
-           OE = {
-             v: mE
-           };
-         return void 0 !== XE && (OE.value = XE), void 0 !== uE && (OE.parent = uE), OE
-       }))
+           children: Zk("general:chooseZip")
+         })]
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L292-L299` → after: `L73-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L73-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L73-L103) · [Before (L292-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L292-L299)

```diff
-       return EE.edges().map((mE => {
-         let XE = EE.edge(mE),
-           uE = {
-             v: mE.v,
-             w: mE.w
-           };
-         return void 0 !== mE.name && (uE.name = mE.name), void 0 !== XE && (uE.value = XE), uE
-       }))
+       let {
+         diagnostics: mk,
+         more: Gk = 0,
+         t: Qk
+       } = kk;
+       return (0, ck.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [mk.map(((kk, mk) => {
+           const Gk = (0, hk.e)(kk),
+             Hk = function(kk, mk) {
+               const Gk = (0, hk.c)(null !== kk && void 0 !== kk ? kk : []);
+               if (0 === Gk.length) return null;
+               return Gk.map((kk => kk.map((kk => mk(xk[kk]))).join(", "))).join("; ")
+             }(kk.variants, Qk);
+           return (0, ck.jsxs)("li", {
+             children: [Gk && (0, ck.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L303-L312` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L107-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L107-L123) · [Before (L303-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L303-L312)

```diff
-       let mE = new DE(EE.options);
-       return void 0 !== EE.value && mE.setGraph(EE.value), EE.nodes.forEach((EE => {
-         mE.setNode(EE.v, EE.value), EE.parent && mE.setParent(EE.v, EE.parent)
-       })), EE.edges.forEach((EE => {
-         mE.setEdge({
-           v: EE.v,
-           w: EE.w,
-           name: EE.name
-         }, EE.value)
-       })), mE
+       let {
+         className: mk,
+         label: Gk,
+         diagnostics: hk,
+         t: xk
+       } = kk;
+       return 0 === hk.length ? null : (0, ck.jsxs)(ck.Fragment, {
+         children: [(0, ck.jsxs)("div", {
+           className: mk,
+           children: [(0, ck.jsx)(Qk.c, {
+             name: "triangle-exclamation"
+           }), " ", xk(Gk)]
+         }), (0, ck.jsx)(Hk, {
+           diagnostics: hk,
+           t: xk
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L314-L333` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L125-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L125-L129) · [Before (L314-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L314-L333)

```diff
-     UE({}, {
-       read: () => AE,
-       write: () => LE
-     });
-     var PE = {};
-     UE(PE, {
-       CycleException: () => iE,
-       bellmanFord: () => JE,
-       components: () => TE,
-       dijkstra: () => HE,
-       dijkstraAll: () => hE,
-       findCycles: () => zE,
-       floydWarshall: () => SE,
-       isAcyclic: () => RE,
-       postorder: () => gE,
-       preorder: () => WE,
- ... (4 more removed lines; see GitHub link above)
+   },
+   10337: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Xk,
+       c: () => Uk
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L335` → after: `L131-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L131-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L131-L142) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L335)

```diff
-     var oE = () => 1;
+     var Qk = Gk(68),
+       hk = Gk(1291),
+       ck = Gk.n(hk),
+       xk = Gk(7991),
+       Hk = Gk(1922),
+       Jk = Gk(1807),
+       dk = Gk(1424),
+       Zk = Gk(10343),
+       jk = Gk(6154),
+       Mk = Gk(8048),
+       nk = Gk(8064),
+       ek = Gk(1322);
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L337-L350` → after: `L144-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L144-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L144-L196) · [Before (L337-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L337-L350)

```diff
-     function JE(EE, mE, XE, uE) {
-       return function(EE, mE, XE, uE) {
-         let OE, pE = {},
-           lE = 0,
-           UE = EE.nodes(),
-           DE = function(EE) {
-             let mE = pE[EE.v],
-               uE = pE[EE.w];
-             if (!mE || !uE) return;
-             let lE = XE(EE);
-             mE.distance + lE < uE.distance && (pE[EE.w] = {
-               distance: mE.distance + lE,
-               predecessor: EE.v
-             }, OE = !0)
+     function Xk(kk) {
+       let {
+         busy: mk,
+         disabled: Gk,
+         onFiles: Qk,
+         footer: hk
+       } = kk;
+       const {
+         t: Zk
+       } = (0, dk.F)(), {
+         getRootProps: jk,
+         getInputProps: Mk,
+         isDragActive: Xk,
+         open: Uk
+       } = (0, xk.d)({
+         onDrop: Qk,
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L352-L377` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L198-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L198-L199) · [Before (L352-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L352-L377)

```diff
-           qE = function() {
-             UE.forEach((function(EE) {
-               uE(EE).forEach((function(mE) {
-                 let XE = mE.v === EE ? mE.v : mE.w,
-                   uE = XE === mE.v ? mE.w : mE.v;
-                 DE({
-                   v: XE,
-                   w: uE
-                 })
-               }))
-             }))
-           };
-         UE.forEach((function(EE) {
-           let XE = EE === mE ? 0 : Number.POSITIVE_INFINITY;
-           pE[EE] = {
-             distance: XE,
- ... (10 more removed lines; see GitHub link above)
+           children: hk
+         })]
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L382-L423` → after: `L204-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L204-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L204-L220) · [Before (L382-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L382-L423)

```diff
-       let mE, XE = {},
-         uE = [];
- 
-       function OE(uE) {
-         var pE, lE;
-         uE in XE || (XE[uE] = !0, mE.push(uE), null == (pE = EE.successors(uE)) || pE.forEach(OE), null == (lE = EE.predecessors(uE)) || lE.forEach(OE))
-       }
-       return EE.nodes().forEach((function(EE) {
-         mE = [], OE(EE), mE.length && uE.push(mE)
-       })), uE
-     }
-     var yE = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: mk
+       } = (0, dk.F)(), [Gk, hk] = (0, Qk.useState)(!1), [ck, xk] = (0, Qk.useState)(null), Hk = (0, Qk.useRef)(!1);
+       return {
+         loading: Gk,
+         error: ck,
+         setError: xk,
+         onFiles: async function(Gk) {
+           if (!Hk.current) {
+             Hk.current = !0, hk(!0), xk(null);
+             try {
+               await kk(await (0, Zk.e)(Gk))
+             } catch (Qk) {
+               Qk instanceof jk.d ? xk((0, Mk.i)(mk, Qk.translationKey, Qk.params)) : (console.error("Failed to load the shader pack", Qk), xk(mk("shaderPack:unexpectedError")))
+             } finally {
+               Hk.current = !1, hk(!1)
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L452-L491` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L223) · [Before (L452-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L452-L491)

```diff
-         _swap(EE, mE) {
-           let XE = this._arr,
-             uE = this._keyIndices,
-             OE = XE[EE],
-             pE = XE[mE];
-           XE[EE] = pE, XE[mE] = OE, uE[pE.key] = EE, uE[OE.key] = mE
-         }
-       },
-       bE = () => 1;
- 
-     function HE(EE, mE, XE, uE) {
-       return function(EE, mE, XE, uE) {
-         let OE, pE, lE = {},
-           UE = new yE,
-           DE = function(EE) {
-             let mE = EE.v !== OE ? EE.v : EE.w,
- ... (24 more removed lines; see GitHub link above)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L494-L497` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L235-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L235-L239) · [Before (L494-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L494-L497)

```diff
-     function hE(EE, mE, XE) {
-       return EE.nodes().reduce((function(uE, OE) {
-         return uE[OE] = HE(EE, OE, mE, XE), uE
-       }), {})
+     function ck(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Qk = {};
+       for (const hk in Gk) Qk[hk] = `\0${hk}\0`;
+       return kk(mk, Qk).replace(/\0(\w+)\0/g, ((kk, mk) => Gk[mk]))
```

#### 16. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L501-L534` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L243) · [Before (L501-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L501-L534)

```diff
-       let mE = 0,
-         XE = [],
-         uE = {},
-         OE = [];
- 
-       function pE(lE) {
-         var UE;
-         let DE = uE[lE] = {
-           onStack: !0,
-           lowlink: mE,
-           index: mE++
-         };
-         if (XE.push(lE), null == (UE = EE.successors(lE)) || UE.forEach((function(EE) {
-             if (EE in uE) {
-               let mE = uE[EE];
-               null != mE && mE.onStack && (DE.lowlink = Math.min(DE.lowlink, mE.index))
- ... (18 more removed lines; see GitHub link above)
+       return null === kk.file ? null : kk.line > 0 ? `${kk.file}:${kk.line}` : kk.file
```

#### 17. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L538-L586` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L247-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L247-L250) · [Before (L538-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L538-L586)

```diff
-       return jE(EE).filter((function(mE) {
-         var XE;
-         let uE = mE[0];
-         return !!uE && (mE.length > 1 || 1 === mE.length && (null != (XE = EE.outEdges(uE, uE)) ? XE : []).length > 0)
-       }))
-     }
-     var QE = () => 1;
- 
-     function SE(EE, mE, XE) {
-       return function(EE, mE, XE) {
-         let uE = {},
-           OE = EE.nodes();
-         return OE.forEach((function(EE) {
-           let pE = {};
-           uE[EE] = pE, pE[EE] = {
-             distance: 0,
- ... (33 more removed lines; see GitHub link above)
+       const mk = new Map(kk.map((kk => [Jk(kk).join("."), kk])));
+       if (0 === mk.size) return [];
+       const Gk = Zk([...mk.values()]);
+       return 0 === Gk[0].length ? [] : Gk
```

#### 18. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L595-L603` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L254) · [Before (L595-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L595-L603)

```diff
-       let mE = {},
-         XE = {},
-         uE = [];
-       if (EE.sinks().forEach((function OE(pE) {
-           var lE;
-           if (pE in XE) throw new iE;
-           pE in mE || (XE[pE] = !0, mE[pE] = !0, null == (lE = EE.predecessors(pE)) || lE.forEach(OE), delete XE[pE], uE.push(pE))
-         })), Object.keys(mE).length !== EE.nodeCount()) throw new iE;
-       return uE
+       return hk.map((mk => mk(kk)))
```

#### 19. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L607-L611` → after: `L259-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L259-L267) · [Before (L607-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L607-L611)

```diff
-       try {
-         sE(EE)
-       } catch (mE) {
-         if (mE instanceof iE) return !1;
-         throw mE
+       const mk = hk.map((mk => new Set(kk.map(mk)))),
+         Gk = mk.reduce(((kk, mk) => kk * mk.size), 1),
+         Qk = mk.every(((kk, mk) => 1 === kk.size || kk.size === dk[mk]));
+       if (Gk === kk.length && Qk) return [hk.filter(((kk, Gk) => 1 === mk[Gk].size)).map((mk => mk(kk[0])))];
+       let ck = null;
+       for (let xk = 0; xk < hk.length; xk++) {
+         if (1 === mk[xk].size) continue;
+         const Gk = jk(kk, hk[xk]).flatMap(Zk);
+         (null === ck || Gk.length < ck.length) && (ck = Gk)
```

#### 20. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L613-L646` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L269) · [Before (L613-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L613-L646)

```diff
-       return !0
-     }
- 
-     function BE(EE, mE, XE, uE, OE) {
-       Array.isArray(mE) || (mE = [mE]);
-       let pE = mE => {
-           var XE;
-           return null != (XE = EE.isDirected() ? EE.successors(mE) : EE.neighbors(mE)) ? XE : []
-         },
-         lE = {};
-       return mE.forEach((function(mE) {
-         if (!EE.hasNode(mE)) throw new Error("Graph does not have node: " + mE);
-         OE = fE(EE, mE, "post" === XE, lE, pE, uE, OE)
-       })), OE
-     }
- 
- ... (18 more removed lines; see GitHub link above)
+       return ck
```

#### 21. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L650-L676` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L273-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L273-L277) · [Before (L650-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L650-L676)

```diff
-       var XE;
-       let uE, OE = new DE,
-         pE = {},
-         lE = new yE;
- 
-       function UE(EE) {
-         let XE = EE.v === uE ? EE.w : EE.v,
-           OE = lE.priority(XE);
-         if (void 0 !== OE) {
-           let UE = mE(EE);
-           UE < OE && (pE[XE] = uE, lE.decrease(XE, UE))
-         }
-       }
-       if (0 === EE.nodeCount()) return OE;
-       EE.nodes().forEach((function(EE) {
-         lE.add(EE, Number.POSITIVE_INFINITY), OE.setNode(EE)
- ... (11 more removed lines; see GitHub link above)
+       const Gk = new Map;
+       for (const hk of kk) {
+         var Qk;
+         const kk = mk(hk);
+         Gk.set(kk, [...null !== (Qk = Gk.get(kk)) && void 0 !== Qk ? Qk : [], hk])
```

#### 22. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L678` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L279) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L678)

```diff
-       return OE
+       return [...Gk.values()]
```

#### 23. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L681-L704` → after: `L295-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L295-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L295-L305) · [Before (L681-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L681-L704)

```diff
-     function NE(EE, mE, XE, uE) {
-       return function(EE, mE, XE, uE) {
-         if (void 0 === XE) return HE(EE, mE, XE, uE);
-         let OE = !1,
-           pE = EE.nodes();
-         for (let lE = 0; lE < pE.length; lE++) {
-           let UE = pE[lE];
-           if (void 0 === UE) continue;
-           let DE = uE(UE);
-           for (let EE = 0; EE < DE.length; EE++) {
-             let mE = DE[EE];
-             if (!mE) continue;
-             let uE = mE.v === UE ? mE.v : mE.w;
-             XE({
-               v: uE,
-               w: uE === mE.v ? mE.w : mE.v
- ... (8 more removed lines; see GitHub link above)
+     function jk(kk) {
+       let {
+         href: mk,
+         text: Gk
+       } = kk;
+       return (0, Hk.jsx)("a", {
+         className: "ShaderPackHelpLink",
+         href: mk,
+         target: "_blank",
+         rel: "noopener noreferrer",
+         children: Gk
```

#### 24. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L709-L712` → after: `L309-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L309-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L309-L330) · [Before (L709-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L709-L712)

```diff
-     function wE(EE, mE, XE, uE) {
-       let OE = uE;
-       for (; EE.hasNode(OE);) OE = tE(uE);
-       return XE.dummy = mE, EE.setNode(OE, XE), OE
+     function Mk(kk) {
+       let {
+         className: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, ck.F)(), Mk = Gk("shaderPackListing:bloxdhubHelp", {
+         site: Jk,
+         docs: dk
+       }).split(Zk);
+       return (0, Hk.jsx)("p", {
+         className: mk,
+         children: Mk.map(((kk, mk) => kk === Jk ? (0, Hk.jsx)(jk, {
+           href: hk.h,
+           text: hk.e
+         }, mk) : kk === dk ? (0, Hk.jsx)(jk, {
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L716-L723` → after: `L356-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L356-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L356-L494) · [Before (L716-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L716-L723)

```diff
-       let mE = new FE({
-         multigraph: EE.isMultigraph()
-       }).setGraph(EE.graph());
-       return EE.nodes().forEach((XE => {
-         EE.children(XE).length || mE.setNode(XE, EE.node(XE))
-       })), EE.edges().forEach((XE => {
-         mE.setEdge(XE, EE.edge(XE))
-       })), mE
+       var mk, Gk, jk;
+       let {
+         existing: qk,
+         onPublished: Rk
+       } = kk;
+       const {
+         t: Pk
+       } = (0, ek.F)(), {
+         userContext: Lk,
+         isUserContextUpdating: ik
+       } = (0, Zk.b)(), [Ik, Tk] = (0, Qk.useState)(null), [vk, Sk] = (0, Qk.useState)(0), [uk, Dk] = (0, Qk.useState)(null !== (mk = null === qk || void 0 === qk ? void 0 : qk.name) && void 0 !== mk ? mk : ""), ak = (0, Qk.useRef)(uk), wk = (0, Qk.useRef)(""), Ek = kk => {
+         ak.current = kk, Dk(kk)
+       }, [Yk, Ok] = (0, Qk.useState)(null !== (Gk = null === qk || void 0 === qk ? void 0 : qk.description) && void 0 !== Gk ? Gk : ""), Kk = (0, Qk.useRef)(Yk), bk = (0, Qk.useRef)(""), tk = kk => {
+         Kk.current = kk, Ok(kk)
+       }, [Bk, Nk] = (0, Qk.useState)(!1), {
+         loading: Wk,
+ ... (123 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L726-L736` → after: `L497-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L497-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L497-L533) · [Before (L726-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L726-L736)

```diff
-     function vE(EE, mE) {
-       let XE, uE, OE = EE.x,
-         pE = EE.y,
-         lE = mE.x - OE,
-         UE = mE.y - pE,
-         DE = EE.width / 2,
-         qE = EE.height / 2;
-       if (!lE && !UE) throw new Error("Not possible to find intersection inside of the rectangle");
-       return Math.abs(UE) * DE > Math.abs(lE) * qE ? (UE < 0 && (qE = -qE), XE = qE * lE / UE, uE = qE) : (lE < 0 && (DE = -DE), XE = DE, uE = DE * UE / lE), {
-         x: OE + XE,
-         y: pE + uE
+     function Ck(kk) {
+       var mk;
+       let {
+         picked: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, ek.F)(), {
+         validation: hk
+       } = Gk;
+       if (null === hk) return (0, pk.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: Qk("shaderPackListing:publishUnchecked")
+       });
+       if (!hk.ok) {
+         const {
+ ... (21 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L740-L745` → after: `L576-L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L576-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L576-L583) · [Before (L740-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L740-L745)

```diff
-     function nE(EE) {
-       let mE = Em(rE(EE) + 1).map((() => []));
-       return EE.nodes().forEach((XE => {
-         let uE = EE.node(XE),
-           OE = uE.rank;
-         void 0 !== OE && (mE[OE] || (mE[OE] = []), mE[OE][uE.order] = XE)
+     function xk() {
+       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: mk,
+           textureNameToIndex: Gk,
+           textureAnimationData: ck
+         } = kk;
+         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
```

#### 28. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L749-L754` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L587-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L587-L589) · [Before (L749-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L749-L754)

```diff
-     function VE(EE, mE, XE, uE) {
-       let OE = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (OE.rank = XE, OE.order = uE), wE(EE, "border", OE, mE)
+     function Hk() {
+       if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return hk
```

#### 29. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L756` → after: `L591-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L591-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L591-L604) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L756)

```diff
-     var YE = 65535;
+   },
+   10378: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Zk,
+       g: () => nk,
+       i: () => jk
+     });
+     var Qk = Gk(5878),
+       hk = Gk(10381),
+       ck = Gk(10383),
+       xk = Gk(10371),
+       Hk = Gk(787);
+     const Jk = 100,
+       dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 30. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L758-L769` → after: `L606-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L606-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L606-L617) · [Before (L758-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L758-L769)

```diff
-     function kE(EE, mE) {
-       if (mE.length > YE) {
-         let XE = function(EE) {
-           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YE,
-             XE = [];
-           for (let uE = 0; uE < EE.length; uE += mE) {
-             let OE = EE.slice(uE, uE + mE);
-             XE.push(OE)
-           }
-           return XE
-         }(mE);
-         return EE(...XE.map((mE => EE(...mE))))
+     function Zk(kk) {
+       var mk;
+       const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
+         Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
+       return Qk ? {
+         forWarnings: Qk,
+         errors: Gk,
+         warnings: []
+       } : {
+         forWarnings: Qk,
+         errors: kk.errors,
+         warnings: Gk
```

#### 31. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L774-L777` → after: `L621-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L621-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L621-L643) · [Before (L774-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L774-L777)

```diff
-     function rE(EE) {
-       let mE = EE.nodes().map((mE => {
-         let XE = EE.node(mE).rank;
-         return void 0 === XE ? Number.MIN_VALUE : XE
+     function jk(kk, mk, Gk) {
+       let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
+       return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
+     }
+     async function Mk(kk, mk, Gk, hk) {
+       if (mk.errors.length > 0) return ek(kk, mk.errors, mk);
+       const ck = await
+       function(kk) {
+         return (0, Hk.c)(kk, "validate the shader pack")
+       }(hk);
+       if (!ck) return null;
+       if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
+       const xk = await async function(kk) {
+         try {
+           return await kk.requestDevice()
+         } catch (mk) {
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L785` → after: `L646-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L646-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L646-L667) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L785)

```diff
-         return mE()
+         const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
+           mk.pushErrorScope("validation");
+           const Qk = mk.createShaderModule({
+               code: Gk.code
+             }),
+             hk = mk.popErrorScope(),
+             {
+               messages: ck
+             } = await Qk.getCompilationInfo(),
+             xk = ck.filter((kk => "error" === kk.type)).map((mk => kk.mapValidationMessage(Gk, mk))),
+             Hk = await hk;
+           Hk && 0 === xk.length && xk.push({
+             file: null,
+             line: 0,
+             message: Hk.message,
+             variants: [Gk.key]
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L787` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L669) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L787)

```diff
-         console.log(EE + " time: " + (Date.now() - XE) + "ms")
+         xk.destroy()
```

#### 34. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L790-L821` → after: `L672-L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L672-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L672-L686) · [Before (L790-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L790-L821)

```diff
- 
-     function dE(EE, mE) {
-       return mE()
-     }
-     var aE = 0;
- 
-     function tE(EE) {
-       return EE + "" + ++aE
-     }
- 
-     function Em(EE, mE) {
-       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == mE && (mE = EE, EE = 0);
-       let uE = EE => EE < mE;
-       XE < 0 && (uE = EE => mE < EE);
-       let OE = [];
- ... (16 more removed lines; see GitHub link above)
+     async function nk(kk, mk) {
+       var Gk, Qk;
+       let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
+       if (!(0, ck.shaderPackNeedsCheck)(kk, mk) || (0, ck.isOtherApiVersion)(kk) || null !== (Gk = kk.validation) && void 0 !== Gk && Gk.failedInGame) return kk;
+       const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
+       if (!dk) return kk;
+       const Zk = !1 === (null === (Qk = kk.validation) || void 0 === Qk ? void 0 : Qk.ok) && !kk.validation.fromRecheck,
+         jk = {
+           ...kk,
+           validation: Zk ? dk : {
+             ...dk,
+             fromRecheck: !0
+           }
+         };
+       return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
```

#### 35. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L826-L842` → after: `L690-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L690-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L690-L697) · [Before (L826-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L826-L842)

```diff
-       var uE, OE, pE, lE, UE, DE;
-       if (!(EE && mE && XE && "edge" === mE.dummy && "edge" === XE.dummy && mE.edgeObj && XE.edgeObj && EE[mE.edgeObj.v] && EE[XE.edgeObj.v] && EE[mE.edgeObj.w] && EE[XE.edgeObj.w])) return 0;
-       let qE = !0;
-       mE.edgeObj.w === XE.edgeObj.w && (qE = !1);
-       let CE = qE ? null != (OE = null == (uE = EE[mE.edgeObj.v]) ? void 0 : uE.rank) ? OE : NaN : null != (lE = null == (pE = EE[mE.edgeObj.w]) ? void 0 : pE.rank) ? lE : NaN,
-         IE = Object.entries(EE).find((EE => {
-           var XE, uE;
-           return (null == (XE = EE[1].edgeObj) ? void 0 : XE.v) === mE.edgeObj.v && (null == (uE = EE[1].edgeObj) ? void 0 : uE.w) === mE.edgeObj.w && EE[1].rank === CE
-         })),
-         cE = Object.entries(EE).find((EE => {
-           var mE, uE;
-           return (null == (mE = EE[1].edgeObj) ? void 0 : mE.v) === XE.edgeObj.v && (null == (uE = EE[1].edgeObj) ? void 0 : uE.w) === XE.edgeObj.w && EE[1].rank === CE
-         }));
-       if (!IE || !cE) return 0;
-       let LE = null != (UE = IE[1].order) ? UE : NaN,
-         ME = null != (DE = cE[1].order) ? DE : NaN;
- ... (1 more removed lines; see GitHub link above)
+       return {
+         headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
+         ok: 0 === mk.length,
+         errors: mk.slice(0, Jk),
+         moreErrors: Math.max(0, mk.length - Jk),
+         offInStrict: Gk.offInStrict,
+         warnings: Gk.warnings
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L844` → after: `L699-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L699-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L699-L713) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L844)

```diff
-     var pm = "3.1.1";
+   },
+   8058: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => Hk,
+       f: () => xk,
+       h: () => Qk,
+       i: () => Xk,
+       m: () => jk,
+       o: () => hk,
+       s: () => ck,
+       v: () => dk,
+       x: () => Zk,
+       z: () => Mk
+     });
+     const Qk = 5;
```

#### 37. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L847` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L716) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L847)

```diff
-       EE._prev._next = EE._next, EE._next._prev = EE._prev, delete EE._next, delete EE._prev
+       return kk === Qk
```

#### 38. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L850-L929` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L719-L720) · [Before (L850-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L850-L929)

```diff
-     function Um(EE, mE) {
-       if ("_next" !== EE && "_prev" !== EE) return mE
-     }
-     var Dm = class {
-         constructor() {
-           OE(this, "_sentinel");
-           let EE = {};
-           EE._next = EE._prev = EE, this._sentinel = EE
-         }
-         dequeue() {
-           let EE = this._sentinel,
-             mE = EE._prev;
-           if (mE !== EE) return lm(mE), mE
-         }
-         enqueue(EE) {
-           let mE = this._sentinel;
- ... (64 more removed lines; see GitHub link above)
+     function ck(kk) {
+       return [...kk.features]
```

#### 39. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L932-L947` → after: `L726-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L726-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L726-L751) · [Before (L932-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L932-L947)

```diff
-     function Im(EE, mE, XE, uE, OE) {
-       let pE = [],
-         lE = OE ? pE : void 0;
-       return (EE.inEdges(uE.v) || []).forEach((uE => {
-         let lE = EE.edge(uE),
-           UE = EE.node(uE.v);
-         OE && pE.push({
-           v: uE.v,
-           w: uE.w
-         }), UE.out -= lE, cm(mE, XE, UE)
-       })), (EE.outEdges(uE.v) || []).forEach((uE => {
-         let OE = EE.edge(uE),
-           pE = uE.w,
-           lE = EE.node(pE);
-         lE.in -= OE, cm(mE, XE, lE)
-       })), EE.removeNode(uE.v), lE
+     function dk(kk) {
+       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
+       const mk = [];
+       for (const [Gk, Qk] of Object.entries(kk)) {
+         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         mk.push({
+           path: Gk,
+           source: Qk
+         })
+       }
+       return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
+         function(kk) {
+           if (0 === kk.length) return "The pack has no .wgsl files.";
+           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           const mk = new Set;
+           for (const {
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L950-L952` → after: `L754-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L754-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L754-L757) · [Before (L950-L952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L950-L952)

```diff
-     function cm(EE, mE, XE) {
-       var uE, OE, pE;
-       XE.out ? XE.in ? null == (pE = EE[XE.out - XE.in + mE]) || pE.enqueue(XE) : null == (OE = EE[EE.length - 1]) || OE.enqueue(XE) : null == (uE = EE[0]) || uE.enqueue(XE)
+     function Zk(kk) {
+       const mk = {};
+       for (const Gk of kk) mk[Gk.path] = Gk.source;
+       return mk
```

#### 41. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L956-L992` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L761) · [Before (L956-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L956-L992)

```diff
-       var XE;
-       ("greedy" === EE.graph().acyclicer ? Cm(EE, (XE = EE, EE => XE.edge(EE).weight)) : function(EE, mE) {
-         let XE = [],
-           uE = {},
-           OE = {};
- 
-         function pE(mE) {
-           Object.hasOwn(OE, mE) || (OE[mE] = !0, uE[mE] = !0, EE.outEdges(mE).forEach((EE => {
-             Object.hasOwn(uE, EE.w) ? XE.push(EE) : pE(EE.w)
-           })), delete uE[mE])
-         }
- 
-         function lE(pE) {
-           var UE;
-           Object.hasOwn(OE, pE) || (OE[pE] = !0, uE[pE] = !0, null == (UE = EE.outEdges(pE)) || UE.forEach((OE => {
-             var UE, DE;
- ... (21 more removed lines; see GitHub link above)
+       return kk < mk ? -1 : kk > mk ? 1 : 0
```

#### 42. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L996-L1017` → after: `L765-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L765-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L765-L771) · [Before (L996-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L996-L1017)

```diff
-       EE.graph().dummyChains = [], EE.edges().forEach((mE => function(EE, mE) {
-         let XE, uE, OE, pE = mE.v,
-           lE = EE.node(pE).rank,
-           UE = mE.w,
-           DE = EE.node(UE).rank,
-           qE = mE.name,
-           CE = EE.edge(mE),
-           IE = CE.labelRank;
-         if (DE === lE + 1) return;
-         for (EE.removeEdge(mE), OE = 0, ++lE; lE < DE; ++OE, ++lE) CE.points = [], uE = {
-           width: 0,
-           height: 0,
-           edgeLabel: CE,
-           edgeObj: mE,
-           rank: lE
-         }, XE = wE(EE, "edge", uE, "_d"), lE === IE && (uE.width = CE.width, uE.height = CE.height, uE.dummy = "edge-label", uE.labelpos = CE.labelpos), EE.setEdge(pE, XE, {
- ... (6 more removed lines; see GitHub link above)
+       const mk = new TextEncoder;
+       let Gk = 0;
+       for (const {
+           source: Qk
+         }
+         of kk) Gk += mk.encode(Qk).byteLength;
+       return Gk
```

#### 43. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1021-L1030` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L775-L778) · [Before (L1021-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L1021-L1030)

```diff
-       let mE = {};
-       EE.sources().forEach((function XE(uE) {
-         let OE = EE.node(uE);
-         if (Object.hasOwn(mE, uE)) return OE.rank;
-         mE[uE] = !0;
-         let pE = EE.outEdges(uE),
-           lE = pE ? pE.map((mE => null == mE ? Number.POSITIVE_INFINITY : XE(mE.w) - EE.edge(mE).minlen)) : [],
-           UE = kE(Math.min, lE);
-         return UE === Number.POSITIVE_INFINITY && (UE = 0), OE.rank = UE
-       }))
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 44. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1034-L1563` → after: `L783-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L783-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L783-L790) · [Before (L1034-L1563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L1034-L1563)

```diff
-       return EE.node(mE.w).rank - EE.node(mE.v).rank - EE.edge(mE).minlen
-     }
-     var Pm = function(EE) {
-       let mE = new FE({
-           directed: !1
-         }),
-         XE = EE.nodes();
-       if (0 === XE.length) throw new Error("Graph must have at least one node");
-       let uE, OE, pE = XE[0],
-         lE = EE.nodeCount();
-       for (mE.setNode(pE, {}); om(mE, EE) < lE && (uE = Jm(mE, EE), uE);) OE = mE.hasNode(uE.v) ? Am(EE, uE) : -Am(EE, uE), Tm(mE, EE, OE);
-       return mE
-     };
- 
-     function om(EE, mE) {
-       return EE.nodes().forEach((function XE(uE) {
- ... (514 more removed lines; see GitHub link above)
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const Qk = new Map;
+       mk.forEach(((kk, mk) => {
+         let {
+           numAnimStates: Gk,
+           animStartIdx: hk
+         } = kk;
+         for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
```

#### 45. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1565-L1658` → after: `L792-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L792-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L792-L796) · [Before (L1565-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L1565-L1658)

```diff
-       let hE = am(HE, XE);
-       ! function(EE, mE) {
-         EE.forEach((EE => {
-           EE.vs = EE.vs.flatMap((EE => mE[EE] ? mE[EE].vs : EE))
-         }))
-       }(hE, bE);
-       let jE = {},
-         zE = !1;
-       for (let SE = 0; SE < hE.length; SE++)
-         for (let mE = SE + 1; mE < hE.length; mE++)
-           if (hE[SE] && hE[mE] && null != (pE = hE[SE]) && pE.barycenter && null != (lE = hE[mE]) && lE.barycenter && (null == (UE = hE[SE]) ? void 0 : UE.barycenter) === hE[mE].barycenter) {
-             let XE = null != (qE = null == (DE = hE[SE]) ? void 0 : DE.vs[0]) ? qE : "",
-               uE = null != (IE = null == (CE = hE[mE]) ? void 0 : CE.vs[0]) ? IE : "",
-               OE = EE.node(XE),
-               pE = EE.node(uE);
-             if ("edge" === OE.dummy && "edge" === pE.dummy && (null == (cE = OE.edgeObj) ? void 0 : cE.v) === (null == (LE = pE.edgeObj) ? void 0 : LE.v) && (null == (ME = OE.edgeObj) ? void 0 : ME.w) === (null == (eE = pE.edgeObj) ? void 0 : eE.w)) {
- ... (78 more removed lines; see GitHub link above)
+       const hk = Object.entries(kk),
+         ck = new Map;
+       for (const [Xk, Uk] of hk) {
+         const kk = ek.exec(Xk);
+         "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
```

#### 46. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1660-L1664` → after: `L798-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L798-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L798-L808) · [Before (L1660-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L1660-L1664)

```diff
-       lX(EE, UE)
-     }
- 
-     function OX(EE, mE, XE) {
-       let uE = new Map,
+       const xk = kk => {
+           const mk = ek.exec(kk);
+           return mk && ck.has(mk[1]) ? {
+             root: mk[1],
+             rotation: Number(mk[2]) - 1
+           } : null
+         },
+         Hk = new Set(hk.map((kk => {
+           let [mk] = kk;
+           return xk(mk)?.root ?? mk
+         }))),
```

#### 47. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L1666-L2077` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L810-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L810-L812) · [Before (L1666-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L1666-L2077)

```diff
-           uE.has(EE) || uE.set(EE, []), uE.get(EE).push(mE)
-         };
-       for (let pE of EE.nodes()) {
-         let mE = EE.node(pE);
-         if ("number" == typeof mE.rank && OE(mE.rank, pE), "number" == typeof mE.minRank && "number" == typeof mE.maxRank)
-           for (let EE = mE.minRank; EE <= mE.maxRank; EE++) EE !== mE.rank && OE(EE, pE)
-       }
-       return mE.map((function(mE) {
-         return XX(EE, mE, XE, uE.get(mE) || [])
-       }))
-     }
- 
-     function pX(EE, mE, XE, uE) {
-       let OE = !0,
-         pE = new FE;
-       EE.forEach((function(EE) {
- ... (396 more removed lines; see GitHub link above)
+           const Qk = kk.replace(/_?0$/, "");
+           return (mk[Gk]?.numAnimStates ?? 0) > 1 && !Hk.has(Qk) ? Qk : kk
+         },
```

#### 48. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2079-L2083` → after: `L814-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L814-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L814-L825) · [Before (L2079-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L2079-L2083)

```diff
-       OE.forEach((mE => {
-         let XE = EE.node(mE);
-         XE && XE.rankdir && pE[mE] && UE.set(mE, (EE.children(mE) || []).filter((EE => EE !== mE)))
-       }));
-       let DE = new Set([...UE.values()].flat()),
+       for (const [ek, Xk] of hk) dk.set(Xk, Jk(xk(ek)?.root ?? ek, Xk));
+       const Zk = hk.reduce(((kk, mk) => {
+           let [, Gk] = mk;
+           return Math.max(kk, Gk + 1)
+         }), 0),
+         jk = Array.from({
+           length: Zk
+         }, ((kk, mk) => ({
+           id: mk + 1,
+           rotation: 0
+         }))),
+         Mk = new Map,
```

#### 49. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2085-L2177` → after: `L827-L851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L827-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L827-L851) · [Before (L2085-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L2085-L2177)

```diff
-       UE.forEach(((mE, XE) => {
-         DE.has(XE) || qE.set(XE, (mE => {
-           let XE = [],
-             uE = (EE.children(mE) || []).filter((EE => EE !== mE));
-           for (; uE.length > 0;) {
-             let mE = uE.shift();
-             XE.push(mE), (EE.children(mE) || []).filter((EE => EE !== mE)).forEach((EE => uE.push(EE)))
-           }
-           return XE
-         })(XE))
-       }));
-       let CE = new Set([...qE.values()].flat()),
-         IE = EE => {
-           for (let [mE, XE] of qE)
-             if (XE.includes(EE)) return mE;
-           return EE
- ... (77 more removed lines; see GitHub link above)
+       for (const [ek, Xk] of hk) {
+         const kk = xk(ek),
+           mk = Qk.get(Xk);
+         if (void 0 !== mk) {
+           const Gk = dk.get(mk);
+           nk.set(ek, {
+             name: ek,
+             texture: Gk,
+             kind: "frame"
+           }), kk && !nk.has(kk.root) && nk.set(kk.root, {
+             name: kk.root,
+             texture: Gk,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2179-L2488` → after: `L853-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L853-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L853-L874) · [Before (L2179-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L2179-L2488)

```diff
-             node: uE,
-             parent: OE
-           } = mE;
-           EE.setNode(XE, uE), void 0 !== OE && EE.setParent(XE, OE)
-         })), lE.forEach((mE => {
-           let {
-             edge: XE,
-             label: uE
-           } = mE;
-           EE.setEdge(XE, uE)
-         })), uE.nodes().forEach((mE => {
-           if (mE === XE) return;
-           let OE = uE.node(mE),
-             pE = EE.node(mE);
-           pE && OE && "number" == typeof OE.x && "number" == typeof OE.y && (pE.x = CE + (OE.x - cE), pE.y = IE + (OE.y - LE))
-         })), delete qE._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: kk.rotation
+           }, Mk.set(Gk, mk), nk.set(ek, {
+             name: ek,
+             texture: Gk,
+             kind: "rotation"
+           })
+         } else Mk.set(Gk, Xk + 1)
+       }
+       for (const ek of Mk.keys()) nk.delete(ek);
+       for (const [ek, Xk] of Gk) {
+         const kk = Mk.get(Xk);
+         void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
+       }
+       return {
+         named: [...Mk].sort(((kk, mk) => {
+           let [Gk] = kk, [Qk] = mk;
+ ... (6 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2490-L2493` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L876-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/158.js#L876-L878) · [Before (L2490-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/158.js#L2490-L2493)

```diff
-         }))
-       }(EE))), {
-         graph: EE,
-         rawNodes: qE
+         })),
+         aliases: [...nk.values()],
+         layers: jk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L2)

```diff
- export const ids = [159];
+ export const ids = [159, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L29` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4-L10) · [Before (L4-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L4-L29)

```diff
-     9568: (EE, mE, XE) => {
-       XE.d(mE, {
-         e: () => KE,
-         h: () => qE,
-         i: () => cE,
-         k: () => zE,
-         m: () => FE,
-         n: () => PE,
-         o: () => IE,
-         q: () => DE,
-         r: () => eE,
-         v: () => sE
-       });
-       var uE = XE(9525),
-         OE = XE(9575);
-       const pE = {
- ... (10 more removed lines; see GitHub link above)
+   39232: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       d: () => xk
+     });
+     var Qk = Gk(68);
+     const hk = 2e3,
+       ck = 10;
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L31-L44` → after: `L12-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L12-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L12-L45) · [Before (L31-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L31-L44)

```diff
-       function DE(EE, mE) {
-         const XE = [];
-         let uE = 0,
-           OE = null,
-           pE = mE;
-         for (let lE = mE; lE < EE.length; lE++) {
-           const mE = EE[lE];
-           if (null !== OE) "\\" === mE ? lE++ : mE === OE && (OE = null);
-           else if ('"' === mE || "'" === mE || "`" === mE) OE = mE;
-           else if ("([{".includes(mE)) uE++;
-           else if (")]}".includes(mE)) {
-             if (0 === uE) return XE.push(EE.slice(pE, lE).trim()), XE;
-             uE--
-           } else "," === mE && 0 === uE && (XE.push(EE.slice(pE, lE).trim()), pE = lE + 1)
+     function xk(kk) {
+       let {
+         waiting: mk,
+         store: Gk,
+         data: xk,
+         arrived: Hk,
+         onArrived: Jk,
+         onGaveUp: dk
+       } = kk;
+       const Zk = (0, Qk.useRef)({
+         arrived: Hk,
+         onArrived: Jk,
+         onGaveUp: dk
+       });
+       Zk.current = {
+         arrived: Hk,
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L46-L47` → after: `L47-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L47-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L47-L80) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L46-L47)

```diff
-         return null
-       }
+       }), [mk, Gk])
+     }
+   },
+   38904: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       EverythingMenu: () => ZU
+     });
+     var Qk = Gk(68),
+       hk = Gk(87),
+       ck = Gk(1355),
+       xk = Gk(1138),
+       Hk = Gk(4249),
+       Jk = Gk(110),
+       dk = Gk(1424),
+       Zk = Gk(2579),
+       jk = Gk(6887),
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L49-L54` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L82-L84) · [Before (L49-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L49-L54)

```diff
-       function qE(EE, mE) {
-         var XE, uE, OE, pE;
-         const lE = null !== (XE = null !== (uE = null === (OE = /^\[\s*(.*?)\s*\]$/.exec(null !== EE && void 0 !== EE ? EE : "")) || void 0 === OE ? void 0 : OE[1]) && void 0 !== uE ? uE : EE) && void 0 !== XE ? XE : "",
-           UE = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(lE);
-         return null !== UE ? UE[2] : null !== (pE = mE.get(lE)) && void 0 !== pE ? pE : null
-       }
+     function Tk(kk) {
+       return Ik.has(kk) ? Zk.gameBridge.lookup("pR", null) : null
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L56-L59` → after: `L86-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L86-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L86-L90) · [Before (L56-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L56-L59)

```diff
-       function CE(EE) {
-         const mE = /\bapi\.\w+\s*\(/.exec(EE);
-         return null === mE ? null : DE(EE, mE.index + mE[0].length)
-       }
+     function vk(kk) {
+       if (!(0, lk.F)(nk.b.get("clientEscMenuOptions")[kk])) return nk.b.get("clientEscMenuOptions")[kk];
+       const mk = Tk(kk);
+       return null !== mk ? mk[Ik.get(kk)] : Lk.j.getItem(kk)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L61-L74` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L92-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L92-L94) · [Before (L61-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L61-L74)

```diff
-       function IE(EE, mE, XE, uE) {
-         var OE, pE;
-         const lE = null === (OE = CE(mE)) || void 0 === OE ? void 0 : OE[0];
-         if (void 0 === EE || void 0 === lE) return !1;
-         if (EE.replace(/\s+/g, "") === lE.replace(/\s+/g, "")) return !0;
-         const UE = null === (pE = uE.callbacks.find((EE => {
-             let {
-               name: mE
-             } = EE;
-             return mE === XE
-           }))) || void 0 === pE ? void 0 : pE.params,
-           DE = (null !== UE && void 0 !== UE ? UE : []).filter((EE => null !== EE && /player|id$|^p$/i.test(EE)));
-         return void 0 !== UE && 1 === DE.length
-       }
+     function Sk(kk, mk, Gk) {
+       return null !== Gk && kk >= mk && Gk > kk
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L76-L125` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L96-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L96-L109) · [Before (L76-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L76-L125)

```diff
-       function cE(EE, mE, XE) {
-         let CE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (null === EE || null === mE || null === XE || void 0 === XE || EE.length > uE.t || /\breplace\b/i.test(mE)) return null;
-         const cE = new Set(XE.callbacks.map((EE => {
-             let {
-               name: mE
-             } = EE;
-             return mE
-           }))),
-           LE = [...mE.matchAll(OE.e)].map((EE => {
-             let [mE] = EE;
-             return mE
-           })).filter((EE => cE.has(EE)));
-         if (1 !== new Set(LE).size) return null;
-         const ME = LE[0],
-           eE = wE(XE.constants);
- ... (34 more removed lines; see GitHub link above)
+     function uk(kk) {
+       let mk, Gk = null;
+       const Qk = {
+         own(Qk) {
+           const hk = function(kk, mk) {
+             if ((0, lk.F)(Lk.j.getItem(kk))) return null;
+             const Gk = "vertical" === Ik.get(kk) ? 1 : 0;
+             return (0, Ck.d)((0, jk.e)()[Gk], mk[Gk], (0, qk.d)(mk)[Gk])
+           }(kk, Qk);
+           return void 0 !== mk && hk === mk || (Gk = hk), Gk
+         },
+         toSave(kk, Gk, hk) {
+           const ck = Qk.own(hk);
+           return mk = Sk(kk, Gk, ck) ? ck : kk, mk
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L127-L130` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L111-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L111-L113) · [Before (L127-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L127-L130)

```diff
-         return null
-       }
-       const LE = /^\s*api\.\w+\s*\(/,
-         ME = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+       };
+       return Qk
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L132-L151` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L115-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L115-L118) · [Before (L132-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L132-L151)

```diff
-       function eE(EE, mE, XE) {
-         if (null === EE || EE.length > uE.t) return null;
-         const OE = EE.split("\n"),
-           pE = [],
-           lE = [];
-         let UE = "";
-         for (const uE of OE) {
-           const EE = AE(uE) && !oE(UE) ? cE(uE, mE, XE) : null;
-           null !== EE && JE(uE, EE, XE) ? pE.push({
-             line: uE.trim(),
-             done: EE
-           }) : lE.push(uE), "" === uE.trim() || /^\s*\/\//.test(uE) || (UE = uE)
-         }
-         const DE = lE.join("\n").trim(),
-           qE = DE.replace(/\/\/.*$/gm, "").replace(/(^|[\n;{}])\s*(?:(?:async\s+)?function\s*[\w$]*\s*\([^()]*\)|[\w$.]+\s*=\s*(?:async\s+)?(?:function\s*[\w$]*\s*\([^()]*\)|\([^()]*\)\s*=>|[\w$]+\s*=>))/g, "$1").replace(/\b(?:if|while|for)\s*\((?:[^()]|\([^()]*\))*\)/g, "").repl … [truncated]
-           CE = /[\w$\]]\s*\(|[^=!<>]=(?!=)|\+\+|--/.test(qE);
- ... (4 more removed lines; see GitHub link above)
+     function Dk(kk, mk, Gk) {
+       return Qk => {
+         const hk = mk.own(Gk);
+         return Sk(Qk, kk, hk) ? `\u2066${`${hk}\xa0\u2192\xa0${Qk}`}\u2069` : String(Qk)
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L154-L159` → after: `L122-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L122-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L122-L137) · [Before (L154-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L154-L159)

```diff
-       function AE(EE) {
-         const mE = LE.exec(EE);
-         if (null === mE) return !1;
-         const XE = PE(EE, mE[0].length);
-         return null !== XE && /^\s*;?\s*(?:\/\/.*)?$/.test(EE.slice(XE + 1))
-       }
+     function ak(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
+       if ("useTouchControls" === kk) return void(0, ik.e)(mk);
+       kk in nk.b.get("clientEscMenuOptions") && nk.b.setClientEscMenuOptions({
+         [kk]: mk
+       });
+       const Qk = Tk(kk);
+       null !== Qk && Zk.gameBridge.send("setChunkAddDistance", {
+         ...Qk,
+         [Ik.get(kk)]: mk
+       }), Lk.j.setItem(kk, Gk)
+     }
+     var wk = Gk(902),
+       Ek = Gk(1935);
+     const Yk = /party\s*voice/i;
+     let Ok = !1;
```

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L161-L175` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L139-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L139-L142) · [Before (L161-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L161-L175)

```diff
-       function PE(EE, mE) {
-         let XE = 0,
-           uE = null;
-         for (let OE = mE; OE < EE.length; OE++) {
-           const mE = EE[OE];
-           if (null !== uE) "\\" === mE ? OE++ : mE === uE && (uE = null);
-           else if ('"' === mE || "'" === mE || "`" === mE) uE = mE;
-           else if ("([{".includes(mE)) XE++;
-           else if (")]}".includes(mE)) {
-             if (0 === XE) return OE;
-             XE--
-           }
-         }
-         return null
-       }
+     function Kk(kk) {
+       return Object.keys(kk).some((kk => kk.startsWith("__reactFiber$")))
+     }
+     const bk = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";
```

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L177-L180` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L144-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L144-L147) · [Before (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L177-L180)

```diff
-       function oE(EE) {
-         const mE = EE.replace(/\/\/.*$/, "").trim();
-         return ME.test(mE) && !/[{;]$/.test(mE)
-       }
+     function tk(kk) {
+       var mk;
+       return (null !== (mk = kk.textContent) && void 0 !== mk ? mk : "").replace(/\s+/g, " ").trim()
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L182-L188` → after: `L149-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L149-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L149-L159) · [Before (L182-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L182-L188)

```diff
-       function JE(EE, mE, XE) {
-         var uE, OE;
-         if (!lE.has(null !== (uE = gE(EE)) && void 0 !== uE ? uE : "") || null === mE.line) return !0;
-         const pE = CE(EE),
-           UE = wE(null !== (OE = null === XE || void 0 === XE ? void 0 : XE.constants) && void 0 !== OE ? OE : []);
-         return null !== pE && TE(pE, mE.line, UE)
-       }
+     function Bk(kk) {
+       for (const mk of function(kk) {
+           const mk = new Set;
+           for (const Gk of kk.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) mk.add(Gk);
+           for (const Gk of [kk, ...kk.querySelectorAll(bk)])
+             for (const kk of Gk.children) mk.add(kk);
+           return [...mk]
+         }(kk))
+         if (!Kk(mk) || !mk.matches(bk) && Yk.test(tk(mk))) return mk;
+       return null
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L190-L200` → after: `L161-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L161-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L161-L176) · [Before (L190-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L190-L200)

```diff
-       function TE(EE, mE, XE) {
-         var uE, OE;
-         let pE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const lE = CE(mE);
-         if (null === lE) return !1;
-         const UE = null !== (uE = yE[null !== (OE = gE(mE)) && void 0 !== OE ? OE : ""]) && void 0 !== uE ? uE : [],
-           DE = EE => {
-             var mE;
-             return null !== (mE = qE(EE, XE)) && void 0 !== mE ? mE : EE.replace(/\s+/g, "").replace(/'/g, '"')
-           };
-         for (let CE = 1; CE < Math.max(EE.length, lE.length); CE++) {
+     function Nk(kk) {
+       return kk.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
+     }
+     const Wk = new Set(["STYLE", "SCRIPT", "TITLE"]);
+ 
+     function Vk(kk) {
+       const mk = document.createTreeWalker(kk, NodeFilter.SHOW_TEXT, {
+         acceptNode: kk => {
+           var mk, Gk;
+           return Wk.has(null !== (mk = null === (Gk = kk.parentElement) || void 0 === Gk ? void 0 : Gk.tagName.toUpperCase()) && void 0 !== mk ? mk : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
+         }
+       });
+       for (let ck = mk.nextNode(); null !== ck; ck = mk.nextNode()) {
+         var Gk;
+         const kk = (null !== (Gk = ck.textContent) && void 0 !== Gk ? Gk : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         if ("" !== kk) {
```

#### 16. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L202-L205` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L178) · [Before (L202-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L202-L205)

```diff
-           const mE = null !== (IE = EE[CE]) && void 0 !== IE ? IE : UE[CE],
-             uE = null !== (cE = lE[CE]) && void 0 !== cE ? cE : UE[CE];
-           if (void 0 === mE || void 0 === uE) return !1;
-           if ((!pE || null === qE(mE, XE)) && DE(mE) !== DE(uE)) return !1
+           return (null !== (Qk = null === (hk = kk.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === hk ? void 0 : hk[0]) && void 0 !== Qk ? Qk : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
```

#### 17. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L209-L218` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L181-L182) · [Before (L209-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L209-L218)

```diff
-       const yE = {
-           giveItem: [void 0, void 0, "1"]
-         },
-         bE = {
-           giveItem: 1,
-           applyEffect: 1
-         },
-         HE = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         hE = /`([^`\n]+)`/g,
-         jE = 1e3;
+       return ""
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L220-L252` → after: `L184-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L184-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L184-L215) · [Before (L220-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L220-L252)

```diff
-       function zE(EE, mE) {
-         if (null === mE || void 0 === mE || EE.length > jE || !EE.includes("api.")) return null;
-         const XE = new Set([...EE.matchAll(OE.e)].map((EE => {
-           let [mE] = EE;
-           return mE
-         })));
-         if (XE.size > 1 || 0 === XE.size && !HE.test(EE)) return null;
-         const uE = 1 === XE.size ? [...XE][0] : "onPlayerJoin",
-           pE = wE(mE.constants);
-         for (const [, CE] of EE.matchAll(hE))
-           for (const EE of CE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var lE;
-             const XE = EE[1],
-               IE = Object.hasOwn(bE, XE) ? bE[XE] : void 0,
-               cE = void 0 === IE ? null : DE(CE, EE.index + EE[0].length),
-               LE = null === cE || void 0 === IE ? null : qE(cE[IE], pE);
- ... (17 more removed lines; see GitHub link above)
+     function zk(kk, mk) {
+       const Gk = Nk(mk).slice(0, 40) || "blank";
+       return `${(Nk(kk.toLowerCase())||"none").slice(0,Math.max(23,wk.cb-1-Gk.length))}:${Gk}`.slice(0, wk.cb)
+     }
+     const Ak = ["bug", "feedback"],
+       yk = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
+       Fk = ["idea", "balance", "like", "dislike", "other"],
+       fk = {
+         bug: yk,
+         feedback: Fk
+       },
+       rk = ["minor", "moderate", "urgent"];
+     const sk = ["image/png", "image/jpeg", "image/webp"],
+       km = [...sk, "video/mp4", "video/webm"];
+     const mm = {
+         stringLength: 200,
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L254-L279` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L217-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L217-L220) · [Before (L254-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L254-L279)

```diff
-       function sE(EE) {
-         var mE, XE;
-         if (null === EE || void 0 === EE) return null;
-         const uE = (null !== (mE = EE.calls) && void 0 !== mE ? mE : []).flatMap((EE => {
-             let {
-               name: mE,
-               strings: XE,
-               where: uE
-             } = EE;
-             return "onPlayerJoin" !== (0, OE.f)(uE) || void 0 === XE[0] ? [] : "giveItem" === mE ? [XE[0]] : "applyEffect" === mE ? [`the ${XE[0]} effect`] : []
-           })),
-           pE = (null !== (XE = EE.messages) && void 0 !== XE ? XE : []).filter((EE => {
-             let {
-               where: mE
-             } = EE;
-             return "onPlayerJoin" === (0, OE.f)(mE)
- ... (10 more removed lines; see GitHub link above)
+     function Zm(kk) {
+       var mk;
+       return (new TextEncoder).encode(null !== (mk = JSON.stringify(kk)) && void 0 !== mk ? mk : "").length
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L281-L283` → after: `L222-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L222-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L222-L237) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L281-L283)

```diff
-       function RE(EE) {
-         var mE;
-         return EE.length <= 1 ? null !== (mE = EE[0]) && void 0 !== mE ? mE : "" : `${EE.slice(0,-1).join(", ")} and ${EE[EE.length-1]}`
+     function jm(kk) {
+       let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           var kk, mk;
+           const Gk = null !== (kk = null === (mk = Hm.userContextManager.peekCurrentUserContext()) || void 0 === mk ? void 0 : mk.getMetricsCookies()) && void 0 !== kk ? kk : null;
+           return Jm - (null === Gk ? 4096 : Zm(Gk) + 512)
+         }(),
+         Gk = kk;
+       for (const Qk of dm) {
+         if (Zm(Gk) <= mk) break;
+         const kk = {
+           ...Gk.context
+         };
+         delete kk[Qk], Gk = {
+           ...Gk,
+           context: kk
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L285` → after: `L239-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L239-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L239-L253) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L285)

```diff
-       const BE = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+       return Gk
+     }
+     var Mm = Gk(749),
+       nm = Gk(434),
+       em = Gk(1943),
+       Xm = Gk(2231),
+       Um = Gk(7279),
+       gm = Gk(2418),
+       lm = Gk(1724),
+       pm = Gk(1183),
+       qm = Gk(1480),
+       Cm = Gk(2288),
+       om = Gk(1164),
+       Rm = Gk(1731),
+       Pm = Gk(1892);
```

#### 22. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L287-L289` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L255-L258) · [Before (L287-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L287-L289)

```diff
-       function fE(EE) {
-         return new Set(EE.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((EE => "" === EE || BE.has(EE) ? [] : /^(?:minutes?|mins?)$/.test(EE) ? ["min"] : /^(?:seconds?|secs?)$/.test(EE) ? ["sec"] : [EE.length > 3 && EE … [truncated]
-       }
+     function Lm(kk, mk) {
+       const Gk = 10 ** mk;
+       return Math.round(kk * Gk) / Gk
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L291-L296` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L260-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L260-L262) · [Before (L291-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L291-L296)

```diff
-       function KE(EE, mE) {
-         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         const uE = fE(EE),
-           OE = fE(mE);
-         return uE.size >= 2 && uE.size >= XE * OE.size && [...uE].every((EE => OE.has(EE)))
-       }
+     function im(kk, mk) {
+       return `${Lm(kk,1)}x${Lm(mk,1)}`
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L298-L304` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L264-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L264-L266) · [Before (L298-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L298-L304)

```diff
-       function gE(EE) {
-         var mE, XE;
-         return void 0 === EE ? null : null !== (mE = null === (XE = /\bapi\.(\w+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : null
-       }
-       const WE = .7,
-         xE = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         NE = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+     function Im(kk, mk, Gk, Qk) {
+       return `${im(kk,mk)}+${Lm(Gk,1)}+${Lm(Qk,1)}`
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L306-L361` → after: `L268-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L268-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L268-L298) · [Before (L306-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L306-L361)

```diff
-       function FE(EE, mE, XE, lE, CE) {
-         var IE, LE;
-         if (null === EE || null === mE || null === CE || void 0 === CE || EE.length > uE.t) return null;
-         const ME = (null !== (IE = CE.messages) && void 0 !== IE ? IE : []).filter((EE => !EE.text.includes("\u2026"))),
-           eE = wE(CE.constants),
-           AE = [];
-         for (const uE of EE.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-           const mE = uE[1],
-             XE = Object.hasOwn(pE, mE) ? pE[mE] : void 0,
-             OE = void 0 === XE ? null : DE(EE, uE.index + uE[0].length),
-             lE = null === OE || void 0 === XE ? null : qE(OE[XE], eE);
-           null !== lE && AE.push({
-             name: mE,
-             text: lE
-           })
-         }
- ... (40 more removed lines; see GitHub link above)
+     function Tm() {
+       var kk, mk;
+       const Gk = [`inner ${im(window.innerWidth,window.innerHeight)}`, `screen ${im(window.screen.width,window.screen.height)}`],
+         Qk = window.visualViewport;
+       Qk && Gk.push(`visual ${Im(Qk.width,Qk.height,Qk.offsetLeft,Qk.offsetTop)}@${Lm(Qk.scale,2)}`), Gk.push(`dpr ${Lm(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Pm.q)() ? "yes" : "no"));
+       const hk = null === (kk = window.screen.orientation) || void 0 === kk ? void 0 : kk.type;
+       hk && Gk.push(`orientation ${hk}`);
+       const ck = null !== (mk = document.getElementById("wasm-game-canvas")) && void 0 !== mk ? mk : document.getElementById("noa-canvas");
+       if (ck) {
+         const kk = ck.getBoundingClientRect(),
+           mk = "hidden" === getComputedStyle(ck).visibility ? " hidden" : "";
+         Gk.push(`canvas ${Im(kk.width,kk.height,kk.left,kk.top)}${mk}`)
+       } else Gk.push("canvas none");
+       return Gk.join(" ")
+     }
+     let Sm = null;
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L363-L372` → after: `L300-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L300-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L300-L307) · [Before (L363-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L363-L372)

```diff
-         if ("onPlayerJoin" === bE && void 0 !== jE && zE && AE.some((EE => {
-             let {
-               name: mE
-             } = EE;
-             return "sendMessage" === mE
-           }))) return {
-           kind: "secondMessage",
-           where: jE.where,
-           line: null !== (QE = jE.line) && void 0 !== QE ? QE : null,
-           text: jE.text
+         return null !== (kk = Sm) && void 0 !== kk ? kk : Tm()
+       }().slice(0, mk.stringLength);
+       const Hk = (0, Um.i)();
+       null !== Hk && (hk.replayRecordingId = Hk);
+       const Jk = Xm.appBridge.appHello;
+       if (Jk) {
+         hk.app = {
+           platform: Jk.platform
```

#### 27. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L374-L379` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L309-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L309-L310) · [Before (L374-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L374-L379)

```diff
-         const SE = (null !== (LE = CE.calls) && void 0 !== LE ? LE : []).filter((EE => "giveItem" === EE.name && (0, OE.f)(EE.where) === bE && void 0 !== EE.strings[0]));
-         return NE.test(null !== XE && void 0 !== XE ? XE : "") && EE.split("\n").some((EE => /\bapi\.giveItem\s*\(/.test(EE) && null !== cE(EE, mE, CE, !0))) && SE.length > 0 ? {
-           kind: "gives",
-           where: bE,
-           items: [...new Set(SE.map((EE => EE.strings[0])))]
-         } : null
+         const kk = [Jk.appVersion, "" === Jk.build ? "" : `(${Jk.build})`].filter(Boolean).join(" ");
+         "" !== kk && (hk.app.version = kk.slice(0, mk.stringLength))
```

#### 28. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L381-L384` → after: `L312-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L312-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L312-L328) · [Before (L381-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L381-L384)

```diff
- 
-       function wE(EE) {
-         return new Map(EE.flatMap((EE => {
-           var mE;
+       const dk = (0, Rm.l)();
+       null !== dk.renderBackend && (hk.renderBackend = dk.renderBackend.slice(0, mk.stringLength));
+       const Zk = (0, lm.c)();
+       if (null !== Zk.gameNameWithVariation) {
+         hk.game = Zk.gameNameWithVariation, null !== Zk.lobbyName && (hk.lobby = (0, nm.t)(Zk.lobbyName) ? String(Zk.lobbyName) : "private");
+         const kk = function(kk) {
+           if (null !== kk) try {
+             return new URL(kk).host || void 0
+           } catch {
+             return
+           }
+         }(Zk.websocketUrl);
+         void 0 !== kk && (hk.serverId = kk.slice(0, mk.stringLength)), null !== dk.fps && (hk.fps = Math.round(10 * dk.fps) / 10), null !== dk.pingMs && (hk.pingMs = Math.round(dk.pingMs))
+       } else void 0 !== kk && "" !== kk && (hk.game = kk.slice(0, mk.stringLength));
+       const jk = function() {
+         const kk = mm.recentErrorFieldLength;
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L386-L387` → after: `L330-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L330-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L330-L334) · [Before (L386-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L386-L387)

```diff
-             name: XE,
-             value: uE
+             atMs: Gk,
+             kind: Qk,
+             code: hk,
+             message: ck,
+             fingerprint: xk
```

#### 30. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L389-L405` → after: `L336-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L336-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L336-L364) · [Before (L389-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L389-L405)

```diff
-           const OE = null === (mE = /^(["'`])(.*)\1$/.exec(uE)) || void 0 === mE ? void 0 : mE[2];
-           return void 0 === OE ? [] : [
-             [XE, OE]
-           ]
-         })))
-       }
-     },
-     9575: (EE, mE, XE) => {
-       XE.d(mE, {
-         c: () => OE,
-         e: () => uE,
-         f: () => pE,
-         g: () => lE,
-         i: () => UE
-       });
-       const uE = /\b(?:on[A-Z]\w*|tick)\b/g,
- ... (1 more removed lines; see GitHub link above)
+           const Hk = {
+             atMs: Math.round(Gk),
+             kind: Qk.slice(0, kk),
+             code: hk.slice(0, kk),
+             message: ck
+           };
+           return null !== xk && (Hk.fingerprint = xk), Hk
+         }))
+       }();
+       jk.length > 0 && (hk.recentErrors = jk);
+       const Mk = await async function() {
+         let kk;
+         return await (0, Cm.c)((async () => {
+           const mk = await Gk.e(38).then((() => Gk(10458)));
+           await (0, Cm.c)(mk.clientHintsRead, 300), kk = mk.debugDeviceLines().slice(0, mm.deviceLines).map((kk => kk.slice(0, mm.deviceLineLength)))
+         })().catch((kk => {
+ ... (13 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L407-L409` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L366-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L366-L369) · [Before (L407-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L407-L409)

```diff
-       function pE(EE) {
-         return EE.split(" > ")[0].trim()
-       }
+     function Bm() {
+       var kk;
+       return !0 === (null !== (kk = Em) && void 0 !== kk ? kk : Ym) && !Om
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L411-L412` → after: `L371-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L371-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L371-L375) · [Before (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L411-L412)

```diff
-       function lE(EE) {
-         return EE.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((EE => EE.split(">").map((EE => EE.trim()))))
+     function Nm() {
+       for (const mk of [...tm]) try {
+         mk()
+       } catch (kk) {
+         console.warn("A player report listener threw", kk)
```

#### 33. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L415` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L379-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L379-L382) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L415)

```diff
-       function UE(EE) {
+     function Wm() {
+       return null !== Km || null !== Em || performance.now() < bm || (Km = (0, wm.n)(am.Z).catch((kk => (console.warn("The player reports flag couldn't be read", kk), null))).then((kk => {
+         Km = null;
+         const mk = Bm();
```

#### 34. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L417-L439` → after: `L384-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L384-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L384-L386) · [Before (L417-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L417-L439)

```diff
-         const XE = EE.trim(),
-           uE = null === (mE = /^\((.*)\)$/.exec(XE)) || void 0 === mE ? void 0 : mE[1];
-         if (void 0 === uE) return XE;
-         let OE = 0;
-         for (const pE of uE)
-           if (OE += "(" === pE ? 1 : ")" === pE ? -1 : 0, OE < 0) return XE;
-         return uE.trim()
-       }
-     },
-     9562: (EE, mE, XE) => {
-       XE.d(mE, {
-         d: () => jE,
-         g: () => zE
-       });
-       var uE = XE(9525),
-         OE = XE(7928);
- ... (7 more removed lines; see GitHub link above)
+         null === kk || kk.Sj ? (bm = performance.now() + 6e4, Ym = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.on) && void 0 !== Gk ? Gk : null) : Em = kk.on, Bm() !== mk && Nm()
+       }))), Bm()
+     }
```

#### 35. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L441-L442` → after: `L388-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L388-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L388-L406) · [Before (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L441-L442)

```diff
-       function cE(EE) {
-         return pE.test(EE.split(".").pop())
+     function Vm(kk) {
+       const {
+         maxAttachments: mk,
+         contentTypes: Gk
+       } = function(kk) {
+         return kk ? {
+           maxAttachments: 2,
+           contentTypes: sk
+         } : {
+           maxAttachments: 5,
+           contentTypes: km
+         }
+       }(kk);
+       return {
+         maxFiles: mk,
+         contentTypes: Gk,
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L445-L459` → after: `L410-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L410-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L410-L459) · [Before (L445-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L445-L459)

```diff
-       function LE(EE, mE, XE) {
-         let uE = 0,
-           OE = mE;
-         for (; OE >= 0 && OE < EE.length; OE += XE) {
-           const mE = EE[OE],
-             pE = 1 === XE ? ")]}" : "([{";
-           if ((1 === XE ? "([{" : ")]}").includes(mE)) uE++;
-           else if (pE.includes(mE)) {
-             if (0 === uE) break;
-             uE--
-           } else if (0 === uE) {
-             const uE = 1 === XE ? EE.slice(OE, OE + 2) : EE.slice(OE - 1, OE + 1),
-               pE = ">" === mE && "=" === EE[OE - 1];
-             if ("&&" === uE || "||" === uE || "?:,;".includes(mE) || "=" === mE && "<=" !== uE && ">=" !== uE || pE) break;
-             if ("!" === mE && -1 === XE && "=" !== EE[OE + 1]) return null
+     function zm() {
+       return Vm(function() {
+         var kk;
+         const mk = null === (kk = Hm.userContextManager.peekCurrentUserContext()) || void 0 === kk ? void 0 : kk.signedInAccountId();
+         return void 0 === mk || null === mk
+       }())
+     }
+ 
+     function Am(kk, mk) {
+       let {
+         kind: Gk,
+         category: Qk,
+         severity: hk,
+         text: ck,
+         files: xk
+       } = kk;
+ ... (34 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L465-L480` → after: `L490-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L490-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L490-L499) · [Before (L465-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L465-L480)

```diff
-       const ME = {
-           bigger: "bigger = lasts longer",
-           smaller: "smaller = ends sooner"
-         },
-         eE = {
-           bigger: "bigger = waits longer",
-           smaller: "smaller = waits less"
-         },
-         AE = {
-           bigger: "bigger = happens more often",
-           smaller: "smaller = happens less often"
-         },
-         PE = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
- 
-       function oE(EE) {
-         return EE.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+       return 429 === kk.httpCode ? {
+         ok: !1,
+         reason: "rateLimited"
+       } : 413 === kk.httpCode || 400 === kk.httpCode ? {
+         ok: !1,
+         reason: "refused",
+         refusal: "invalid"
+       } : {
+         ok: !1,
+         reason: "failed"
```

#### 38. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L483-L505` → after: `L503-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L503-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L503-L512) · [Before (L483-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L483-L505)

```diff
-       function JE(EE) {
-         const mE = oE(EE);
-         return /^(?:cost|price)$/.test(mE.at(-1)) ? {
-           bigger: "bigger = costs more",
-           smaller: "smaller = costs less"
-         } : /^(?:need|needed|required)$/.test(mE[0]) || /^(?:needed|required)$/.test(mE.at(-1)) ? {
-           bigger: "bigger = players need more",
-           smaller: "smaller = players need less"
-         } : null
-       }
-       const TE = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
-       const yE = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
-         bE = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
- 
-       function HE(EE, mE, XE) {
-         let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
- ... (7 more removed lines; see GitHub link above)
+     function fm(kk) {
+       return (0, Hm.postJsonWithMetricsCookiesAndJsonResponse)(`${xm.clientSideServerUrls.indexUrl}/index/player-report/submit`, kk, {
+         retries: 0
+       })
+     }
+     async function rm(kk) {
+       try {
+         if (!1 === Em || Om) return {
+           ok: !1,
+           reason: "disabled"
```

#### 39. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L507-L518` → after: `L514-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L514-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L514-L547) · [Before (L507-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L507-L518)

```diff
-         const UE = `a bigger ${EE} makes \`${mE}\` true ${XE?"more":"less"} often`,
-           DE = function(EE, mE, XE, uE) {
-             var OE, pE;
-             if (null === mE || ! function(EE) {
-                 const mE = oE(EE);
-                 return mE.includes("void") || mE.includes("height") || "y" === mE.at(-1) && mE.some((EE => bE.test(EE)))
-               }(EE) || !yE.test(mE)) return null;
-             const [lE, UE] = uE ? ["sooner", "later"] : ["later", "sooner"], DE = null !== XE && /^-?\d+(?:\.\d+)?$/.test(XE.trim()) ? Number(XE) : null, qE = null !== (OE = null === XE || void 0 === XE || null === (pE = XE.trim().split(".")[1]) || void 0 === pE ? void 0 : pE.len … [truncated]
-             return {
-               bigger: `higher = players are caught ${lE}`,
-               smaller: `lower = players are caught ${UE}`,
-               example: IE
+         const Gk = {
+             ...kk,
+             text: kk.text.trim(),
+             files: [...kk.files]
+           },
+           Qk = Am(Gk, zm());
+         if (null !== Qk) return {
+           ok: !1,
+           reason: "refused",
+           refusal: Qk
+         };
+         const hk = Gk.files.map((kk => ({
+             contentType: kk.type,
+             byteLength: kk.size
+           }))),
+           ck = await Dm(Gk.game).catch((kk => (console.warn("A player report's context couldn't be read", kk), {}))),
+ ... (18 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L520-L534` → after: `L549-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L549-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L549-L564) · [Before (L520-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L520-L534)

```diff
-           }(EE, OE, pE, XE !== lE);
-         var qE;
-         return null === DE ? XE && null !== OE && PE.test(OE) ? {
-           hint: UE,
-           ...AE
-         } : {
-           hint: UE,
-           ...null !== (qE = JE(EE)) && void 0 !== qE ? qE : {
-             bigger: null,
-             smaller: null
-           }
-         } : {
-           hint: `${UE}: ${DE.bigger}${DE.example}`,
-           bigger: DE.bigger,
-           smaller: DE.smaller
+           }(xk)
+         } catch (mk) {
+           return Fm(mk)
+         }
+         const Jk = !0 === Hk.attachmentsRefused,
+           dk = Jk ? [] : await ym(Array.isArray(Hk.uploads) ? Hk.uploads : [], Gk.files);
+         return {
+           ok: !0,
+           reportId: String(Hk.reportId),
+           attachmentsFailed: dk.length,
+           attachmentsRefused: Jk
+         }
+       } catch (Gk) {
+         return console.warn("A player report couldn't be sent", Gk instanceof Error ? Gk.name : ""), {
+           ok: !1,
+           reason: "failed"
```

#### 41. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L538-L563` → after: `L569-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L569-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L569-L576) · [Before (L538-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L538-L563)

```diff
-       function hE(EE, mE) {
-         const XE = (0, uE.j)(EE);
-         if (function(EE, mE) {
-             const XE = new RegExp(`^\\s*${(0,uE.j)(EE)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
-             return [...mE.matchAll(/\bsetTimeout\s*\(/g)].some((EE => {
-               const uE = function(EE, mE) {
-                 let XE = 0,
-                   uE = null,
-                   OE = -1;
-                 for (let pE = mE; pE < EE.length; pE++) {
-                   const mE = EE[pE];
-                   if (null !== uE) "\\" === mE ? pE++ : mE === uE && (uE = null);
-                   else if ('"' === mE || "'" === mE || "`" === mE) uE = mE;
-                   else if ("([{".includes(mE)) XE++;
-                   else if (")]}".includes(mE)) {
-                     if (0 === XE) return -1 === OE ? null : EE.slice(OE + 1, pE);
- ... (10 more removed lines; see GitHub link above)
+     function sm() {
+       const [kk, mk] = (0, Qk.useState)(Wm);
+       return (0, Qk.useEffect)((() => {
+         const kk = () => {
+           mk(Wm())
+         };
+         return kk(), Gk = kk, tm.add(Gk), () => {
+           tm.delete(Gk)
```

#### 42. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L565-L569` → after: `L578-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L578-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L578-L612) · [Before (L565-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L565-L569)

```diff
-         const OE = new RegExp(`\\b(?:now|Date\\.now\\(\\)|\\w*(?:[Tt]ime|[Tt]ick)\\w*)\\s*\\+\\s*\\(?(?:[^+-]*[^+\\-\\w$.])?${XE}(?![\\w$])(?!\\s*[/-])`);
-         return cE(EE) && OE.test(mE) ? {
-           hint: `a bigger ${EE} makes it last longer`,
-           ...ME
-         } : null
+         var Gk
+       }), []), kk
+     }
+     var kG = Gk(38935),
+       mG = Gk(38941),
+       GG = Gk(1913),
+       QG = Gk(1807),
+       hG = Gk(1922),
+       cG = Gk(2214),
+       xG = Gk(10414),
+       HG = Gk(38964),
+       JG = Gk(4479),
+       dG = Gk(1322);
+ 
+     function ZG(kk) {
+       let {
+ ... (19 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L572-L587` → after: `L742-L835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L742-L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L742-L835) · [Before (L572-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L572-L587)

```diff
-       function jE(EE, mE) {
-         var XE;
-         return null !== (XE = function(EE, mE, XE) {
-           const pE = `${(0,uE.j)(EE)}(?![\\w$])`,
-             CE = EE => (0, OE.e)(EE, new RegExp(pE), OE.p).length > 0;
-           for (const uE of (0, OE.e)(mE, new RegExp(pE, "g"), OE.p)) {
-             const pE = mE.slice(0, uE.index),
-               ME = mE.slice(uE.index + EE.length),
-               eE = (0, OE.e)(pE, lE, (0, OE.l)("<>=!"))[0];
-             if (void 0 !== eE && DE.test(ME)) {
-               const uE = eE[1],
-                 OE = LE(mE, pE.length - eE[0].length - 1, -1);
-               if (null !== OE && !CE(OE)) {
-                 const mE = uE.startsWith(">") && cE(EE) && IE.test(OE);
-                 return HE(EE, `${OE} ${uE} ${EE}`, uE.startsWith("<"), mE, OE, XE, TE.test(ME))
-               }
+     function qG() {
+       const {
+         t: kk
+       } = (0, dk.F)(), {
+         userContext: mk
+       } = (0, ck.b)(), Gk = (0, lG.useNavigatePreserveSearch)();
+       return (0, dG.jsxs)("div", {
+         className: "AccountSettingsInGameNameRow",
+         children: [(0, dG.jsx)("div", {
+           className: "AccountSettingsInGameName",
+           children: (0, UG.c)(mk.getPlayerName(), !Jk.featureFlags.canSeeRealPlayerNames)
+         }), (0, dG.jsxs)(GG.ab, {
+           className: "AccountSettingsEditName",
+           title: kk("playerProfile:changeName"),
+           onClick: () => {
+             (0, pG.j)(), Gk((0, gG.d)({
+ ... (78 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L589-L593` → after: `L837-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L837-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L837-L853) · [Before (L589-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L589-L593)

```diff
-             const AE = UE.exec(ME);
-             if (null !== AE && qE.test(pE)) {
-               const OE = AE[1],
-                 pE = LE(mE, uE.index + EE.length + AE[0].length, 1);
-               if (null !== pE && !CE(pE)) return HE(EE, `${EE} ${OE} ${pE}`, OE.startsWith(">"), !1, pE, XE, TE.test(ME))
+             if (!0 === await aG.NotificationProvider.showPromptPopup({
+                 title: "store:retiredRankRefundTitle",
+                 subtitle: (0, dG.jsx)(YG, {
+                   preview: kk
+                 }),
+                 confirmText: "store:retiredRankRefundConfirm",
+                 cancelText: "general:cancel",
+                 unlockPointerKey: "retiredRankRefundConfirm"
+               }).getResult()) try {
+               const kk = await (0, DG.n)();
+               (await Hm.userContextManager.getCurrentUserContext()).setRanks(kk.ranks), wG.premiumCurrencyWalletStore.refresh(), OG("store:retiredRankRefunded", {
+                 title: {
+                   amount: kk.premiumCurrency.toLocaleString()
+                 }
+               })
+             } catch (mk) {
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L595-L626` → after: `L855-L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L855-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L855-L870) · [Before (L595-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L595-L626)

```diff
-           }
-           return null
-         }(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== XE ? XE : hE(EE, mE)
-       }
- 
-       function zE(EE, mE) {
-         var XE, uE;
-         return null !== (XE = null === (uE = jE(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === uE ? void 0 : uE.hint) && void 0 !== XE ? XE : null
-       }
-     },
-     9555: (EE, mE, XE) => {
-         XE.d(mE, {
-           B: () => vE,
-           F: () => oE,
-           b: () => ME,
-           c: () => CE,
- ... (16 more removed lines; see GitHub link above)
+           }().finally((() => {
+             ck(!1)
+           }))
+         },
+         children: Gk("store:retiredRankRefund")
+       })
+     }
+     var tG = Gk(4733),
+       BG = Gk(6731),
+       NG = Gk(6734);
+     var WG = Gk(6597),
+       VG = Gk(4904),
+       zG = Gk(4793),
+       AG = Gk(2711),
+       yG = Gk(10023);
+     var FG = Gk(5145);
```

#### 46. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L628-L630` → after: `L872-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L872-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L872-L893) · [Before (L628-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L628-L630)

```diff
-         function DE(EE, mE) {
-           const XE = EE.replace(lE, "").replace(UE, " ").replace(/\s+/g, " ").trim();
-           return XE.length > mE ? `${qE(XE,mE-1).trimEnd()}\u2026` : XE
+     function fG(kk) {
+       var mk;
+       let {
+         className: Gk
+       } = kk;
+       const {
+         t: Qk
+       } = (0, dk.F)(), hk = function() {
+         const {
+           userContext: kk
+         } = (0, ck.b)(), {
+           superRankInfo: mk
+         } = kk, Gk = (0, iG.kc)(mk) ? mk.tier : null, Qk = null === Gk ? null : (0, IG.j)(Gk), hk = null === Qk ? null : {
+           entitlementId: Qk,
+           placementId: (0, TG.o)(IG.f.id).placementId,
+           renewalPlacementIdOf: kk => (0, zG.b)({
+ ... (6 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L633-L636` → after: `L918-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L918-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L918-L954) · [Before (L633-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L633-L636)

```diff
-         function qE(EE, mE) {
-           const XE = EE.charCodeAt(mE - 1);
-           return EE.slice(0, XE >= 55296 && XE <= 56319 ? mE - 1 : mE)
-         }
+     function JQ(kk) {
+       const {
+         t: mk,
+         selectedLanguage: Gk
+       } = (0, dk.F)(), {
+         userContext: hk
+       } = (0, ck.b)(), {
+         superRankInfo: xk
+       } = hk, Hk = (0, mQ.usePurchasesAllowed)(), Jk = kk && ((0, iG.kc)(xk) || hk.ranksMayChange) && Hk, {
+         accountId: Zk,
+         data: jk
+       } = (0, QQ.h)(cQ.c, Jk);
+       if ((0, Qk.useEffect)((() => {
+           if (Jk) return cQ.c.watchAccount(), cQ.c.refreshOnPush(hQ.d, "billing")
+         }), [Jk]), !Jk || !(0, iG.kc)(xk) || null === jk || Zk !== hk.whamm) return null;
+       const Mk = (0, IG.j)(xk.tier),
+ ... (21 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L638-L643` → after: `L956-L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L956-L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L956-L995) · [Before (L638-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L638-L643)

```diff
-         function CE(EE, mE) {
-           return EE.length <= mE ? EE : `${qE(EE,Math.max(0,mE-1))}\u2026`
-         }
-         const IE = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
-           cE = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
-           LE = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+     function nQ(kk) {
+       let {
+         subscribable: mk,
+         days: Gk,
+         price: hk,
+         buying: ck,
+         onBuyDays: xk
+       } = kk;
+       const {
+         t: Hk
+       } = (0, dk.F)(), [Jk, Zk] = (0, Qk.useState)(mQ.subscriptionsSold), jk = (0, dQ.f)(mk && Jk), Mk = mk && Jk && !jk;
+       return (0, dG.jsxs)(dG.Fragment, {
+         children: [mk && (0, dG.jsx)("div", {
+           className: "AccountSettingsHyperRankSubscribe",
+           children: (0, dG.jsx)(ZQ.b, {
+             onOfferedChange: Zk,
+ ... (24 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L645-L652` → after: `L997-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L997-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L997-L1040) · [Before (L645-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L645-L652)

```diff
-         function ME(EE) {
-           var mE, XE, uE, OE;
-           const pE = DE(EE, 1 / 0);
-           if ("" === pE) return "empty";
-           const lE = null !== (mE = null === (XE = pE.match(IE)) || void 0 === XE ? void 0 : XE.length) && void 0 !== mE ? mE : 0,
-             UE = null !== (uE = null === (OE = pE.match(LE)) || void 0 === OE ? void 0 : OE.length) && void 0 !== uE ? uE : 0;
-           return lE > 0 && (cE.test(pE) ? lE >= UE : lE >= 2 && lE > UE) ? "updateNotes" : "description"
-         }
+     function lQ() {
+       const {
+         t: kk
+       } = (0, dk.F)(), {
+         data: mk,
+         failed: Gk
+       } = (0, QQ.h)(UQ.i, !0);
+       return 0 === (null === mk || void 0 === mk ? void 0 : mk.length) || null === mk && !Gk ? null : (0, dG.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, dG.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: kk("paymentHistory:title")
+         }), null === mk && Gk && (0, dG.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+           children: kk("paymentHistory:loadFailed")
+         }), null !== mk && (0, dG.jsx)("ul", {
+ ... (28 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L654-L656` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1042-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1042-L1044) · [Before (L654-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L654-L656)

```diff
-         function eE(EE) {
-           return `game-text-${EE}`
-         }
+     function vQ() {
+       return pQ.h ? (0, dG.jsx)(SQ, {}) : null
+     }
```

#### 51. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L658-L663` → after: `L1046-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1046-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1046-L1122) · [Before (L658-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L658-L663)

```diff
-         function AE() {
-           return Array.from({
-             length: 6
-           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
-         }
-         const PE = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
+     function SQ() {
+       var kk, mk;
+       const {
+         t: Gk
+       } = (0, dk.F)(), {
+         data: Qk,
+         failed: hk
+       } = (0, CQ.j)(), ck = (0, yG.e)(oQ.o, !0), xk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.active) && void 0 !== kk ? kk : [], Hk = (0, RQ.e)(ck), Jk = (0, oQ.n)(ck.subscription, null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.movingTo) && void 0 != … [truncated]
+       return Zk || null !== Mk ? (0, dG.jsxs)("div", {
+         className: "SettingBox AccountSettingsMemberCores",
+         children: [(0, dG.jsxs)("div", {
+           className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
+           children: [(0, dG.jsx)(IQ.e, {}), Gk("memberCores:planName"), null !== Qk && Qk.ownedCores > 0 && (0, dG.jsxs)("div", {
+             className: "AccountSettingsMemberCoresFree",
+             children: ["(", Gk("memberCores:freeCount", {
+               free: String(Qk.freeCores),
+ ... (61 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L665-L681` → after: `L1124-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1124-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1124-L1139) · [Before (L665-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L665-L681)

```diff
-         function oE(EE, mE) {
-           let XE = mE;
-           for (let uE = ""; XE !== uE;) uE = XE, XE = XE.replace(PE, "");
-           return `<${EE}>\n${XE}\n</${EE}>`
-         }
-         const JE = {
-             sources: .08,
-             events: .38,
-             codeOnlyEvents: .08,
-             callbacks: .15,
-             playerText: .17,
-             constants: .1,
-             notes: .04
-           },
-           TE = .15,
-           yE = 100,
- ... (1 more removed lines; see GitHub link above)
+     function wQ() {
+       aG.NotificationProvider.showCustomPopup({
+         body: kk => (0, dG.jsx)(aQ.c, {
+           initialCode: null,
+           onSpend: () => {
+             kk(), (0, sG.p)({
+               mode: "self",
+               source: "giftCardRedeem"
+             })
+           }
+         }),
+         middleScreenPopupClassName: "GiftCardRedeemPopup",
+         ignoreBackgroundPress: !0,
+         unlockPointerKey: "GiftCardRedeemPopup"
+       })
+     }
```

#### 53. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L683-L694` → after: `L1141-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1141-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1141-L1207) · [Before (L683-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L683-L694)

```diff
-         function HE(EE) {
-           return EE.map((EE => {
-                 let {
-                   text: mE,
-                   where: XE,
-                   line: uE
-                 } = EE;
-                 return void 0 === uE ? `- ${XE}: ${JSON.stringify(CE(mE,yE))}` : `- ${XE}, current line ${OE=uE,OE.includes("`")?`\`\` ${OE} \`\``: `\`${OE}\``
-               }
-               `;var OE}))}const hE=/[<>*/%+]|-\s*[\w(]|[!=]==?/,jE=.2;function zE(EE){return EE>=1e3?Math.round(EE/100)/10+"k":String(EE)}function QE(EE,mE){return EE.length>mE?`
-               $ {
-                 qE(EE, mE - 2)
+     function EQ() {
+       const {
+         t: kk
+       } = (0, dk.F)();
+       return (0, DQ.g)() ? (0, dG.jsxs)("div", {
+         className: "SettingBox",
+         children: [(0, dG.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: kk("giftCardRedeem:settingsLabel")
+         }), (0, dG.jsx)(uQ.b, {
+           onClick: wQ,
+           children: kk("giftCardRedeem:link")
+         })]
+       }) : null
+     }
+     var YQ = Gk(5347),
+ ... (51 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L696-L703` → after: `L1209-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1209-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1209-L1302) · [Before (L696-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L696-L703)

```diff
-               \u2026.
-               `:EE}function SE(EE,mE,XE){const uE=[];let OE=0;for(const[pE,lE]of EE.entries()){const UE=EE.length-pE-1,DE=UE>0?XE(UE).length+1:0;if(OE+lE.length+1+DE>mE){const OE=EE.length-pE;return 0===uE.length&&XE(OE).length>mE?[]:[...uE,XE(OE)]}uE.push(lE),OE+=lE.length+1}ret … [truncated]
-               $ {
-                 EE
-               }($ {
-                 XE.join(", ")
-               })`}function KE(EE,mE){let XE=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const uE=new Map(EE.callbacks.map((EE=>{let{name:mE,params:XE}=EE;return[mE,XE]}))),OE=[...mE,...uE.keys()].join(" "),pE=sE.filter((EE=>{let{callback:mE,pattern:pE,isOnlyDefined:lE … [truncated]
-                 1 === OE.length ? "" : "s"
+             }))
+           })]
+         })]
+       })
+     }
+ 
+     function zQ(kk) {
+       let {
+         deletion: mk
+       } = kk;
+       const {
+         t: Gk,
+         selectedLanguage: Qk
+       } = (0, dk.F)(), hk = kk => null === kk ? "" : (0, dk.e)(Qk.code, mk.message, kk, {
+         dateStyle: "medium"
+       });
+ ... (78 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L705-L706` → after: `L1304-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1304-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1304-L1557) · [Before (L705-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L705-L706)

```diff
-               $ {
-                 OE.join(", ")
+               xk(!1)
+             }
+           },
+           className: "AccountSettingsDeleteAccountLink",
+           disabled: Xk,
+           children: [Gk("auth:deleteAccount"), Uk ? (0, dG.jsx)("span", {
+             className: "DeletingAccountLoader",
+             children: (0, dG.jsx)(hG.b, {})
+           }) : (0, dG.jsx)(QG.c, {
+             name: "arrow-up-right-from-square"
+           })]
+         }), Hk && (0, dG.jsx)("div", {
+           className: "DeleteAccountError",
+           children: Hk
+         })]
+       })
+ ... (238 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L708-L715` → after: `L1559-L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1559-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1559-L1657) · [Before (L708-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L708-L715)

```diff
-               `:"";return`
-               $ {
-                 DE
-               }($ {
-                   XE
-                 }
-                 $ {
-                   pE || lE ? "" : ", not in my code yet"
+               return hk("settingsMenu:hideSocialLocation")
+             })(),
+             onClick: () => {
+               const kk = !(0, uG.q)(Hk);
+               (0, Ek.reportAnalyticsClick)({
+                 id: "social.hide_location",
+                 value: kk ? "on" : "off"
+               }), Ok(!0), LG.b.setHideSocialLocation(ek, kk).then((() => {
+                 nk.b.set({
+                   hideSocialLocationFrom: kk ? Date.now() : null
+                 })
+               })).finally((() => {
+                 Ok(!1)
+               }))
+             },
+             checked: (0, uG.q)(Hk),
+ ... (83 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L717-L727` → after: `L1659-L1678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1659-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1659-L1678) · [Before (L717-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L717-L727)

```diff
-                 $ {
-                   qE
-                 })`})),DE=XE?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
-               Code goes in the callback
-               for what it does, naming its parameters as here: $ {
-                 UE.join(", ")
-               }.$ {
-                 DE
-               }
-               Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id,  … [truncated]
-               t parse / ;
+               }), Ik]
+             }), Lk && (0, dG.jsx)("div", {
+               className: "AccountSettingsHyperRankProlongError SmallTextBold",
+               children: hk(Lk)
+             }), (0, dG.jsx)(YQ.b, {
+               ...jk
+             })]
+           }), (0, dG.jsx)(rG.e, {
+             className: "SettingBox",
+             labelClassName: "AccountSettingsLabel"
+           }), (0, dG.jsx)(vQ, {}), (0, dG.jsx)(EQ, {}), (0, dG.jsx)(lQ, {}), Jk.featureFlags.useSocialFeatures && (0, dG.jsx)(Gh, {})]
+         })]
+       })
+     }));
+     var hh = Gk(38996),
+       ch = Gk(5296),
+ ... (4 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L729-L732` → after: `L1680-L1693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1680-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1680-L1693) · [Before (L729-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L729-L732)

```diff
-               function WE(EE) {
-                 return EE.omitted.some((EE => gE.test(EE)))
-               }
-               const xE = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), NE = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, FE = /snapshot|balance|heartbeat|periodic|autosave/i;
+     function Zh() {
+       const {
+         t: kk
+       } = (0, dk.F)();
+       return (0, Hh.l)("localPlayerAlive") ? (0, dG.jsx)(Jh.c, {
+         icon: "camera-alt",
+         title: kk("screenshotMode:title"),
+         sub: kk("screenshotMode:entrySub"),
+         onClick: dh.f
+       }) : null
+     }
+     var jh = Gk(39021),
+       Mh = Gk(39025);
+     const nh = [.8, .9, 1, 1.1, 1.25];
```

#### 59. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L734-L745` → after: `L1695-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1695-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1695-L1711) · [Before (L734-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L734-L745)

```diff
-               function wE(EE, mE, XE) {
-                 var uE;
-                 const OE = (null !== (uE = null === XE || void 0 === XE ? void 0 : XE.events) && void 0 !== uE ? uE : []).filter((mE => mE.isLiteralType && mE.eventType.toLowerCase() === EE.toLowerCase()));
-                 return OE.length > 0 && OE.every((EE => {
-                   let {
-                     where: mE,
-                     guard: XE
-                   } = EE;
-                   const uE = mE.split(" > ")[0];
-                   return xE.has(uE) || "tick" === mE && (null === XE || NE.test(XE))
-                 })) ? "timed" : FE.test(EE) || FE.test(mE) ? "named" : null
-               }
+     function eh(kk, mk) {
+       if (null !== kk && "site" !== kk) return mk("disableChat" === kk ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
+     }
+     const Xh = (0, Qk.memo)((function(kk) {
+       let {
+         inGame: mk
+       } = kk;
+       const {
+         t: Gk,
+         selectedLanguage: Qk
+       } = (0, dk.F)(), {
+         clientEscMenuOptions: hk,
+         showDebugOverlay: ck,
+         isTouchScreen: xk
+       } = (0, nk.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Zk = (0, Hk.n)("hideCoordinates"), jk = (0, xh.g)(), Mk = (0, Mh.h)(hk, xk);
+       let ek = "settingsMenu:showCoordinates",
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L747-L748` → after: `L1713-L1748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1713-L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1713-L1748) · [Before (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L747-L748)

```diff
-               function GE(EE) {
-                 return `fires when: ${EE.where}${null===EE.guard?"":` if ${EE.guard}`}`
+       function Uk(kk) {
+         const mk = new Intl.DisplayNames([kk], {
+           type: "language"
+         }).of(kk);
+         return mk.charAt(0).toUpperCase() + mk.slice(1)
+       }
+       return Zk && (ek = "settingsMenu:showCoordinatesHidden", Xk = "settingsMenu:showChunkCoordinatesHidden"), (0, dG.jsxs)("div", {
+         className: "SettingsMenuRightInner",
+         children: [mk && Jk.featureFlags.canUseInviteLinks && (0, dG.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, dG.jsx)("div", {
+             className: "SettingsMenuInviteHeader",
+             children: Gk("settingsMenu:inviteLink")
+           }), (0, dG.jsx)(hh.g, {})]
+         }), (0, dG.jsxs)("div", {
+           className: "SettingBox",
+ ... (20 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L750-L874` → after: `L1750-L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1750-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1750-L1824) · [Before (L750-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L750-L874)

```diff
- 
-               function vE(EE, mE, XE) {
-                 var OE;
-                 let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mE.length;
-                 const UE = EE => Math.floor(XE * JE[EE]),
-                   DE = [],
-                   qE = EE.sources.map((EE => `${EE.name} (${zE(EE.chars)} characters)`)),
-                   IE = `Code: ${zE(EE.totalChars)} characters, ${EE.codeBlockCount} code block${1===EE.codeBlockCount?"":"s"}, ${EE.style}. Largest: ${qE.join(", ")}.`;
-                 DE.push(QE(IE, UE("sources")));
-                 const cE = new Map;
-                 for (const uE of EE.events) {
-                   var LE;
-                   const EE = uE.isLiteralType ? uE.eventType : `(${uE.eventType})`;
-                   cE.set(EE, [...null !== (LE = cE.get(EE)) && void 0 !== LE ? LE : [], uE])
-                 }
-                 const ME = new Map([...cE].map((EE => {
- ... (109 more removed lines; see GitHub link above)
+             })),
+             value: Qk.code,
+             onChange: kk => {
+               qm.e.get().setCurrentLanguage(kk.value)
+             }
+           })]
+         }), (0, dG.jsx)(xG.c, {
+           label: Gk("settingsMenu:uiSize"),
+           options: nh.map((kk => ({
+             value: String(kk),
+             label: `${Math.round(100*kk)}%`
+           }))),
+           value: String(hk.uiSize),
+           onChange: kk => {
+             nk.b.setClientEscMenuOptions({
+               uiSize: Number(kk)
+ ... (59 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L876` → after: `L1826-L2658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L1826-L2658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L1826-L2658) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L876)

```diff
-                 return mE
+                 nk.b.setClientEscMenuOptions({
+                   hudInfoPosition: kk
+                 })
+               }(kk)
+             },
+             circleInfoText: Gk("hudInfo:positionInfo"),
+             note: "topRight" === Mk ? Gk("hudInfo:topRightNote") : void 0
+           }), "site" !== jk && (0, dG.jsx)(xG.b, {
+             label: Gk("settingsMenu:showChat"),
+             checked: null === jk && hk.showChat,
+             onClick: kk => {
+               nk.b.setClientEscMenuOptions({
+                 showChat: kk
+               })
+             },
+             disabled: null !== jk,
+ ... (817 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L878` → after: `L2660-L2664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2660-L2664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L2660-L2664) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L878)

```diff
-               const YE = 8, kE = 4, rE = 4, ZE = 60;
+           }
+         })(),
+         backgroundPosition: "center"
+       }
+     }
```

#### 64. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L880-L904` → after: `L2666-L2834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2666-L2834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L2666-L2834) · [Before (L880-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L880-L904)

```diff
-               function dE(EE, mE) {
-                 var XE, uE, pE;
-                 const lE = [],
-                   UE = mE.slice(0, YE).map((EE => {
-                     let {
-                       eventType: mE,
-                       values: XE
-                     } = EE;
-                     const uE = (null !== XE && void 0 !== XE ? XE : []).filter((EE => "" !== EE)),
-                       OE = uE.slice(0, kE).join(", ");
-                     return 0 === uE.length ? mE : `${mE} (${OE}${uE.length>kE?", \u2026":""})`
-                   })),
-                   DE = new Set(mE.map((EE => {
-                     let {
-                       eventType: mE
-                     } = EE;
- ... (9 more removed lines; see GitHub link above)
+     function Cc(kk) {
+       return Object.freeze({
+         ...hc.h,
+         style: "shapes",
+         outline: 1,
+         lines: !1,
+         ...kk
+       })
+     }
+     const oc = [{
+         id: "default",
+         settings: hc.h
+       }, {
+         id: "cross",
+         settings: Cc({
+           color: 5046092,
+ ... (153 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L906-L955` → after: `L2836-L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2836-L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L2836-L2854) · [Before (L906-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L906-L955)

```diff
-                 return lE
-               }
-             }, 9578: (EE, mE, XE) => {
-               XE.d(mE, {
-                 c: () => DE,
-                 d: () => bE,
-                 f: () => AE,
-                 i: () => UE,
-                 m: () => OE,
-                 n: () => lE,
-                 o: () => LE,
-                 p: () => CE,
-                 q: () => cE,
-                 u: () => qE
-               });
-               const uE = [{
- ... (34 more removed lines; see GitHub link above)
+               }(mk, kk))
+             },
+             children: [(0, dG.jsx)("div", {
+               className: "CrosshairPresetStage",
+               style: qc(Qk),
+               children: (0, dG.jsx)(Pc.c, {
+                 settings: kk.settings,
+                 touch: Gk,
+                 inPreview: !0
+               })
+             }), (0, dG.jsx)("div", {
+               className: "CrosshairPresetName",
+               children: ck(`crosshairSettings:preset_${kk.id}`)
+             })]
+           }, kk.id)
+         }))
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L957-L965` → after: `L2856-L2923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2856-L2923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L2856-L2923) · [Before (L957-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L957-L965)

```diff
-               function lE() {
-                 return [`${pE}, the only ones your code may use (playerId: the player, as my callback names it):`, ...uE.map((EE => {
-                   let {
-                     call: mE,
-                     does: XE
-                   } = EE;
-                   return `- \`${mE}\`: ${XE}`
-                 }))]
-               }
+     function vc(kk, mk) {
+       const [Gk, hk] = (0, Qk.useState)(!1), ck = () => {
+         hk(!1)
+       }, [xk, Hk] = (0, Qk.useState)(!1), Jk = (0, Qk.useRef)({
+         growOnClick: kk.growOnClick,
+         forGuns: kk.forGuns
+       });
+       (0, Qk.useEffect)((() => {
+         const mk = Jk.current;
+         Jk.current = {
+           growOnClick: kk.growOnClick,
+           forGuns: kk.forGuns
+         }, (kk.growOnClick && !mk.growOnClick || kk.forGuns && !mk.forGuns) && Hk(!0)
+       }), [kk.growOnClick, kk.forGuns]), (0, Qk.useEffect)((() => {
+         if (!xk) return;
+         const kk = setTimeout((() => {
+ ... (52 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L967-L971` → after: `L2925-L3003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L2925-L3003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L2925-L3003) · [Before (L967-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L967-L971)

```diff
-               function UE(EE) {
-                 const mE = EE.lastIndexOf(".");
-                 return -1 === mE ? null : {
-                   object: EE.slice(0, mE),
-                   key: EE.slice(mE + 1)
+     function Dc(kk) {
+       let {
+         settings: mk,
+         touch: Gk,
+         backdrop: ck,
+         onBackdrop: xk,
+         inGame: Hk,
+         onChange: Jk,
+         onClose: Zk
+       } = kk;
+       const {
+         t: jk
+       } = (0, dk.F)(), Mk = (0, Qk.useRef)(null);
+       (0, Mc.w)("popup", Mk, Zk),
+       function(kk) {
+         const mk = (0, Qk.useRef)(kk);
+ ... (63 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L973` → after: `L3005-L3037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3005-L3037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3005-L3037) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L973)

```diff
-               }
+               } : void 0
+             }), (0, dG.jsx)(GG.ab, {
+               className: "CrosshairPanelToggle",
+               ariaLabel: jk(pk ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
+               onClick: () => {
+                 qk(!pk)
+               },
+               children: (0, dG.jsx)(QG.c, {
+                 name: pk ? "caret-up" : "pen"
+               })
+             }), (0, dG.jsx)(GG.d, {
+               className: "CrosshairFullScreenDone",
+               onClick: Zk,
+               padDefaultFocus: !0,
+               children: jk("crosshairSettings:done")
+             })]
+ ... (17 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L975-L983` → after: `L3039-L3059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3039-L3059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3039-L3059) · [Before (L975-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L975-L983)

```diff
-               function DE(EE) {
-                 const mE = new Map;
-                 for (const {
-                     name: pE
-                   }
-                   of EE) {
-                   var XE, uE, OE;
-                   const EE = null !== (XE = null === (uE = UE(pE)) || void 0 === uE ? void 0 : uE.key) && void 0 !== XE ? XE : pE;
-                   mE.set(EE, (null !== (OE = mE.get(EE)) && void 0 !== OE ? OE : 0) + 1)
+     function Ec(kk) {
+       let {
+         settings: mk,
+         onChange: Gk
+       } = kk;
+       const {
+         t: hk
+       } = (0, dk.F)(), ck = (0, wc.h)(mk), [xk, Hk] = (0, ac.m)(), [Jk, Zk] = (0, Qk.useState)(!1), jk = (0, Qk.useRef)(null), [Mk, nk] = (0, ac.m)(), [ek, Xk] = (0, Qk.useState)(!1);
+       return (0, dG.jsxs)("div", {
+         className: "SettingBox CrosshairShare",
+         children: [(0, dG.jsxs)("div", {
+           className: "CrosshairShareRow",
+           children: [(0, dG.jsxs)(GG.ab, {
+             className: MQ()("CrosshairCopy", {
+               ActiveSecondaryButton: xk
+             }),
+ ... (5 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L985-L986` → after: `L3061-L3097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3061-L3097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3061-L3097) · [Before (L985-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L985-L986)

```diff
-                 return mE
-               }
+               })
+             },
+             children: [(0, dG.jsx)(QG.c, {
+               name: xk ? "check" : "copy"
+             }), " ", hk(xk ? "general:copied" : "crosshairSettings:copy")]
+           }), (0, dG.jsx)(cG.d, {
+             className: "CrosshairPaste",
+             domRef: jk,
+             ariaLabel: hk("crosshairSettings:paste"),
+             placeholderText: hk("crosshairSettings:paste"),
+             onValueChange: kk => {
+               const mk = (0, wc.f)(kk);
+               Xk(!mk && kk.trim().length >= wc.e), mk && (Gk(mk), jk.current.value = "", nk())
+             }
+           })]
+         }), Jk && (0, dG.jsx)("input", {
+ ... (21 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L988-L992` → after: `L3099-L3190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3099-L3190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3099-L3190) · [Before (L988-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L988-L992)

```diff
-               function qE(EE, mE) {
-                 var XE;
-                 const uE = null === (XE = UE(EE)) || void 0 === XE ? void 0 : XE.key;
-                 return void 0 !== uE && 1 === mE.get(uE) ? uE : null
-               }
+     function Kc() {
+       const {
+         t: kk
+       } = (0, dk.F)(), {
+         isTouchScreen: mk,
+         gameState: Gk,
+         clientEscMenuOptions: hk
+       } = (0, nk.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), ck = (0, Yc.k)(), [xk, Hk] = (0, Qk.useState)(Oc), Jk = kk => {
+         Oc = kk, Hk(kk)
+       }, [Zk, jk] = (0, Qk.useState)(!1);
+       return (0, dG.jsxs)("div", {
+         className: "SettingsMenuRightInner CrosshairCategory",
+         children: [(0, dG.jsx)("div", {
+           className: "CrosshairPreviewSticky",
+           children: (0, dG.jsx)(Sc, {
+             className: "CrosshairPreviewStage",
+ ... (76 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L994-L997` → after: `L3192-L3331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3192-L3331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3192-L3331) · [Before (L994-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L994-L997)

```diff
-               function CE(EE) {
-                 const mE = EE.trim();
-                 return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(mE) ? Number(mE.replace(/_/g, "")) : null
-               }
+       function lk() {
+         Xk && Zk.gameBridge.send("toggleRecording", null)
+       }
+       return (0, dG.jsxs)("div", {
+         className: "SettingsMenuRightInner ReplayViewerCategory",
+         children: [(0, dG.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, dG.jsx)("div", {
+             className: "ReplayViewerCategoryRecordingRow",
+             children: mk ? (0, dG.jsxs)(dG.Fragment, {
+               children: [(0, dG.jsxs)(GG.S, {
+                 className: "ReplayViewerCategoryButton",
+                 onClick: lk,
+                 disabled: !Xk,
+                 children: [(0, dG.jsx)("span", {
+                   children: "Stop Recording"
+ ... (124 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L999-L1009` → after: `L3333-L3337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3333-L3337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3333-L3337) · [Before (L999-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L999-L1009)

```diff
-               function IE(EE) {
-                 const {
-                   name: mE,
-                   value: XE,
-                   declaredWith: uE,
-                   isOwnLine: OE
-                 } = EE;
-                 if (void 0 === uE || !0 !== OE || XE.includes("\u2026") || /^["'`]/.test(XE)) return null;
-                 const pE = UE(mE);
-                 return null === pE ? `${uE} ${mE} = ${XE}` : `${pE.key}: ${XE},`
-               }
+     function mx() {
+       var kk;
+       const mk = Hm.userContextManager.peekCurrentUserContextOwner();
+       return null === mk ? null : null !== (kk = mk.signedInAccountId()) && void 0 !== kk ? kk : "guest"
+     }
```

#### 74. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1011-L1018` → after: `L3339-L3341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3339-L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3339-L3341) · [Before (L1011-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1011-L1018)

```diff
-               function cE(EE) {
-                 return null === EE || void 0 === EE ? null : new Map(EE.constants.flatMap((EE => {
-                   const mE = IE(EE);
-                   return null === mE ? [] : [
-                     [EE.name, mE]
-                   ]
-                 })))
-               }
+     function Gx(kk, mk) {
+       return kk.kind === mk.kind && kk.categories.bug === mk.categories.bug && kk.categories.feedback === mk.categories.feedback && kk.severities.bug === mk.severities.bug && kk.severities.feedback === mk.severities.feedback && kk.text === mk.text && kk.game === mk.game
+     }
```

#### 75. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1020-L1033` → after: `L3343-L3498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3343-L3498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3343-L3498) · [Before (L1020-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1020-L1033)

```diff
-               function LE(EE) {
-                 const mE = IE(EE);
-                 if (null === mE) return null;
-                 const XE = UE(EE.name);
-                 return `current line \`${mE}\`${null===XE?"":` inside \`${XE.object}\``}`
-               }
-               const ME = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
-                 eE = 200;
- 
-               function AE(EE) {
-                 const mE = EE.length > eE ? null : ME.exec(EE.trim());
-                 return null === mE ? null : {
-                   path: mE[2],
-                   value: mE[3].trim()
+     function Qx() {
+       const kk = mx();
+       return null !== kk && null !== sc && kk !== sc && cx(), {
+         opened: rc,
+         owner: null !== kk && void 0 !== kk ? kk : sc,
+         confirmedSends: kx
+       }
+     }
+ 
+     function hx(kk, mk) {
+       rc = function(kk) {
+         let {
+           categories: mk,
+           text: Gk,
+           game: Qk
+         } = kk;
+ ... (140 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1035-L1085` → after: `L3500-L3502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3500-L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3500-L3502) · [Before (L1035-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1035-L1085)

```diff
-               }
-               const PE = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
-                 oE = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
-                 JE = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
-                 TE = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
-                 yE = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
- 
-               function bE(EE, mE, XE, uE) {
-                 var OE, pE, lE;
-                 let DE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-                 const qE = EE.split("\n").filter((EE => "" !== EE.trim())),
-                   CE = 1 === qE.length ? qE[0].trim() : "",
-                   IE = CE.length > eE ? null : ME.exec(CE);
-                 if (null === IE) return {
-                   code: EE,
-                   where: mE
- ... (35 more removed lines; see GitHub link above)
+                 return {
+                   files: Qk,
+                   refusal: hk
```

#### 77. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1087` → after: `L3504-L3553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3504-L3553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3504-L3553) · [Before (L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1087)

```diff
-               }
+               }(mk, ck, hk);
+               Zk(xk.refusal), Gk(xk.files)
+             }
+           }), (0, dG.jsx)(GG.d, {
+             className: "PlayerFeedbackAttachButton",
+             disabled: ck || mk.length >= hk.maxFiles,
+             padMouseOnly: !0,
+             onClick: () => {
+               (0, lx.f)(Hk.current)
+             },
+             children: xk("feedback:attach")
+           })]
+         }), mk.length > 0 && (0, dG.jsx)("ul", {
+           className: "PlayerFeedbackFiles",
+           "data-replay-redact": !0,
+           children: mk.map(((kk, Qk) => {
+ ... (34 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1089-L1114` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3555-L3557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3555-L3557) · [Before (L1089-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1089-L1114)

```diff
-               function HE(EE, mE) {
-                 return EE === mE || mE.startsWith(`${EE}.`)
-               }
-             }, 9525: (EE, mE, XE) => {
-               XE.d(mE, {
-                 C: () => AE,
-                 G: () => JE,
-                 H: () => yE,
-                 L: () => oE,
-                 M: () => IE,
-                 Q: () => qE,
-                 S: () => LE,
-                 e: () => ME,
-                 g: () => UE,
-                 j: () => lE,
-                 k: () => eE,
- ... (10 more removed lines; see GitHub link above)
+     function Rx(kk, mk, Gk) {
+       return kk.attachmentsRefused && mk > 0 ? "feedback:sentWithoutAttachments" : kk.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Mx[Gk]
+     }
```

#### 79. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1116-L1118` → after: `L3559-L3777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3559-L3777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3559-L3777) · [Before (L1116-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1116-L1118)

```diff
-               function lE(EE) {
-                 return EE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
-               }
+     function Px(kk) {
+       let {
+         onSent: mk
+       } = kk;
+       const {
+         t: Gk
+       } = (0, dk.F)(), {
+         gameState: hk
+       } = (0, nk.o)(["gameState"]), ck = zm(), [xk] = (0, Qk.useState)(Qx), {
+         opened: Hk
+       } = xk, [Zk, jk] = (0, Qk.useState)(Hk.kind), [Mk, Xk] = (0, Qk.useState)(Hk.categories), [Uk, lk] = (0, Qk.useState)(Hk.severities), [pk, qk] = (0, Qk.useState)(Hk.text), [Ck, Rk] = (0, Qk.useState)(Hk.game), [Pk, Lk] = (0, Qk.useState)([]), [ik, Ik] = (0, Qk.useState)(!1) … [truncated]
+       wk.current = {
+         kind: Zk,
+         categories: Mk,
+         severities: Uk,
+         text: pk,
+ ... (203 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1120-L1123` → after: `L3779-L3799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3779-L3799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3779-L3799) · [Before (L1120-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1120-L1123)

```diff
-               function UE(EE) {
-                 return EE.replace(/\$/g, "\\$")
-               }
-               const DE = /[.!?](?=\s|\*|_|$)|\n|$/g;
+     function Lx() {
+       const [kk, mk] = (0, Qk.useState)(0);
+       return (0, Qk.useEffect)((() => {
+         ! function() {
+           try {
+             Sm = Tm()
+           } catch (kk) {
+             Sm = null, console.warn("The player report's viewport wasn't read", kk)
+           }
+         }()
+       }), []), (0, dG.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: (0, dG.jsx)(Px, {
+           onSent: () => {
+             mk((kk => kk + 1))
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1125-L1129` → after: `L3801-L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3801-L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3801-L3803) · [Before (L1125-L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1125-L1129)

```diff
-               function qE(EE, mE) {
-                 DE.lastIndex = mE;
-                 const XE = DE.exec(EE);
-                 return XE.index + XE[0].length
-               }
+     function Tx() {
+       ek.f.close()
+     }
```

#### 82. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1131-L1133` → after: `L3805-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3805-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3805-L3827) · [Before (L1131-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1131-L1133)

```diff
-               function CE(EE) {
-                 return (0, uE.D)(EE, /\s+/g, (0, uE.w)(".!?")).flatMap((EE => EE.split("\n")))
-               }
+     function vx() {
+       const [kk, mk] = (0, Qk.useState)([]);
+       return (0, Qk.useEffect)((() => {
+         let kk = !1;
+         return (0, ix.e)().then((Gk => {
+           kk || mk(Gk)
+         })).catch((kk => {
+           console.warn("Failed to load the update logs", kk)
+         })), () => {
+           kk = !0
+         }
+       }), []), (0, dG.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: (0, dG.jsx)("div", {
+           className: "UpdateLogsContainer",
+           children: kk.map(((kk, mk) => (0, dG.jsx)(Ix.b, {
+ ... (7 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1135-L1141` → after: `L3829-L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3829-L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3829-L3835) · [Before (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1135-L1141)

```diff
-               function IE(EE, mE) {
-                 let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
-                 const uE = [...EE.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((EE => EE.index)),
-                   OE = uE.filter((EE => EE < mE)),
-                   pE = uE.find((EE => EE >= XE));
-                 return [0 === OE.length ? 0 : OE.at(-1) + 1, void 0 === pE ? EE.length : pE + 1]
-               }
+     function Sx() {
+       return Promise.all([Gk.e(104), Gk.e(197), Gk.e(198), Gk.e(137)]).then((() => Gk(44565))).then((kk => ({
+         default: kk.ShaderPackCategory
+       })), (kk => (console.error("Failed to load the shader pack settings", kk), {
+         default: ux
+       })))
+     }
```

#### 84. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1143-L1146` → after: `L3837-L3849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3837-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3837-L3849) · [Before (L1143-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1143-L1146)

```diff
-               function cE(EE, mE) {
-                 const XE = EE.charCodeAt(mE - 1);
-                 return EE.slice(0, mE > 0 && mE < EE.length && XE >= 55296 && XE <= 56319 ? mE - 1 : mE)
-               }
+     function ux() {
+       const {
+         t: kk
+       } = (0, dk.F)();
+       return (0, dG.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: kk("shaderPack:tabLoadFailed")
+       })
+     }
+     const Dx = (0, Qk.lazy)((() => Gk.e(351).then((() => Gk(44554))).then((kk => ({
+         default: kk.BloxdInformation
+       }))))),
+       ax = (0, Qk.lazy)(Sx);
```

#### 85. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1148-L1150` → after: `L3851-L3855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3851-L3855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3851-L3855) · [Before (L1148-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1148-L1150)

```diff
-               function LE(EE, mE) {
-                 return `${mE}${EE.replace(/\\/g,"\\\\").split(mE).join(`\\${mE}`)}${mE}`
-               }
+     function wx() {
+       const kk = new Date,
+         mk = 6 * (kk.getMonth() + kk.getDate()) % gk.C.length;
+       return [...gk.C, ...gk.C].slice(mk, mk + 6)
+     }
```

#### 86. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1152-L1154` → after: `L3857-L3951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3857-L3951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3857-L3951) · [Before (L1152-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1152-L1154)

```diff
-               function ME(EE) {
-                 return EE.charAt(0).toUpperCase() + EE.slice(1)
-               }
+     function Ex() {
+       const {
+         t: kk
+       } = (0, dk.F)(), [mk] = (0, Qk.useState)(wx);
+       return (0, dG.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: (0, dG.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, dG.jsx)("div", {
+             className: "AlternativeDomainsTitle",
+             children: kk("settingsMenu:unblockedDomainsDescription")
+           }), (0, dG.jsx)("div", {
+             className: "AlternativeDomainsList",
+             children: mk.map((kk => (0, dG.jsxs)(GG.d, {
+               onClick: () => {
+                 window.open(`https://${kk}`)
+ ... (79 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1156-L1157` → after: `L3953-L4067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR3953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L3953-L4067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L3953-L4067) · [Before (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1156-L1157)

```diff
-               function eE(EE) {
-                 return Math.round(EE).toLocaleString("en-US")
+     function Ox(kk) {
+       return kk ? "general" : "account"
+     }
+     const Kx = new Map,
+       bx = [2, 2],
+       tx = (0, Qk.memo)((function(kk) {
+         let {
+           show: mk
+         } = kk;
+         const {
+           gameState: Gk,
+           openSettingsCategory: hk
+         } = (0, nk.o)(["gameState", "openSettingsCategory"]), {
+           userContext: Lk
+         } = (0, ck.b)(), {
+           t: ik
+ ... (99 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1160-L1163` → after: `L4132-L4153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4132-L4153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4132-L4153) · [Before (L1160-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1160-L1163)

```diff
-               function AE(EE) {
-                 return EE.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((EE => "" !== EE))
-               }
-               const PE = 3;
+     function Nx() {
+       const {
+         userContext: kk
+       } = (0, ck.b)();
+       return (0, dG.jsxs)("div", {
+         className: "CharacterCustomisationLoading",
+         children: [(0, dG.jsx)("div", {
+           className: "CharacterCustomisationLoadingItems"
+         }), (0, dG.jsx)("div", {
+           className: "CharacterCustomisationLoadingFigure",
+           children: (0, dG.jsx)(Bx.e, {
+             outfit: kk.getPlayerCosmetics()
+           })
+         })]
+       })
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1165-L1167` → after: `L4155-L4219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4155-L4219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4155-L4219) · [Before (L1165-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1165-L1167)

```diff
-               function oE(EE, mE) {
-                 return AE(EE).filter((EE => EE.length >= PE && !/\d/.test(EE))).map((EE => `${EE} ${mE}`))
-               }
+     function fx(kk) {
+       var mk, Gk, hk;
+       let {
+         show: xk
+       } = kk;
+       const {
+         t: Hk
+       } = (0, dk.F)(), {
+         userContext: Jk
+       } = (0, ck.b)(), Zk = (0, mQ.usePurchasesAllowed)(), jk = (0, Qk.useRef)(null);
+       var Mk, nk;
+       Jk !== Hm.NULL_USER_CONTEXT && (null === (mk = jk.current) || void 0 === mk ? void 0 : mk.whamm) !== Jk.whamm && (jk.current = {
+         whamm: Jk.whamm,
+         mountKey: (null !== (Mk = null === (nk = jk.current) || void 0 === nk ? void 0 : nk.mountKey) && void 0 !== Mk ? Mk : -1) + 1
+       });
+       const [ek, Xk] = (0, Qk.useState)("characters"), [lk, pk] = (0, Qk.useState)({
+ ... (49 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1169-L1171` → after: `L4221-L4285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4221-L4285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4221-L4285) · [Before (L1169-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1169-L1171)

```diff
-               function JE(EE) {
-                 return EE.split(/[\s:_]+/).filter((EE => "" !== EE)).map(lE).join("[`:_\\s]+")
-               }
+     function JH(kk) {
+       let {
+         item: mk,
+         size: Gk
+       } = kk;
+       const {
+         image: Qk,
+         schematicId: hk,
+         imageColour: ck
+       } = mk;
+       if (hk) return (0, dG.jsx)("div", {
+         className: "ShopSchematic",
+         style: Gk && {
+           width: `${Gk.width}rem`,
+           height: `${Gk.height}rem`
+         },
+ ... (49 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1173-L1175` → after: `L4287-L4331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4287-L4331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4287-L4331) · [Before (L1173-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1173-L1175)

```diff
-               function TE(EE) {
-                 return AE(EE.split(".").pop())
-               }
+     function dH(kk) {
+       let {
+         image: mk,
+         width: Gk
+       } = kk;
+       const {
+         gameNameWithVariation: Qk
+       } = (0, Hh.l)("connectedGame"), hk = mk.endsWith(".jpg");
+       return (0, dG.jsx)("img", {
+         className: MQ()({
+           ShopPixelImage: !hk
+         }),
+         style: void 0 === Gk ? void 0 : {
+           width: `${hk?1.6*Gk:Gk}rem`,
+           height: "auto",
+           fontSize: "1.25rem"
+ ... (29 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1177-L1179` → after: `L4333-L4364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4333-L4364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4333-L4364) · [Before (L1177-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1177-L1179)

```diff
-               function yE(EE) {
-                 return EE.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
-               }
+     function CH(kk) {
+       for (const {
+           threshold: mk,
+           suffix: Gk
+         }
+         of qH)
+         if (kk >= mk) {
+           const Qk = kk / mk;
+           return Qk >= 100 ? `${Math.floor(Qk)}${Gk}` : Qk >= 10 ? `${Qk.toFixed(1).replace(/\.0$/,"")}${Gk}` : `${Qk.toFixed(2).replace(/\.?0+$/,"")}${Gk}`
+         } return String(kk)
+     }
+     const oH = {
+         normal: "0.8em",
+         big: "1em"
+       },
+       RH = (0, Qk.memo)((function(kk) {
+ ... (16 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1181-L1190` → after: `L4366-L4858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4366-L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4366-L4858) · [Before (L1181-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1181-L1190)

```diff
-               function bE(EE) {
-                 let mE = null;
-                 return () => {
-                   const XE = mE ??= EE();
-                   return XE.catch((() => {
-                     mE === XE && (mE = null)
-                   })), XE
-                 }
-               }
-             }
+     function PH(kk) {
+       let {
+         enchant: mk
+       } = kk;
+       const Gk = mk ? (0, QH.i)(mk.enchantments) : [];
+       return 0 === Gk.length ? null : (0, dG.jsx)("small", {
+         className: "SmpEnchantments",
+         children: Gk.map((kk => {
+           let [Gk, Qk] = kk;
+           return (0, dG.jsxs)("span", {
+             children: [(0, dG.jsx)(MH.d, {
+               text: [{
+                 icon: (0, QH.e)(Gk, null === mk || void 0 === mk ? void 0 : mk.enchantmentData)
+               }]
+             }), (0, QH.f)(Gk, Qk)]
+           }, Gk)
+ ... (477 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L1192-L1193` → after: `L4860-L17387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4860-L17387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/159.js#L4860-L17387) · [Before (L1192-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/159.js#L1192-L1193)

```diff
-           Object.freeze(modules);
-           for (const EE in modules) Object.freeze(modules[EE]);
+         for (const Zk of (0, EH.creativeItemIds)()) {
+           var dk;
+           (0, EH.itemIsDisabled)(Zk, !0, !0, !1) || (0, EH.showOnlyInCreativeSearch)(Zk) || Jk((0, KH.f)(Zk), null !== (dk = (0, EH.creativeCategoryOf)(Zk)) && void 0 !== dk ? dk : "other")
+         }
+         for (const Zk of mk) Jk(Zk, "other");
+         return AH = {
+           key: hk,
+           items: Hk
+         }, Hk
+       }(null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.meta.excluded, null === kk || void 0 === kk ? void 0 : kk.meta.names)), [null === kk || void 0 === kk ? void 0 : kk.meta.extra, null === kk || void 0 === kk ? void 0 : kk.met … [truncated]
+         dk(""), jk((kk => kk + 1)), ck(kk)
+       }), [ck]), Xk = "browse" === Mk || "" !== Jk.trim();
+       return {
+         searched: Gk,
+         shown: hk,
+         searchFor: ck,
+ ... (12512 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160];
+ export const ids = [160, 163, 201];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   9548: (EE, mE, XE) => {
+   8050: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/160.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/160.js#L6)

```diff
-       c: () => uE
+       c: () => Qk.h,
+       f: () => hk,
+       i: () => Qk.o
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L8-L47` → after: `L10-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L10-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/160.js#L10-L58) · [Before (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/160.js#L8-L47)

```diff
-     const uE = {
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
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var Qk = Gk(8058);
+     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
+       strict: kk,
+       program: mk
+     })))))
+   },
+   43920: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       e: () => nk,
+       installListedShaderPack: () => Mk
+     });
+     var Qk = Gk(7872),
+       hk = Gk(8058),
+       ck = Gk(1439),
+       xk = Gk(10349),
+       Hk = Gk(8050),
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L49-L180` → after: `L60-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L60-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/160.js#L60-L411) · [Before (L49-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/160.js#L49-L180)

```diff
-       },
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
- ... (116 more removed lines; see GitHub link above)
+       }(kk);
+       if (null === Gk) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: xk,
+         keepCircleShadows: Jk
+       } = Gk;
+       if (!(0, Hk.i)(xk)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const dk = (0, hk.v)(Gk.files);
+       if ("string" === typeof dk) return console.error(`A listed shader pack breaks the pack rules: ${dk}`), {
+         kind: "failed",
+ ... (336 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 163, 201, 202, 206];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   10243: (EE, mE, XE) => {
+   8050: (kk, mk, Gk) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L6-L7)

```diff
-       e: () => lE,
-       g: () => UE
+       c: () => Qk.h,
+       f: () => hk,
+       i: () => Qk.o
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L9-L21` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L10-L14) · [Before (L9-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L9-L21)

```diff
-     var uE = XE(129);
-     const OE = "AW-16469618203",
-       pE = !(0, uE.isMobileApp)();
- 
-     function lE() {
-       pE && window.gtag("config", OE)
-     }
- 
-     function UE() {
-       pE && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
+     var Qk = Gk(8058);
+     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
+       strict: kk,
+       program: mk
+     })))))
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L23-L27` → after: `L16-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L16-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L16-L34) · [Before (L23-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L23-L27)

```diff
-   41715: (EE, mE, XE) => {
-     XE.d(mE, {
-       e: () => pE,
-       f: () => lE,
-       h: () => UE
+   10383: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       forgetOwnShaderPack: () => Ck,
+       forgetShaderPackActiveHint: () => wk,
+       isOtherApiVersion: () => Sk,
+       isShaderPackActive: () => Tk,
+       loadOwnShaderPack: () => qk,
+       pageShaderPackValidationVersion: () => uk,
+       reconcileStoredShaderPackHint: () => ak,
+       removeShaderPack: () => ik,
+       removeShaderPackIf: () => Ik,
+       replaceShaderPack: () => Rk,
+       restoreOwnShaderPack: () => pk,
+       saveShaderPack: () => gk,
+       shaderPackNeedsCheck: () => Dk,
+       storedPackOutcome: () => vk,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L29-L30` → after: `L36-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L36-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L36-L45) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L29-L30)

```diff
-     let uE = !1;
-     const OE = [];
+     var Qk = Gk(8058),
+       hk = Gk(8050),
+       ck = Gk(39),
+       xk = Gk(5878),
+       Hk = Gk(1062),
+       Jk = Gk(5844),
+       dk = Gk(10389),
+       Zk = Gk(10371);
+     const jk = "shaderPackOwn";
+     let Mk = null;
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L32-L33` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L47-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L47-L55) · [Before (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L32-L33)

```diff
-     function pE() {
-       return uE
+     function nk(kk, mk, Gk) {
+       return {
+         manifest: kk.manifest,
+         files: (0, Qk.x)(kk.files),
+         validation: mk,
+         ...Gk && {
+           listing: Gk
+         }
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L37-L40` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L59-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L59-L62) · [Before (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L37-L40)

```diff
-       if (uE === EE) return !1;
-       uE = EE;
-       for (const mE of OE) mE();
-       return !0
+       return Object.keys(kk.files).map((mk => ({
+         path: mk,
+         source: kk.files[mk]
+       })))
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L44` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L67-L68) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L44)

```diff
-       OE.push(EE)
+       const mk = Xk.then(kk);
+       return Xk = mk.catch((() => {})), mk
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L57-L64` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L71-L75) · [Before (L57-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L57-L64)

```diff
-     function lE(EE) {
-       OE++;
-       const mE = (0, uE.c)(),
-         XE = () => {
-           if (mE(), OE--, 0 === OE)
-             for (const EE of [...pE]) EE()
-         };
-       return EE.then(XE, XE), EE
+     function gk(kk, mk) {
+       return Uk((async () => {
+         const Gk = await Pk(kk, mk);
+         return Gk && void 0 === kk.preset && await ck.f.removeItem(jk), Gk
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L67-L68` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L78-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L78-L82) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L67-L68)

```diff
-     function UE() {
-       return OE > 0
+     function lk(kk, mk) {
+       return Uk((async () => {
+         const Gk = await (0, dk.g)(!0);
+         return !(null !== Gk && void 0 === Gk.preset && !await ck.f.setItem(jk, Gk)) && (null === kk ? (await Lk(), !0) : Pk(kk, mk))
+       }))
```

#### 12. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L72-L78` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L86-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L86-L89) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L72-L78)

```diff
-       return new Promise((mE => {
-         let XE = !1;
-         const uE = () => {
-             XE || (XE = !0, clearTimeout(lE), pE.delete(uE), setTimeout(mE, 0))
-           },
-           lE = setTimeout(uE, EE);
-         0 !== OE ? pE.add(uE) : uE()
+       return Uk((async () => {
+         var mk;
+         const Gk = null !== (mk = await ck.f.getItem(jk)) && void 0 !== mk ? mk : null;
+         return null !== Gk && await Pk(Gk, kk) ? (await ck.f.removeItem(jk), Gk) : null
```

#### 13. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L81-L89` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L92) · [Before (L81-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L81-L89)

```diff
-   },
-   41680: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => lE,
-       d: () => pE
-     });
-     const uE = 2;
- 
-     function OE(EE) {
+     async function qk() {
```

#### 14. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L91` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L94) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L91)

```diff
-       return !0 !== (null === EE || void 0 === EE ? void 0 : EE.saveData) && !/2g$/.test(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.effectiveType) && void 0 !== mE ? mE : "")
+       return null !== (kk = await ck.f.getItem(jk)) && void 0 !== kk ? kk : null
```

#### 15. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L95-L101` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L98-L100) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L95-L101)

```diff
-       return OE(navigator.connection)
-     }
- 
-     function lE(EE) {
-       return function(EE, mE, XE) {
-         return void 0 !== EE && OE(EE) && "cellular" !== EE.type && (XE || void 0 !== mE && mE > 0 && mE <= uE)
-       }(navigator.connection, navigator.hardwareConcurrency, EE)
+       return Uk((async () => {
+         await ck.f.removeItem(jk)
+       }))
```

#### 16. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L182-L195` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L103-L104) · [Before (L182-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L182-L195)

```diff
-     function aE(EE, mE) {
-       if (!EE.isError() || mE.direct || mE.review) return null;
-       const {
-         code: XE,
-         debugResult: uE
-       } = EE.asError(), {
-         zu: pE,
-         gameRefused: lE,
-         rematch: UE,
-         gameServerUnreachable: DE,
-         joinFailure: qE,
-         error: CE
-       } = uE;
-       return !0 === pE || !0 === lE || !0 === UE ? null : XE === OE.o.REQUEST_TO_MATCHMAKING ? (0, rE.b)(CE) && !mE.updateRejoin && !0 !== uE.serverWaitEnded ? "matchmake" : null : XE !== OE.o.CONNECT_TO_GAME_SERVER || void 0 === qE ? null : "refused" === qE.at ? qE.code === nE.e … [truncated]
+     function Rk(kk, mk, Gk) {
+       return Uk((async () => JSON.stringify(await (0, dk.g)()) === JSON.stringify(kk) && (null === mk ? (await Lk(), !0) : Pk(mk, Gk))))
```

#### 17. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L197-L237` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L106-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L106-L108) · [Before (L197-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L197-L237)

```diff
-     const tE = {
-       readFlag: () => (0, kE.m)(VE.d, {
-         timeoutMs: 2e3,
-         maxAgeMs: 3e4
-       }),
-       pageHidden: () => "hidden" === document.visibilityState,
-       route: WE.g,
-       reportFailure: YE.e,
-       reportOutcome: QE.w,
-       now: () => performance.now()
-     };
-     async function Em(EE, mE, XE) {
-       var uE;
-       let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tE;
-       const pE = await EE(!1),
-         lE = aE(pE, mE);
- ... (25 more removed lines; see GitHub link above)
+     async function Pk(kk, mk) {
+       const Gk = await ck.f.setItem(dk.d, kk);
+       return Gk && Ek(kk, mk), Gk
```

#### 18. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L239-L241` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L110-L111) · [Before (L239-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L239-L241)

```diff
- 
-     function mm(EE) {
-       null !== EE && WE.g.afterAliasJoinLeft(performance.now() - EE)
+     async function Lk() {
+       await ck.f.removeItem(dk.d), (0, Hk.g)(null)
```

#### 19. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L245-L248` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L115) · [Before (L245-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L245-L248)

```diff
-       return uE.d.errorWithCode("Left the game while it loaded", OE.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         zu: !0
-       })
+       return Uk(Lk)
```

#### 20. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L251-L256` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L118-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L118-L121) · [Before (L251-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L251-L256)

```diff
-     function um(EE, mE, XE, uE, OE) {
-       const pE = Om(EE);
-       !(0, TE.H)(pE) && (0, FE.e)() && fE.b.getLobbyKnownPlayers(XE, mE, pE).then((EE => {
-         !0 !== (null === uE || void 0 === uE ? void 0 : uE.aborted) && (0, FE.h)(EE.knownPlayers, OE)
-       })).catch((EE => {
-         console.warn("Couldn't read the lobby's friends and network players", EE), !0 !== (null === uE || void 0 === uE ? void 0 : uE.aborted) && (0, FE.h)([], OE)
+     function Ik(kk) {
+       return Uk((async () => {
+         const mk = await (0, dk.g)(!0);
+         return !(null === mk || !kk(mk)) && (await Lk(), !0)
```

#### 21. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L260-L261` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L125-L126) · [Before (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L260-L261)

```diff
-     function Om(EE) {
-       return EE instanceof yE.g ? EE.getLobbyName() : EE
+     function Tk(kk, mk) {
+       return "active" === vk(kk, mk).kind
```

#### 22. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L268-L312` → after: `L129-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L129-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L129-L159) · [Before (L268-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L268-L312)

```diff
-     function lm(EE, mE, XE, pE) {
-       let lE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         UE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : lE,
-         DE = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         qE = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, SE.n)();
-       const CE = performance.now();
-       return (0, GE.d)(async function(EE, mE, XE, pE) {
-         let lE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           UE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           DE = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           qE = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         if (!(0, TE.H)(EE) && !(EE instanceof yE.g) && EE.length > HE.B) return console.error("Invalid lobby ID:", EE), uE.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", OE.o.REQUEST_TO_MATCHMAKING, {
-           severity: "low"
-         });
-         let CE = (0, FE.b)(lE);
- ... (29 more removed lines; see GitHub link above)
+     function vk(kk, mk) {
+       var Gk;
+       if (null === kk) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, xk.i)(kk)) return {
+         kind: "active"
+       };
+       if (Sk(kk)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.ok) && (kk.validation.failedInGame || !kk.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L316-L319` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L163) · [Before (L316-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L316-L319)

```diff
-       const mE = KE.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(EE);
-       return mE.isError() ? uE.d.errorWithCode(mE.asError().message, OE.o.CONNECT_TO_GAME_SERVER, {
-         severity: "medium"
-       }) : uE.d.value(mE.getValue())
+       return !(0, hk.i)(kk.manifest.apiVersion)
```

#### 24. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L331-L354` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L166-L167) · [Before (L331-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L331-L354)

```diff
-     function Mm() {
-       return !1 !== Dm.d.get("canCustomiseChar")
-     }
-     let em = !1;
-     var Am = XE(7272),
-       Pm = XE(1580),
-       om = XE(962),
-       Jm = XE(41720),
-       Tm = XE(1718),
-       ym = XE(6560),
-       bm = XE(12882);
-     let Hm = !1;
- 
-     function hm() {
-       return {
-         joinStarted: lE.c,
- ... (8 more removed lines; see GitHub link above)
+     function uk(kk) {
+       return Mk ??= kk.bY((0, Zk.shaderPackTextures)()), Mk
```

#### 25. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L357-L360` → after: `L170-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L170-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L170-L172) · [Before (L357-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L357-L360)

```diff
-     function zm() {
-       (0, lE.c)() || (0, bm.loadWasmPlayAhead)().catch((EE => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", EE)
-       }))
+     function Dk(kk, mk) {
+       var Gk;
+       return (null === (Gk = kk.validation) || void 0 === Gk ? void 0 : Gk.headerVersion) !== uk(mk)
```

#### 26. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L364-L379` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L176-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L176-L178) · [Before (L364-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L364-L379)

```diff
-       (0, ym.b)(), Hm || (0, Jm.d)({
-         step: "skip",
-         reason: EE
-       })
-     }
- 
-     function Sm() {
-       (0, lE.c)() ? Qm("join_first"): (0, bm.importClientLoad)().then((async EE => {
-         if ((0, lE.c)()) return void Qm("join_first");
-         Hm = !0, (0, Tm.q)("prefetch");
-         const mE = EE.startLoadAheadOfJoin(hm());
-         (0, om.g)((() => {
-           (0, lE.c)() || EE.probeWebgl2AheadOfJoin()
-         })), await mE, (0, ym.b)(), (0, om.g)(zm)
-       }), (EE => {
-         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", EE), Qm("chunk_failed")
+       return Uk((async () => {
+         const mk = await (0, dk.g)(!0);
+         (null !== kk || null !== mk && null !== (0, xk.k)(mk)) && Ek(mk, kk)
```

#### 27. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L387-L389` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L183-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L183-L185) · [Before (L387-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L387-L389)

```diff
-       Rm.userContextManager.getCurrentUserContext().then((EE => {
-         EE.markTrafficCodeWanted()
-       }), (() => {}))
+       return Uk((async () => {
+         (0, Hk.g)(null)
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L394-L665` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L189) · [Before (L394-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L394-L665)

```diff
-       (fm ??= (0, kE.m)(VE.x).then((EE => !0 === EE), (() => !1)), fm).then((async XE => {
-         if (!XE || !mE()) return;
-         const uE = await (0, bm.loadWasmPlay)();
-         mE() && uE.loadGameAheadOfCode(EE, mE)
-       })).catch((() => {}))
-     }
- 
-     function gm() {
-       return Promise.all([XE.e(258), XE.e(261)]).then((() => XE(53938)))
-     }
- 
-     function Wm() {
-       return XE.e(258).then((() => XE(53942)))
-     }
-     async function xm() {
-       return await async function() {
- ... (256 more removed lines; see GitHub link above)
+       null !== kk && Tk(kk, mk) && !(0, Jk.shaderPackPresetTestStopsForcing)(kk) ? (0, Hk.g)(null !== (0, xk.k)(kk) ? "builtIn" : "active") : (0, Hk.g)(null)
```

#### 29. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L668` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L192) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L668)

```diff
-   9595: (EE, mE, XE) => {
+   10389: (kk, mk, Gk) => {
```

#### 30. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L673-L688` → after: `L197-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L197-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L197-L202) · [Before (L673-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L673-L688)

```diff
-     var uE = XE(9606),
-       OE = XE(51),
-       pE = XE(848),
-       lE = XE(1562),
-       UE = XE(2530),
-       DE = XE(9602),
-       qE = XE(2464);
-     const CE = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
-       IE = "gameServerRoute";
-     async function cE(EE) {
-       if (!EE.ok) {
-         const mE = await EE.text().catch((() => ""));
-         return 403 === EE.status && mE === uE.e ? "ipv6Refused" : "other"
-       }
-       const mE = await EE.json().catch((() => null));
-       return "object" === typeof mE && null !== mE && Number.isFinite(mE.version) ? "ours" : "other"
+     var Qk = Gk(39);
+     const hk = "shaderPack";
+     async function ck() {
+       var kk;
+       let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (kk = await Qk.f.getItem(hk, mk)) && void 0 !== kk ? kk : null
```

#### 31. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L858` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L205) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L858)

```diff
-   41697: (EE, mE, XE) => {
+   10371: (kk, mk, Gk) => {
```

#### 32. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L860-L863` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L207-L208) · [Before (L860-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L860-L863)

```diff
-       c: () => cE,
-       g: () => CE,
-       j: () => LE,
-       n: () => IE
+       b: () => xk,
+       shaderPackTextures: () => Hk
```

#### 33. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L865-L880` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L210-L212) · [Before (L865-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L865-L880)

```diff
-     var uE = XE(460),
-       OE = XE(1163),
-       pE = XE(1250),
-       lE = XE(51);
-     const UE = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       DE = "playSessionGameNameWithVariation",
-       qE = "wasMatchmakePlayer";
- 
-     function CE() {
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
-       (0, pE.f)(EE, UE)
-     }
+     var Qk = Gk(8058);
+     let hk = null,
+       ck = null;
```

#### 34. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L883` → after: `L215-L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L215-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L215-L222) · [Before (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L883)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).setItem(qE, !0)
+       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: mk,
+           textureNameToIndex: Gk,
+           textureAnimationData: ck
+         } = kk;
+         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+       })), ck
```

#### 35. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L887-L911` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L226-L227) · [Before (L887-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L887-L911)

```diff
-       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j;
-       return (0, pE.c)(EE, UE)
-     }
- 
-     function LE(EE) {
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lE.j;
-       const XE = (0, pE.c)(mE, UE),
-         CE = function(EE) {
-           const mE = EE.getItem(DE);
-           return "string" !== typeof mE ? null : mE
-         }(mE),
-         IE = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE.j).getItem(qE)
-         }(mE);
-       let cE;
-       return cE = null !== XE && null !== CE && (0, pE.d)(mE, UE) && function(EE, mE, XE) {
- ... (9 more removed lines; see GitHub link above)
+       if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
+       return hk
```

#### 36. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L914` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L230) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L914)

```diff
-   41689: (EE, mE, XE) => {
+   8058: (kk, mk, Gk) => {
```

#### 37. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L916-L917` → after: `L232-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L232-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L232-L241) · [Before (L916-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L916-L917)

```diff
-       d: () => zE,
-       e: () => QE
+       b: () => Hk,
+       f: () => xk,
+       h: () => Qk,
+       i: () => Xk,
+       m: () => jk,
+       o: () => hk,
+       s: () => ck,
+       v: () => dk,
+       x: () => Zk,
+       z: () => Mk
```

#### 38. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L919-L941` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L243) · [Before (L919-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L919-L941)

```diff
-     var uE = XE(769),
-       OE = XE(170),
-       pE = XE(1056),
-       lE = XE(5584),
-       UE = XE(765),
-       DE = XE(3906),
-       qE = XE(460),
-       CE = XE(775),
-       IE = XE(2501),
-       cE = XE(1669),
-       LE = XE(6991),
-       ME = XE(129),
-       eE = XE(848),
-       AE = XE(2391),
-       PE = XE(799),
-       oE = XE(41697),
- ... (7 more removed lines; see GitHub link above)
+     const Qk = 5;
```

#### 39. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L943-L945` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L245-L246) · [Before (L943-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L943-L945)

```diff
-     function zE() {
-       var EE, mE;
-       return [...null !== (EE = navigator.languages) && void 0 !== EE ? EE : [null !== (mE = navigator.language) && void 0 !== mE ? mE : "none"], "En-Gb"]
+     function hk(kk) {
+       return kk === Qk
```

#### 40. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L948-L1001` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L249-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L249-L250) · [Before (L948-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L948-L1001)

```diff
-     function QE(EE, mE, XE, QE, SE) {
-       const iE = (0, uE.k)(mE) ? (0, uE.u)(mE) : null,
-         sE = EE.isLoggedIn() && void 0 !== (0, OE.e)(pE.q, eE.siteUsed) ? (0, bE.g)() : null,
-         {
-           review: RE
-         } = (0, hE.d)(),
-         BE = {
-           cookies: (0, AE.getAllCookiesForGameNameWithVariation)(mE),
-           isMobile: (0, ME.isMobile)(),
-           isUsingCustomGameTexturePack: null !== iE && SE(iE),
-           generalCookies: {
-             joinDiscord: !!JE.f.getItem("DiscordPressed"),
-             newGo: LE.b,
-             ...(0, yE.h)(EE.getMetricsCookies()),
-             trafficCode: QE,
-             compliance: ME.compliance,
- ... (38 more removed lines; see GitHub link above)
+     function ck(kk) {
+       return [...kk.features]
```

#### 41. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1003-L1008` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L252-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L252-L254) · [Before (L1003-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1003-L1008)

```diff
-   },
-   41720: (EE, mE, XE) => {
-     XE.d(mE, {
-       d: () => OE
-     });
-     var uE = XE(1663);
+     const xk = 262144,
+       Hk = 256,
+       Jk = 256;
```

#### 42. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1011-L1023` → after: `L257-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L257-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L257-L281) · [Before (L1011-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1011-L1023)

```diff
-       const mE = Math.round(performance.now());
-       if ("finish" === EE.step) {
-         const {
-           tookMs: XE,
-           ...OE
-         } = EE;
-         (0, uE.logClientMeasurement)("wasm_load_ahead", {
-           ms: mE,
-           took: Math.round(XE)
-         }, OE)
-       } else(0, uE.logClientMeasurement)("wasm_load_ahead", {
-         ms: mE
-       }, EE)
+       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
+       const mk = [];
+       for (const [Gk, Qk] of Object.entries(kk)) {
+         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         mk.push({
+           path: Gk,
+           source: Qk
+         })
+       }
+       return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
+         function(kk) {
+           if (0 === kk.length) return "The pack has no .wgsl files.";
+           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           const mk = new Set;
+           for (const {
+               path: Gk
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1037` → after: `L285-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L285-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L285-L287) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1037)

```diff
-       return `${uE}${EE}`
+       const mk = {};
+       for (const Gk of kk) mk[Gk.path] = Gk.source;
+       return mk
```

#### 44. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1040-L1041` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L290-L291) · [Before (L1040-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1040-L1041)

```diff
-     function pE(EE) {
-       return EE.slice(uE.length)
+     function jk(kk, mk) {
+       return kk < mk ? -1 : kk > mk ? 1 : 0
```

#### 45. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1045` → after: `L295-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L295-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L295-L301) · [Before (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1045)

```diff
-       return EE.startsWith(OE("game-server-"))
+       const mk = new TextEncoder;
+       let Gk = 0;
+       for (const {
+           source: Qk
+         }
+         of kk) Gk += mk.encode(Qk).byteLength;
+       return Gk
```

#### 46. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1049` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L305-L308) · [Before (L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1049)

```diff
-       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(EE)
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 47. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1051-L1057` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L310) · [Before (L1051-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1051-L1057)

```diff
-     const DE = "ipv6_unsupported"
-   },
-   41713: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => OE
-     });
-     var uE = XE(148);
+     const ek = /^(.*)\[rot\[([1-4])$/;
```

#### 48. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L1059-L1061` → after: `L312-L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L312-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/161.js#L312-L409) · [Before (L1059-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/161.js#L1059-L1061)

```diff
-     function OE(EE) {
-       var mE, XE;
-       return null !== (mE = null === (XE = (0, uE.s)(EE)) || void 0 === XE ? void 0 : XE.defaultListedVariation) && void 0 !== mE ? mE : EE
+     function Xk(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const Qk = new Map;
+       mk.forEach(((kk, mk) => {
+         let {
+           numAnimStates: Gk,
+           animStartIdx: hk
+         } = kk;
+         for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
+       }));
+       const hk = Object.entries(kk),
+         ck = new Map;
+       for (const [Xk, Uk] of hk) {
+         const kk = ek.exec(Xk);
+         "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
+       }
+ ... (82 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162];
+ export const ids = [162, 163, 201];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/162.js#L4-L165) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   9602: (EE, mE, XE) => {
+   8050: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       c: () => Qk.h,
+       f: () => hk,
+       i: () => Qk.o
+     });
+     var Qk = Gk(8058);
+     const hk = [!1, !0].flatMap((kk => ["terrain", "liquid", "model", "sky"].map((mk => ({
+       strict: kk,
+       program: mk
+     })))))
+   },
+   42072: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       ShaderPackPage: () => nk,
+       harnessShaderPackMode: () => gk,
+ ... (146 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L7-L39` → after: `L168-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L168-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/162.js#L168-L347) · [Before (L7-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/162.js#L7-L39)

```diff
-       d: () => OE,
-       f: () => pE
-     });
-     var uE = XE(1168);
-     class OE extends Error {
-       constructor(EE) {
-         super("The game server didn't answer in time"), this.leg = EE, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const pE = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
- ... (17 more removed lines; see GitHub link above)
+       shaderPackTextures: () => Hk
+     });
+     var Qk = Gk(8058);
+     let hk = null,
+       ck = null;
+ 
+     function xk() {
+       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: mk,
+           textureNameToIndex: Gk,
+           textureAnimationData: ck
+         } = kk;
+         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+       })), ck
+     }
+ ... (164 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L41-L110` → after: `L349-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L349-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/162.js#L349-L355) · [Before (L41-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/162.js#L41-L110)

```diff
-         }))
-       }
-     };
-     class lE {
-       constructor(EE) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new uE.b(45e3, EE), this.slow = new uE.b(8e3, (() => {
-           this.countedSlow = !0, pE.add()
-         }))
-       }
-       restart() {
-         pE.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
-       }
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
-       }
-       answered() {
- ... (54 more removed lines; see GitHub link above)
+         } else Mk.set(Gk, Xk + 1)
+       }
+       for (const ek of Mk.keys()) nk.delete(ek);
+       for (const [ek, Xk] of Gk) {
+         const kk = Mk.get(Xk);
+         void 0 === kk || Mk.has(ek) || (Mk.set(ek, kk), nk.delete(ek))
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L112-L333` → after: `L357-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L357-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/162.js#L357-L364) · [Before (L112-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/162.js#L112-L333)

```diff
-         horizontal: XE,
-         vertical: OE
-       }
-     }
- 
-     function IE(EE) {
-       return EE - Math.floor(EE / 6)
-     }
- 
-     function cE(EE, mE) {
-       const XE = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && mE >= 2 && EE >= 2.5,
-         uE = Math.max(EE, mE);
-       let OE = 0;
-       for (let pE = -uE; pE <= uE; pE++)
-         for (let lE = -uE; lE <= uE; lE++)
-           for (let UE = -uE; UE <= uE; UE++) LE(EE, mE, pE, XE && 1 === Math.abs(lE) ? 0 : lE, UE) && OE++;
- ... (206 more removed lines; see GitHub link above)
+         named: [...Mk].sort(((kk, mk) => {
+           let [Gk] = kk, [Qk] = mk;
+           return Gk < Qk ? -1 : Gk > Qk ? 1 : 0
+         })).map((kk => {
+           let [mk, Gk] = kk;
+           return {
+             name: mk,
+             id: Gk
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L335-L416` → after: `L366-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L366-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/162.js#L366-L369) · [Before (L335-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/162.js#L335-L416)

```diff
-           of this.workers.values()) lE += uE.reservesRefused, UE += uE.allocationsRefused;
-         return {
-           wasmMainMiB: Number((0, uE.h)(this.memory.memoryBytes())),
-           wasmWorkersMiB: Number((0, uE.h)(this.workersMemoryBytes())),
-           peakStoredChunks: this.peakStoredChunks,
-           refusedReserves: lE,
-           refusedAllocations: UE,
-           sheds: this.sheds,
-           ...null === (pE = this.footprint) || void 0 === pE ? void 0 : pE.snapshot()
-         }
-       }
-       workersMemoryBytes() {
-         let EE = 0;
-         for (const {
-             stats: mE,
-             gone: XE
- ... (66 more removed lines; see GitHub link above)
+         })),
+         aliases: [...nk.values()],
+         layers: jk
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163];
+ export const ids = [163, 201];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L4-L6)

```diff
-   42596: (EE, mE, XE) => {
-     XE.r(mE), XE.d(mE, {
-       getShaderKitDownloads: () => CE
+   10371: (kk, mk, Gk) => {
+     Gk.d(mk, {
+       b: () => xk,
+       shaderPackTextures: () => Hk
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L9` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L9-L11) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L8-L9)

```diff
-     var uE = XE(9608);
-     const OE = "low high ultra".split(" ");
+     var Qk = Gk(8058);
+     let hk = null,
+       ck = null;
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L11-L21` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L13-L21) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L11-L21)

```diff
-     function pE(EE, mE) {
-       var XE, uE;
-       const OE = null !== (XE = null === (uE = /^\/\/ ?(.*)$/m.exec(mE)) || void 0 === uE ? void 0 : uE[1]) && void 0 !== XE ? XE : "";
-       return {
-         name: EE,
-         fileName: EE,
-         detail: /^[^.]*\.?/.exec(OE)[0],
-         blob: () => new Blob([mE], {
-           type: "text/plain"
-         })
-       }
+     function xk() {
+       return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: mk,
+           textureNameToIndex: Gk,
+           textureAnimationData: ck
+         } = kk;
+         return hk ??= (0, Qk.i)(Gk, ck, mk), hk
+       })), ck
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L25-L26` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L45) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L25-L26)

```diff
-       const mE = OE.indexOf(EE.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === mE ? OE.length : mE
+       return kk === Qk
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L29-L30` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L48-L49) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L29-L30)

```diff
-     function UE(EE, mE) {
-       return EE.name.localeCompare(mE.name)
+     function ck(kk) {
+       return [...kk.features]
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L34-L45` → after: `L56-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L56-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L56-L63) · [Before (L34-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L34-L45)

```diff
-       const mE = new Map,
-         XE = [];
-       for (const [uE, lE] of EE) {
-         var OE;
-         const EE = uE.indexOf("/");
-         if (-1 === EE) {
-           uE.endsWith(".wgsl") && XE.push(pE(uE, lE));
-           continue
-         }
-         const UE = uE.slice(0, EE),
-           DE = null !== (OE = mE.get(UE)) && void 0 !== OE ? OE : new Map;
-         DE.set(uE.slice(EE + 1), lE), mE.set(UE, DE)
+       if ("object" !== typeof kk || null === kk || Array.isArray(kk)) return "The pack has no files.";
+       const mk = [];
+       for (const [Gk, Qk] of Object.entries(kk)) {
+         if ("string" !== typeof Qk) return `${Gk} isn't text.`;
+         mk.push({
+           path: Gk,
+           source: Qk
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L47-L67` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L65-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L65-L71) · [Before (L47-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L47-L67)

```diff
-       const DE = [...mE].map((EE => {
-           let [mE, XE] = EE;
-           return function(EE, mE) {
-             var XE;
-             const OE = mE.get("pack.json");
-             return {
-               name: OE && null !== (XE = JSON.parse(OE).name) && void 0 !== XE ? XE : EE,
-               fileName: `${EE}.zip`,
-               detail: [...mE.keys()].join(", "),
-               blob: () => {
-                 const XE = (0, uE.e)([...mE].map((mE => {
-                   let [XE, uE] = mE;
-                   return {
-                     name: `${EE}/${XE}`,
-                     text: uE
-                   }
- ... (5 more removed lines; see GitHub link above)
+       return mk.sort(((kk, mk) => jk(kk.path, mk.path))),
+         function(kk) {
+           if (0 === kk.length) return "The pack has no .wgsl files.";
+           if (kk.length > Hk) return `The pack has more than ${Hk} .wgsl files.`;
+           const mk = new Set;
+           for (const {
+               path: Gk
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L69-L77` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L73-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L73-L80) · [Before (L69-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L69-L77)

```diff
-           }(mE, XE)
-         })),
-         qE = EE => /^preset_/.test(EE.fileName),
-         CE = EE => Number(/^default\.zip$/.test(EE.fileName));
-       return {
-         packs: DE.filter((EE => !qE(EE))).sort(((EE, mE) => CE(mE) - CE(EE) || UE(EE, mE))),
-         presets: DE.filter(qE).sort(((EE, mE) => lE(EE) - lE(mE) || UE(EE, mE))),
-         apiFiles: XE
-       }
+             of kk) {
+             const kk = nk(Gk);
+             if (null !== kk) return kk;
+             if (mk.has(Gk)) return `The pack has two files at ${Gk}.`;
+             mk.add(Gk)
+           }
+           return Mk(kk) > xk ? `The pack's .wgsl files are over ${xk/1024} KB in total.` : null
+         }(mk) ?? mk
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L81-L82` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L83-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L83-L86) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L81-L82)

```diff
-     function CE() {
-       return DE(new Map(qE.keys().filter((EE => EE.startsWith("./"))).sort().map((EE => [EE.slice(2), qE(EE)]))))
+     function Zk(kk) {
+       const mk = {};
+       for (const Gk of kk) mk[Gk.path] = Gk.source;
+       return mk
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L97-L100` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L89-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L89-L90) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L97-L100)

```diff
-     function OE(EE) {
-       let mE = 4294967295;
-       for (const XE of EE) mE = uE[255 & (mE ^ XE)] ^ mE >>> 8;
-       return (4294967295 ^ mE) >>> 0
+     function jk(kk, mk) {
+       return kk < mk ? -1 : kk > mk ? 1 : 0
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L104-L126` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L94) · [Before (L104-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L104-L126)

```diff
-       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const XE = new TextEncoder,
-         uE = {
-           time: (pE = mE).getHours() << 11 | pE.getMinutes() << 5 | Math.floor(pE.getSeconds() / 2),
-           date: Math.max(1980, pE.getFullYear()) - 1980 << 9 | pE.getMonth() + 1 << 5 | pE.getDate()
-         };
-       var pE;
-       const lE = [],
-         UE = [];
-       let DE = 0;
-       for (const LE of EE) {
-         const EE = XE.encode(LE.name),
-           mE = XE.encode(LE.text),
-           pE = OE(mE),
-           qE = new DataView(new ArrayBuffer(30));
-         qE.setUint32(0, 67324752, !0), qE.setUint16(4, 20, !0), qE.setUint16(6, 2048, !0), qE.setUint16(8, 0, !0), qE.setUint16(10, uE.time, !0), qE.setUint16(12, uE.date, !0), qE.setUint32(14, pE, !0), qE.setUint32(18, mE.length, !0), qE.setUint32(22, mE.length, !0), qE.setUint1 … [truncated]
- ... (7 more removed lines; see GitHub link above)
+       const mk = new TextEncoder;
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L128` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L96-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L96-L99) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L128)

```diff
-       for (const OE of [...lE, ...UE, new Uint8Array(CE.buffer)]) IE.set(OE, cE), cE += OE.length;
+       for (const {
+           source: Qk
+         }
+         of kk) Gk += mk.encode(Qk).byteLength;
```

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L184-L185` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L104-L107) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L184-L185)

```diff
-       var mE = pE(EE);
-       return XE(mE)
+       if (!kk.toLowerCase().endsWith(".wgsl")) return `${kk} isn't a .wgsl file.`;
+       if (kk.length > Jk) return `A file path is over ${Jk} characters.`;
+       if (kk.includes("\\") || /[\u0000-\u001f]/.test(kk)) return `${kk} isn't a valid file path.`;
+       return kk.split("/").some((kk => "" === kk || "." === kk || ".." === kk)) ? `${kk} isn't a valid file path.` : null
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L188-L191` → after: `L111-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L111-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/163.js#L111-L207) · [Before (L188-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/163.js#L188-L191)

```diff
-     function pE(EE) {
-       if (!XE.o(uE, EE)) {
-         var mE = new Error("Cannot find module '" + EE + "'");
-         throw mE.code = "MODULE_NOT_FOUND", mE
+     function Xk(kk, mk) {
+       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const Qk = new Map;
+       mk.forEach(((kk, mk) => {
+         let {
+           numAnimStates: Gk,
+           animStartIdx: hk
+         } = kk;
+         for (let ck = 1; ck < Gk; ck++) Qk.set(hk + ck - 1, mk)
+       }));
+       const hk = Object.entries(kk),
+         ck = new Map;
+       for (const [Xk, Uk] of hk) {
+         const kk = ek.exec(Xk);
+         "1" === kk?.[2] && ck.set(kk[1], Uk + 1)
+       }
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L6` → after: `L5-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L5-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L5-L316) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L4-L6)

```diff
-   13094: (EE, mE, XE) => {
-     XE.d(mE, {
-       c: () => TE
+   9510: (kk, mk, Gk) => {
+     Gk.r(mk), Gk.d(mk, {
+       Graph: () => tk,
+       debug: () => uG,
+       default: () => aG,
+       graphlib: () => ck,
+       layout: () => XG,
+       util: () => DG,
+       version: () => xm
+     });
+     var Qk = Object.defineProperty,
+       hk = (kk, mk, Gk) => ((kk, mk, Gk) => mk in kk ? Qk(kk, mk, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Gk
+ ... (296 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L8-L24` → after: `L318-L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L318-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L318-L1201) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L8-L24)

```diff
-     var uE = XE(1607),
-       OE = XE(1383),
-       pE = XE(1392),
-       lE = XE.n(pE),
-       UE = XE(86),
-       DE = XE(2032),
-       qE = XE(4976),
-       CE = XE(1530),
-       IE = XE(4019),
-       cE = XE(2001),
-       LE = XE(4915),
-       ME = XE(4623),
-       eE = XE(5044),
-       AE = XE(1441),
-       PE = XE(1412);
-     const oE = 15e3,
- ... (1 more removed lines; see GitHub link above)
+     var gk = {};
+     Hk(gk, {
+       CycleException: () => Sk,
+       bellmanFord: () => pk,
+       components: () => qk,
+       dijkstra: () => Pk,
+       dijkstraAll: () => Lk,
+       findCycles: () => Ik,
+       floydWarshall: () => vk,
+       isAcyclic: () => Dk,
+       postorder: () => Yk,
+       preorder: () => Ok,
+       prim: () => Kk,
+       shortestPaths: () => bk,
+       tarjan: () => ik,
+       topsort: () => uk
+ ... (868 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L26-L42` → after: `L1203-L1208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1203-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1203-L1208) · [Before (L26-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L26-L42)

```diff
-     function TE(EE) {
-       var mE;
-       let {
-         eventName: XE,
-         inPlace: pE = !1,
-         children: TE
-       } = EE;
-       const {
-         t: bE
-       } = (0, CE.F)(), HE = OE.g[XE], [hE, jE] = (0, UE.useState)((() => Date.now() >= HE.endsAt.getTime())), [zE, QE] = (0, UE.useState)("overall"), SE = function(EE, mE) {
-         const {
-           userContext: XE,
-           isUserContextUpdating: uE
-         } = (0, AE.d)(), OE = `${EE}:${mE}`, [pE, lE] = (0, UE.useState)({
-           requestKey: OE,
-           leaderboard: {
- ... (1 more removed lines; see GitHub link above)
+           function Qk(hk) {
+             let ck = Gk;
+             kk.children(hk).forEach(Qk), mk[hk] = {
+               low: ck,
+               lim: Gk++
+             }
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L44-L67` → after: `L1210-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1210-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1210-L1232) · [Before (L44-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L44-L67)

```diff
-         });
-         return (0, UE.useEffect)((() => {
-           if (uE) return;
-           let pE, UE = !1;
-           const qE = async () => {
-             if ("visible" === document.visibilityState) try {
-               const uE = await DE.b.getGameEventLeaderboard(XE, {
-                 event: EE,
-                 scope: mE
-               });
-               UE || lE({
-                 requestKey: OE,
-                 leaderboard: {
-                   status: "loaded",
-                   leaderboard: uE
-                 }
- ... (8 more removed lines; see GitHub link above)
+           return kk.children(hm).forEach(Qk), mk
+         }(kk),
+         Gk = kk.graph();
+       if (!Array.isArray(Gk.dummyChains)) return;
+       Gk.dummyChains.forEach((Gk => {
+         let Qk = kk.node(Gk),
+           hk = Qk.edgeObj,
+           ck = function(kk, mk, Gk, Qk) {
+             let hk, ck = [],
+               xk = [],
+               Hk = Math.min(mk[Gk].low, mk[Qk].low),
+               Jk = Math.max(mk[Gk].lim, mk[Qk].lim);
+             hk = Gk;
+             do {
+               hk = kk.parent(hk), ck.push(hk)
+             } while (hk && (mk[hk].low > Hk || Jk > mk[hk].lim));
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L69-L72` → after: `L1234-L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1234-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1234-L1244) · [Before (L69-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L69-L72)

```diff
-             UE || (pE = setTimeout(qE, oE))
-           };
-           return qE(), () => {
-             UE = !0, clearTimeout(pE)
+           }(kk, mk, hk.v, hk.w),
+           xk = ck.path,
+           Hk = ck.lca,
+           Jk = 0,
+           dk = xk[Jk],
+           Zk = !0;
+         for (; Gk !== hk.w;) {
+           if (Qk = kk.node(Gk), Zk) {
+             for (;
+               (dk = xk[Jk]) !== Hk && kk.node(dk).maxRank < Qk.rank;) Jk++;
+             dk === Hk && (Zk = !1)
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L74-L94` → after: `L1246-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1246-L1248) · [Before (L74-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L74-L94)

```diff
-         }), [EE, mE, OE, XE, uE]), pE.requestKey === OE ? pE.leaderboard : {
-           status: "loading"
-         }
-       }(XE, zE), iE = function(EE) {
-         const mE = (0, UE.useRef)(null),
-           XE = (0, UE.useRef)(0),
-           uE = (0, UE.useRef)(),
-           [OE, pE] = (0, UE.useState)({});
-         return (0, UE.useEffect)((() => {
-           const OE = null === EE || void 0 === EE ? void 0 : EE.entries;
-           if (!OE) return;
-           const lE = new Map(OE.map((EE => [EE.player.name, EE.value]))),
-             UE = mE.current;
-           if (mE.current = lE, null === UE) return;
-           const DE = {};
-           for (const [EE, mE] of lE) {
- ... (5 more removed lines; see GitHub link above)
+           if (!Zk) {
+             for (; Jk < xk.length - 1 && kk.node(xk[Jk + 1]).minRank <= Qk.rank;) Jk++;
+             dk = xk[Jk]
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L96-L243` → after: `L1250-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1250-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1250-L1253) · [Before (L96-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L96-L243)

```diff
-           0 !== Object.keys(DE).length && (pE(DE), clearTimeout(uE.current), uE.current = setTimeout((() => {
-             pE({})
-           }), JE))
-         }), [EE]), (0, UE.useEffect)((() => () => {
-           clearTimeout(uE.current)
-         }), []), OE
-       }("loaded" === SE.status ? SE.leaderboard : null), sE = function(EE) {
-         const [mE, XE] = (0, UE.useState)(null), uE = "loaded" === EE.status ? EE.leaderboard.goalProgress : void 0;
-         return (0, UE.useEffect)((() => {
-           uE && XE(uE)
-         }), [uE]), mE
-       }(SE), RE = IE.h[`profileEffect_${HE.prizePack}`], BE = RE ? null : (0, qE.c)(HE.prizePack);
-       if (hE) return null;
-       const fE = "loaded" === SE.status ? SE.leaderboard : null,
-         KE = null !== (mE = null === fE || void 0 === fE ? void 0 : fE.entries) && void 0 !== mE ? mE : null,
-         gE = null !== fE && void 0 !== fE && fE.own && null !== KE && !KE.some((EE => EE.isOwn)) ? fE.own : null;
- ... (132 more removed lines; see GitHub link above)
+           void 0 !== dk && kk.setParent(Gk, dk), Gk = kk.successors(Gk)[0]
+         }
+       }))
+     };
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L246-L329` → after: `L1256-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1256-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1256-L1258) · [Before (L246-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L246-L329)

```diff
-       let {
-         event: mE,
-         progress: XE
-       } = EE;
-       const {
-         t: uE
-       } = (0, CE.F)(), OE = null !== XE && mE.prizeGoals.some(((EE, mE) => XE[mE] >= EE.target));
-       let pE = 1 === mE.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return OE && (pE = "gameEvents:prizeEarned"), (0, PE.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, PE.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: uE(pE)
-         }), (0, PE.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: mE.prizeGoals.map(((EE, mE) => {
- ... (68 more removed lines; see GitHub link above)
+       let mk = Bk(kk, "root", {}, "_root"),
+         Gk = function(kk) {
+           let mk = {};
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L331-L346` → after: `L1260-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1260-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1260-L1262) · [Before (L331-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L331-L346)

```diff
-     function WE(EE) {
-       let {
-         gameNameWithVariation: mE
-       } = EE;
-       const XE = (0, iE.I)(mE),
-         [uE, OE] = (0, PE.useState)(null);
-       if ((0, PE.useEffect)((() => {
-           if (!XE) return;
-           let EE = !0;
-           return Promise.all([(0, sE.j)(XE), (0, BE.f)()]).then((mE => {
-             let [XE] = mE;
-             EE && OE(XE)
-           })).catch((EE => {
-             console.error(`Failed to load the page copy for ${XE.name}`, EE)
-           })), () => {
-             EE = !1
+           function Gk(Qk, hk) {
+             let ck = kk.children(Qk);
+             ck && ck.length && ck.forEach((kk => Gk(kk, hk + 1))), mk[Qk] = hk
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L348-L424` → after: `L1264-L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1264-L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1264-L1303) · [Before (L348-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L348-L424)

```diff
-         }), [XE]), !XE || !uE || uE.name !== XE.name) return null;
-       const pE = (0, sE.g)(uE),
-         lE = new Set((0, RE.d)((0, fE.p)()).map((EE => (0, iE.x)(EE)))),
-         UE = uE.similarGames.filter((EE => lE.has((0, iE.x)(EE))));
-       return (0, gE.jsx)("div", {
-         className: "GamePageContent",
-         children: (0, gE.jsxs)("div", {
-           className: "GamePageContentColumns",
-           children: [(0, gE.jsxs)("section", {
-             className: "GamePageContentSection",
-             children: [(0, gE.jsx)("h2", {
-               children: pE.whatIs
-             }), uE.whatIs.map((EE => (0, gE.jsx)("p", {
-               children: EE
-             }, EE)))]
-           }), (0, gE.jsxs)("section", {
- ... (61 more removed lines; see GitHub link above)
+           return kk.children(hm).forEach((kk => Gk(kk, 1))), mk
+         }(kk),
+         Qk = Object.values(Gk),
+         hk = yk(Math.max, Qk) - 1,
+         ck = 2 * hk + 1;
+       kk.graph().nestingRoot = mk, kk.edges().forEach((mk => kk.edge(mk).minlen *= ck));
+       let xk = function(kk) {
+         return kk.edges().reduce(((mk, Gk) => mk + kk.edge(Gk).weight), 0)
+       }(kk) + 1;
+       kk.children(hm).forEach((Qk => {
+         tm(kk, mk, ck, xk, hk, Gk, Qk)
+       })), kk.graph().nodeRankFactor = ck
+     }
+ 
+     function tm(kk, mk, Gk, Qk, hk, ck, xk) {
+       var Hk;
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L428-L457` → after: `L1310-L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1310-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1310-L1319) · [Before (L428-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L428-L457)

```diff
-     var xE = XE(2001),
-       NE = XE(1897),
-       FE = XE(129),
-       wE = XE(2032),
-       GE = XE(1448),
-       vE = XE(7216),
-       nE = XE(2251),
-       VE = XE(2059),
-       YE = XE(2050),
-       kE = XE(2158),
-       rE = XE(1396),
-       ZE = XE(1850),
-       dE = XE(3054),
-       aE = XE(4915),
-       tE = XE(780),
-       Em = XE(769),
- ... (14 more removed lines; see GitHub link above)
+     var Bm = function(kk) {
+       kk.children(hm).forEach((function mk(Gk) {
+         let Qk = kk.children(Gk),
+           hk = kk.node(Gk);
+         if (Qk.length && Qk.forEach(mk), hk && Object.hasOwn(hk, "minRank")) {
+           hk.borderLeft = [], hk.borderRight = [];
+           for (let mk = hk.minRank, Qk = hk.maxRank + 1; mk < Qk; ++mk) Nm(kk, "borderLeft", "_bl", Gk, hk, mk), Nm(kk, "borderRight", "_br", Gk, hk, mk)
+         }
+       }))
+     };
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L459-L480` → after: `L1321-L1331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1321-L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1321-L1331) · [Before (L459-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L459-L480)

```diff
-     function em(EE) {
-       let {
-         preview: mE,
-         isBroken: XE
-       } = EE;
-       const uE = null === mE ? null : (0, lE.e)(mE, "small"),
-         OE = (0, pE.g)(null !== uE && void 0 !== uE ? uE : lE.p);
-       return null === mE ? (0, gE.jsx)("div", {
-         className: eE()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: XE
-         }),
-         children: (0, gE.jsx)(NE.d, {
-           name: XE ? "triangle-exclamation" : "star"
-         })
-       }) : (0, gE.jsx)("div", {
-         className: eE()("FeaturedGamesPopupSlotThumbnail", DE.k),
- ... (6 more removed lines; see GitHub link above)
+     function Nm(kk, mk, Gk, Qk, hk, ck) {
+       let xk = {
+           width: 0,
+           height: 0,
+           rank: ck,
+           borderType: mk
+         },
+         Hk = hk[mk][ck - 1],
+         Jk = Bk(kk, "border", xk, Gk);
+       hk[mk][ck] = Jk, kk.setParent(Jk, Qk), Hk && kk.setEdge(Hk, Jk, {
+         weight: 1
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L485-L495` → after: `L1336-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R1336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/f7158aed52f0e0f15c61c55cd03cbba4ed87d756...build/bloxd.io/n07lhx.7a0e17e6#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L1336-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/164.js#L1336-L1342) · [Before (L485-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/f7158aed52f0e0f15c61c55cd03cbba4ed87d756/bundles/bloxd.io/chunks/js/164.js#L485-L495)

```diff
-       let {
-         schematicId: mE,
-         gameName: XE
-       } = EE;
-       const {
-         userContext: uE
-       } = (0, bE.d)(), pE = (0, Lm.c)(), [lE, UE] = (0, PE.useState)(null), [DE, qE] = (0, PE.useState)(null), [CE, IE] = (0, PE.useState)(!1), cE = (0, PE.useCallback)((() => {
-         qE(null), wE.b.getFeaturedGames(uE).then((EE => {
-           pE.current && UE(EE.slots)
-         })).catch((EE => {
-           console.error("Failed to get featured games", EE), pE.current && qE("Failed to load featured games")
+       var mk;
+       let Gk = null == (mk = kk.graph().rankdir) ? void 0 : mk.toLowerCase();
+       ("bt" === Gk || "rl" === Gk) && function(kk) {
+         kk.nodes().forEach((mk => Am(kk.node(mk)))), kk.edges().forEach((mk => {
+           var Gk;
+           let Qk = kk.edge(mk);
+           null == (Gk = Qk.points) || Gk.forEach(Am), Object.hasOwn(Qk, "y") && Am(Qk)
```
