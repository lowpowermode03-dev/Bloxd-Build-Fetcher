# Changed — Bundle Modifications Report (Part 035 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `35 / 199` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (137 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 133. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31798-L31805` → after: `L2086-L2090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2086-L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L2086-L2090) · [Before (L31798-L31805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31798-L31805)

```diff
-   },
-   43470: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => aI,
-       c: () => KI,
-       f: () => AI,
-       j: () => XI
-     });
+     const tF = {
+       play: "M7 4v16l13-8z",
+       pause: "M6 4h4v16H6zm8 0h4v16h-4z",
+       fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
+     };
```

#### 134. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31807-L31830` → after: `L2092-L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2092-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L2092-L2105) · [Before (L31807-L31830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31807-L31830)

```diff
-     function AI(II, LI, eI, AI, XI, aI) {
-       function KI(II) {
-         if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
-         return II
-       }
-       for (var SI, fI = AI.kind, GI = "getter" === fI ? "get" : "setter" === fI ? "set" : "value", uI = !LI && II ? AI.static ? II : II.prototype : null, yI = LI || (uI ? Object.getOwnPropertyDescriptor(uI, AI.name) : {}), TI = !1, HI = eI.length - 1; HI >= 0; HI--) {
-         var vI = {};
-         for (var cI in AI) vI[cI] = "access" === cI ? {} : AI[cI];
-         for (var cI in AI.access) vI.access[cI] = AI.access[cI];
-         vI.addInitializer = function(II) {
-           if (TI) throw new TypeError("Cannot add initializers after decoration has completed");
-           aI.push(KI(II || null))
-         };
-         var JI = (0, eI[HI])("accessor" === fI ? {
-           get: yI.get,
-           set: yI.set
- ... (8 more removed lines; see GitHub link above)
+     function qF(VV) {
+       let {
+         label: GV,
+         onClick: FV,
+         children: kV
+       } = VV;
+       return (0, eV.jsx)("button", {
+         type: "button",
+         className: "brv-button",
+         title: GV,
+         "aria-label": GV,
+         onClick: FV,
+         children: kV
+       })
```

#### 135. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31833-L31835` → after: `L2108-L2536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2108-L2536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L2108-L2536) · [Before (L31833-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31833-L31835)

```diff
-     function XI(II, LI, eI) {
-       for (var AI = arguments.length > 2, XI = 0; XI < LI.length; XI++) eI = AI ? LI[XI].call(II, eI) : LI[XI].call(II);
-       return AI ? eI : void 0
+     function AF(VV) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === VV ? document.exitFullscreen() : VV.requestFullscreen()).catch((VV => {
+         console.warn("Couldn't toggle fullscreen.", VV)
+       }))
+     }
+ 
+     function TF(VV) {
+       let {
+         data: GV,
+         className: FV,
+         autoPlay: iV = !1,
+         options: lV,
+         labels: fV = oF,
+         onController: KV
+       } = VV;
+ ... (413 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31840-L31843` → after: `L2539-L2564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2539-L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L2539-L2564) · [Before (L31840-L31843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31840-L31843)

```diff
-     function aI(II, LI, eI, AI) {
-       if ("a" === eI && !AI) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof LI ? II !== LI || !AI : !LI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === eI ? AI : "a" === eI ? AI.call(II) : AI ? AI.value : LI.get(II)
+     function rF(VV) {
+       let {
+         gameAnalyticsId: GV,
+         userContext: FV,
+         availability: kV
+       } = VV;
+       const {
+         t: iV
+       } = (0, AV.D)();
+       return "on" === kV ? (0, eV.jsx)(ZF, {
+         gameAnalyticsId: GV,
+         userContext: FV
+       }) : "failed" === kV ? (0, eV.jsxs)("div", {
+         className: "StudioReplaysTab StudioReplaysMessage",
+         children: [(0, eV.jsx)(aV.e, {
+           name: "face-dizzy"
+ ... (10 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31846-L31850` → after: `L2567-L2710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2567-L2710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L2567-L2710) · [Before (L31846-L31850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31846-L31850)

```diff
-     function KI(II, LI, eI, AI, XI) {
-       if ("m" === AI) throw new TypeError("Private method is not writable");
-       if ("a" === AI && !XI) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof LI ? II !== LI || !XI : !LI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === AI ? XI.call(II, eI) : XI ? XI.value = eI : LI.set(II, eI), eI
+     function ZF(VV) {
+       var GV, FV;
+       let {
+         gameAnalyticsId: iV,
+         userContext: fV
+       } = VV;
+       const {
+         t: KV
+       } = (0, AV.D)(), yV = function(VV, GV) {
+         const {
+           t: FV
+         } = (0, AV.D)(), [iV, lV] = (0, kV.useState)({
+           status: "loading"
+         });
+         return (0, kV.useEffect)((() => {
+           let kV = !1;
+ ... (128 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (99 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L6` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L5-L10) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L4-L6)

```diff
-   43796: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => Qe
+   43854: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => Cf,
+       g: () => Uf,
+       i: () => Jf,
+       m: () => My
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8-L12` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L12-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L12-L40) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L8-L12)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI);
-     const KI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       SI = 3e3;
+     var kV, iV = Object.defineProperty,
+       lV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? iV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
+       fV = Object.defineProperty,
+       KV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? fV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
+       yV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(yV || {});
+     const IV = {
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L15-L23` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L43-L67) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L15-L23)

```diff
-       return II.down && II.inPlay && !II.bound
-     }
- 
-     function GI(II, LI) {
-       let eI = 0,
-         AI = II.length;
-       for (; eI < AI;) {
-         const XI = eI + AI >> 1;
-         II[XI].atMs <= LI ? eI = XI + 1 : AI = XI
+       if (XV[VV]) return XV[VV];
+       const GV = globalThis[VV],
+         FV = GV.prototype,
+         kV = VV in IV ? IV[VV] : void 0,
+         iV = Boolean(kV && kV.every((VV => {
+           var GV, kV;
+           return Boolean(null == (kV = null == (GV = Object.getOwnPropertyDescriptor(FV, VV)) ? void 0 : GV.get) ? void 0 : kV.toString().includes("[native code]"))
+         }))),
+         lV = VV in dV ? dV[VV] : void 0,
+         fV = Boolean(lV && lV.every((VV => {
+           var GV;
+           return "function" === typeof FV[VV] && (null == (GV = FV[VV]) ? void 0 : GV.toString().includes("[native code]"))
+         })));
+       if (iV && fV && !globalThis.Zone) return XV[VV] = GV.prototype, GV.prototype;
+       try {
+         const kV = document.createElement("iframe");
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L28-L33` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L72-L78) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L28-L33)

```diff
-     function uI(II) {
-       let {
-         code: LI,
-         unbound: eI
-       } = II;
-       return `${LI}:${eI}`
+     function RV(VV, GV, FV) {
+       var kV, iV;
+       const lV = null == (kV = jV[VV]) ? void 0 : kV[FV];
+       if (lV) return lV.call(GV);
+       const fV = LV(VV),
+         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
+       return KV ? ((jV[VV] || (jV[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L36-L37` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L82-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L82-L86) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L36-L37)

```diff
-     function yI(II, LI) {
-       return LI[1] - II[1] || (II[0] < LI[0] ? -1 : 1)
+     function gV(VV, GV, FV) {
+       const kV = `${VV}.${String(FV)}`;
+       if (eV[kV]) return eV[kV].bind(GV);
+       const iV = LV(VV)[FV];
+       return "function" !== typeof iV ? GV[FV] : (eV[kV] = iV, iV.bind(GV))
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L40-L71` → after: `L91-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L91-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L91-L159) · [Before (L40-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L40-L71)

```diff
-       Mouse1: "Left click",
-       Mouse2: "Middle click",
-       Mouse3: "Right click",
-       Mouse4: "Back button",
-       Mouse5: "Forward button",
-       Space: "Space",
-       Escape: "Esc",
-       ShiftLeft: "Shift",
-       ShiftRight: "Right Shift",
-       ControlLeft: "Ctrl",
-       ControlRight: "Right Ctrl",
-       AltLeft: "Alt",
-       AltRight: "Right Alt",
-       MetaLeft: "Meta",
-       MetaRight: "Right Meta",
-       ArrowUp: "\u2191",
- ... (16 more removed lines; see GitHub link above)
+       ownerDocument: function(VV) {
+         return RV("Node", VV, "ownerDocument")
+       },
+       childNodes: function(VV) {
+         return RV("Node", VV, "childNodes")
+       },
+       parentNode: function(VV) {
+         return RV("Node", VV, "parentNode")
+       },
+       parentElement: function(VV) {
+         return RV("Node", VV, "parentElement")
+       },
+       textContent: function(VV) {
+         return RV("Node", VV, "textContent")
+       },
+       firstChild: function(VV) {
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L75-L106` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L163) · [Before (L75-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L75-L106)

```diff
-       var LI;
-       const eI = TI[II];
-       if (void 0 !== eI) return eI;
-       const AI = null !== (LI = /^(?:Key|Digit)(.)$/.exec(II)) && void 0 !== LI ? LI : /^Numpad(.+)$/.exec(II);
-       return null !== AI ? II.startsWith("Numpad") ? `Num ${AI[1]}` : AI[1] : II
-     }
-     const vI = 250,
-       cI = 60;
-     var JI = eI(1336);
-     const BI = 6;
- 
-     function hI(II) {
-       const LI = Math.max(0, Math.floor(II / 1e3)),
-         eI = Math.floor(LI / 3600),
-         AI = Math.floor(LI % 3600 / 60),
-         XI = String(LI % 60).padStart(2, "0");
- ... (16 more removed lines; see GitHub link above)
+       return VV.nodeType === VV.ELEMENT_NODE
```

#### 8. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L110-L127` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L167-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L167-L168) · [Before (L110-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L110-L127)

```diff
-       let {
-         draw: LI,
-         className: eI
-       } = II;
-       const XI = (0, AI.useRef)(null);
-       return (0, AI.useEffect)((() => {
-         const II = XI.current,
-           eI = II.getContext("2d");
-         if (null === LI || null === eI) return;
-         const {
-           clientWidth: AI,
-           clientHeight: aI
-         } = II, KI = window.devicePixelRatio;
-         II.width = Math.round(AI * KI), II.height = Math.round(aI * KI), eI.setTransform(KI, 0, 0, KI, 0, 0), LI(eI, AI, aI, II)
-       }), [LI]), (0, JI.jsx)("canvas", {
-         ref: XI,
- ... (2 more removed lines; see GitHub link above)
+       const GV = VV && "host" in VV && "mode" in VV && wV.host(VV) || null;
+       return Boolean(GV && "shadowRoot" in GV && wV.shadowRoot(GV) === VV)
```

#### 9. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L131-L350` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L172) · [Before (L131-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L131-L350)

```diff
-       let {
-         controller: LI,
-         frames: eI,
-         input: XI,
-         markers: aI,
-         inactiveRanges: KI,
-         videoGaps: GI,
-         labels: uI
-       } = II;
-       const {
-         timeline: TI
-       } = LI, CI = (0, AI.useRef)(null), [wI, mI] = (0, AI.useState)(0), [UI, sI] = (0, AI.useState)(null), WI = (0, AI.useRef)(null), FI = Math.max(1, TI.durationMs);
-       ! function(II, LI, eI) {
-         (0, AI.useEffect)((() => {
-           let AI = 0,
-             XI = NaN;
- ... (204 more removed lines; see GitHub link above)
+       return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
```

#### 10. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L365-L410` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L176-L183) · [Before (L365-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L365-L410)

```diff
-       const LI = II.filter((II => II.endMs > II.startMs)).sort(((II, LI) => II.startMs - LI.startMs)),
-         eI = [];
-       for (const AI of LI) {
-         const II = eI.at(-1);
-         void 0 !== II && AI.startMs <= II.endMs ? II.endMs = Math.max(II.endMs, AI.endMs) : eI.push({
-           ...AI
-         })
-       }
-       return eI
-     }
-     class ZI {
-       constructor(II) {
-         this.cT = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.cT = NI(II), this.positionStarts = [];
-         let LI = 0;
-         for (const eI of this.cT) this.positionStarts.push(LI), LI += eI.endMs - eI.startMs;
-         this.durationMs = LI
- ... (30 more removed lines; see GitHub link above)
+       try {
+         const FV = VV.rules || VV.cssRules;
+         if (!FV) return null;
+         let kV = VV.href;
+         !kV && VV.ownerNode && (kV = VV.ownerNode.baseURI);
+         const iV = Array.from(FV, (VV => AV(VV, kV))).join("");
+         return (GV = iV).includes(" background-clip: text;") && !GV.includes(" -webkit-background-clip: text;") && (GV = GV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), GV
+       } catch (FV) {
```

#### 11. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L413-L416` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L186) · [Before (L413-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L413-L416)

```diff
-     }
- 
-     function jI(II) {
-       return [...II].sort(((II, LI) => II.startMs - LI.startMs))
+       var GV
```

#### 12. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L420-L432` → after: `L190-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L190-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L190-L214) · [Before (L420-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L420-L432)

```diff
-       let eI = 1 / 0,
-         AI = -1 / 0;
-       const XI = II => {
-         eI = Math.min(eI, II), AI = Math.max(AI, II)
-       };
-       for (const aI of [...II.videoSegments, ...II.telemetryChunks]) XI(aI.startMs), XI(aI.endMs);
-       for (const aI of II.domEvents) XI(LI.toEpoch(aI.timestamp));
-       return eI < AI ? {
-         startMs: eI,
-         endMs: AI
-       } : {
-         startMs: 0,
-         endMs: 0
+       if (function(VV) {
+           return "styleSheet" in VV
+         }(VV)) {
+         let GV;
+         try {
+           GV = qV(VV.styleSheet) || function(VV) {
+             const {
+               cssText: GV
+             } = VV;
+             if (GV.split('"').length < 3) return GV;
+             const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
+             return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
+           }(VV)
+         } catch (FV) {
+           GV = VV.cssText
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L436-L440` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L218-L219) · [Before (L436-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L436-L440)

```diff
-       constructor(II, LI) {
-         this.wallNowMs = LI, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = II, this.anchorWallMs = LI()
-       }
-       get playing() {
-         return this.playingState
+       constructor() {
+         KV(this, "idNodeMap", new Map), KV(this, "nodeMetaMap", new WeakMap)
```

#### 14. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L442-L443` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L221-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L221-L224) · [Before (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L442-L443)

```diff
-       get speed() {
-         return this.speedState
+       getId(VV) {
+         var GV;
+         if (!VV) return -1;
+         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
```

#### 15. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L445-L446` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L226-L227) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       QJ(VV) {
+         return this.idNodeMap.get(VV) || null
```

#### 16. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L448-L449` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L229-L230) · [Before (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L448-L449)

```diff
-       timeAtWall(II) {
-         return this.playingState ? this.anchorTimeMs + (II - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 17. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L451-L452` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L232-L233) · [Before (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       getMeta(VV) {
+         return this.nodeMetaMap.get(VV) || null
```

#### 18. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L454-L455` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L235-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L235-L237) · [Before (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       removeNodeFromMap(VV) {
+         const GV = this.getId(VV);
+         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
```

#### 19. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L457-L458` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L239-L240) · [Before (L457-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L457-L458)

```diff
-       seek(II) {
-         this.anchorTimeMs = II, this.anchorWallMs = this.wallNowMs()
+       has(VV) {
+         return this.idNodeMap.has(VV)
```

#### 20. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L460-L461` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L242-L243) · [Before (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L460-L461)

```diff
-       setSpeed(II) {
-         this.reanchor(), this.speedState = II
+       hasNode(VV) {
+         return this.nodeMetaMap.has(VV)
```

#### 21. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L463-L465` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L245-L247) · [Before (L463-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L463-L465)

```diff
-       reanchor() {
-         const II = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(II), this.anchorWallMs = II
+       add(VV, GV) {
+         const FV = GV.id;
+         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
```

#### 22. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L467-L478` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L249-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L249-L253) · [Before (L467-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L467-L478)

```diff
-     }
-     const VI = "bloxd-clock";
-     class EI {
-       constructor(II) {
-         this.samples = void 0, this.samples = [];
-         for (const eI of II) {
-           var LI;
-           const II = eI.data;
-           eI.type === MI.b.Custom && (null === II || void 0 === II ? void 0 : II.tag) === VI && "number" === typeof(null === (LI = II.payload) || void 0 === LI ? void 0 : LI.epochMs) && this.samples.push({
-             domMs: eI.timestamp,
-             offsetMs: II.payload.epochMs - eI.timestamp
-           })
+       replace(VV, GV) {
+         const FV = this.QJ(VV);
+         if (FV) {
+           const VV = this.nodeMetaMap.get(FV);
+           VV && this.nodeMetaMap.set(GV, VV)
```

#### 23. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L480-L483` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L255) · [Before (L480-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L480-L483)

```diff
-         this.samples.sort(((II, LI) => II.domMs - LI.domMs))
-       }
-       toEpoch(II) {
-         return II + this.offsetAtDom(II)
+         this.idNodeMap.set(VV, GV)
```

#### 24. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L485-L496` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L257-L258) · [Before (L485-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L485-L496)

```diff
-       toDom(II) {
-         return II - this.offsetAtDom(II)
-       }
-       offsetAtDom(II) {
-         var LI, eI;
-         let AI = 0,
-           XI = this.samples.length - 1;
-         for (; AI < XI;) {
-           const LI = Math.ceil((AI + XI) / 2);
-           this.samples[LI].domMs <= II ? AI = LI : XI = LI - 1
-         }
-         return null !== (LI = null === (eI = this.samples[AI]) || void 0 === eI ? void 0 : eI.offsetMs) && void 0 !== LI ? LI : 0
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 25. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L510-L535` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L262-L263) · [Before (L510-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L510-L535)

```diff
-     function tI(II, LI, eI) {
-       return function(II, LI) {
-         const eI = [];
-         for (const AI of II) {
-           let II = AI.startMs;
-           for (const XI of LI) XI.endMs <= II || XI.startMs >= AI.endMs || (XI.startMs > II && eI.push({
-             startMs: II,
-             endMs: XI.startMs
-           }), II = Math.max(II, XI.endMs));
-           II < AI.endMs && eI.push({
-             startMs: II,
-             endMs: AI.endMs
-           })
-         }
-         return eI
-       }(function(II) {
- ... (10 more removed lines; see GitHub link above)
+     function cV() {
+       return new TV
```

#### 26. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L539-L540` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L267-L276) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L539-L540)

```diff
-       var LI, eI, AI;
-       return II.type === MI.b.IncrementalSnapshot ? xI.has(null !== (eI = null === (AI = II.data) || void 0 === AI ? void 0 : AI.source) && void 0 !== eI ? eI : -1) : II.type === MI.b.Custom && (null === (LI = II.data) || void 0 === LI ? void 0 : LI.tag) === YI
+       let {
+         element: GV,
+         maskInputOptions: FV,
+         tagName: kV,
+         type: iV,
+         value: lV,
+         maskInputFn: fV
+       } = VV, KV = lV || "";
+       const yV = iV && aV(iV);
+       return (FV[kV.toLowerCase()] || yV && FV[yV]) && (KV = fV ? fV(KV, GV) : "*".repeat(KV.length)), KV
```

#### 27. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L553-L561` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L280) · [Before (L553-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L553-L561)

```diff
-       var LI, eI;
-       const AI = II.data;
-       if (II.type !== MI.b.IncrementalSnapshot || (null === AI || void 0 === AI ? void 0 : AI.source) !== MI.f.MouseInteraction) return null;
-       const XI = PI[null !== (LI = AI.type) && void 0 !== LI ? LI : -1],
-         aI = null !== XI && void 0 !== XI ? XI : bI[null !== (eI = AI.type) && void 0 !== eI ? eI : -1];
-       return void 0 === aI ? null : {
-         kind: 1 === AI.pointerType ? "touch" : aI,
-         change: void 0 === XI ? -1 : 1
-       }
+       return VV.toLowerCase()
```

#### 28. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L565-L566` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L285-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L285-L286) · [Before (L565-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L565-L566)

```diff
-       var LI;
-       return II.type === MI.b.IncrementalSnapshot && (null === (LI = II.data) || void 0 === LI ? void 0 : LI.source) === MI.f.Scroll
+       const GV = VV.type;
+       return VV.hasAttribute("data-rr-is-password") ? "password" : GV ? aV(GV) : null
```

#### 29. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L569-L599` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L289-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L289-L294) · [Before (L569-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L569-L599)

```diff
-     function IL(II, LI, eI) {
-       const AI = [],
-         XI = {},
-         aI = (II, LI) => {
-           const eI = XI[II];
-           void 0 !== eI && (AI.push({
-             startMs: eI.sinceMs,
-             endMs: Math.min(LI, eI.sinceMs + 6e4)
-           }), delete XI[II])
-         };
-       let KI = 0;
-       const SI = II => {
-         for (; KI < eI.length && eI[KI].startMs <= II; KI++) aI("mouse", eI[KI].startMs), aI("touch", eI[KI].startMs)
-       };
-       for (const fI of II) {
-         const II = LI.toEpoch(fI.timestamp);
- ... (15 more removed lines; see GitHub link above)
+     function DV(VV, GV) {
+       let FV;
+       try {
+         FV = new URL(VV, GV ?? window.location.href)
+       } catch (iV) {
+         return null
```

#### 30. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L601` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L296-L297) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L601)

```diff
-       return SI(1 / 0), aI("mouse", 1 / 0), aI("touch", 1 / 0), AI.sort(((II, LI) => II.startMs - LI.startMs))
+       const kV = FV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == kV ? void 0 : kV[1]) ?? null
```

#### 31. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L605-L815` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L305-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L305-L319) · [Before (L605-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L605-L815)

```diff
-       const eI = [];
-       for (const KI of II)
-         if (KI.type === MI.b.Custom) {
-           var AI;
-           const II = null === (AI = KI.data) || void 0 === AI ? void 0 : AI.tag,
-             XI = void 0 === II ? void 0 : qI[II];
-           void 0 !== XI && eI.push({
-             kind: XI,
-             atMs: LI.toEpoch(KI.timestamp)
-           })
-         } else if (KI.type === MI.b.Plugin) {
-         var XI, aI;
-         const II = KI.data;
-         "rrweb/console@1" !== (null === II || void 0 === II ? void 0 : II.plugin) || "error" !== (null === (XI = II.payload) || void 0 === XI ? void 0 : XI.level) && "assert" !== (null === (aI = II.payload) || void 0 === aI ? void 0 : aI.level) || eI.push({
-           kind: "error",
-           atMs: LI.toEpoch(KI.timestamp)
- ... (195 more removed lines; see GitHub link above)
+       return (VV || "").replace(CV, ((VV, FV, kV, iV, lV, fV) => {
+         const KV = kV || lV || fV,
+           yV = FV || iV || "";
+         if (!KV) return VV;
+         if (UV.test(KV) || JV.test(KV)) return `url(${yV}${KV}${yV})`;
+         if (EV.test(KV)) return `url(${yV}${KV}${yV})`;
+         if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
+         const IV = KV.split("#")[0],
+           dV = KV.substring(IV.length),
+           XV = GV.split("#")[0].split("/"),
+           MV = IV.split("/");
+         XV.pop();
+         for (const GV of MV) "." !== GV && (".." === GV ? XV.pop() : XV.push(GV));
+         return `url(${yV}${XV.join("/")}${dV}${yV})`
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L819-L826` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L326) · [Before (L819-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L819-L826)

```diff
-       return {
-         inputRecorded: II.some((II => II.keys.length > 0)),
-         frames: II.flatMap((II => II.frames)),
-         states: II.flatMap((II => II.states)),
-         events: II.flatMap((II => II.events)),
-         actions: II.flatMap((II => II.actions)),
-         keys: II.flatMap((II => II.keys))
-       }
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(WV, "") : VV.replace(ZV, "$1")
```

#### 33. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L830-L839` → after: `L330-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L330-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L330-L378) · [Before (L830-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L830-L839)

```diff
-       const {
-         actions: eI
-       } = II;
-       return !II.inputRecorded || eI.length > 0 && eI[0].atMs <= LI.startMs + 1 ? II : {
-         ...II,
-         actions: [{
-           atMs: LI.startMs,
-           bits: 0
-         }, ...eI]
-       }
+       return function(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const kV = Array.from(GV.childNodes),
+           iV = [];
+         let lV = 0;
+         if (kV.length > 1 && VV && "string" === typeof VV) {
+           let GV = vV(VV, FV);
+           const fV = GV.length / VV.length;
+           for (let KV = 1; KV < kV.length; KV++)
+             if (kV[KV].textContent && "string" === typeof kV[KV].textContent) {
+               const yV = vV(kV[KV].textContent, FV),
+                 IV = 100;
+               let dV = 3;
+               for (; dV < yV.length && (yV[dV].match(/[a-zA-Z0-9]/) || -1 !== yV.indexOf(yV.substring(0, dV), 1)); dV++);
+               for (; dV < yV.length; dV++) {
+                 let XV = yV.substring(0, dV),
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L843-L850` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L392) · [Before (L843-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L843-L850)

```diff
-       const eI = II.actions.at(-1);
-       return void 0 === eI || 0 === eI.bits ? II : {
-         ...II,
-         actions: [...II.actions, {
-           atMs: LI,
-           bits: 0
-         }]
-       }
+       return GV && "" !== GV.trim() ? VG(VV, GV) : GV
```

#### 35. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L854-L863` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L396) · [Before (L854-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L854-L863)

```diff
-       return II.flatMap((II => {
-         let {
-           sequence: LI,
-           url: eI
-         } = II;
-         return void 0 === LI || void 0 === eI ? [] : [{
-           sequence: LI,
-           url: eI
-         }]
-       }))
+       return Boolean("svg" === VV.tagName || VV.ownerSVGElement)
```

#### 36. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L867-L961` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L400-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L400-L404) · [Before (L867-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L867-L961)

```diff
-       return II < LI.startMs ? LI.startMs - II : II > LI.endMs ? 2 * (II - LI.endMs) : 0
-     }
-     class yL {
-       constructor(II, LI, eI, AI) {
-         this.data = II, this.domClock = LI, this.timeline = eI, this.options = AI, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new aL(II.telemetryChunks, AI.loadTelemetryChunk, (() => … [truncated]
-           this.rebuild()
-         }), AI.onTelemetryFailed, AI.telemetryUrls), this.rebuild()
-       }
-       get markers() {
-         return this.markerList
-       }
-       get inactiveRanges() {
-         return this.inactiveRangeList
-       }
-       get videoGaps() {
-         return this.videoGapRanges
- ... (79 more removed lines; see GitHub link above)
+       let FV = bV.get(VV);
+       if (FV || (FV = VV.createElement("a"), bV.set(VV, FV)), GV) {
+         if (GV.startsWith("blob:") || GV.startsWith("data:")) return GV
+       } else GV = "";
+       return FV.setAttribute("href", GV), FV.href
```

#### 37. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L964-L977` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L407-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L407-L415) · [Before (L964-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L964-L977)

```diff
-     function TL(II) {
-       return LI => II >= LI.startMs && II < LI.endMs
-     }
-     class HL {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (II, LI, eI) => {
-             let {
-               replayer: AI
-             } = eI;
-             this.record(II), LI && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(AI)
-             })))
-           }
+     function GG(VV, GV, FV, kV) {
+       return kV ? "src" === FV || "href" === FV && ("use" !== GV || "#" !== kV[0]) || "xlink:href" === FV && "#" !== kV[0] || "background" === FV && ["table", "td", "th"].includes(GV) ? hV(VV, kV) : "srcset" === FV ? function(VV, GV) {
+         if ("" === GV.trim()) return GV;
+         let FV = 0;
+ 
+         function kV(VV) {
+           let kV;
+           const iV = VV.exec(GV.substring(FV));
+           return iV ? (kV = iV[0], FV += kV.length, kV) : ""
```

#### 38. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L979-L1002` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L417-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L417-L439) · [Before (L979-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L979-L1002)

```diff
-       }
-       settle(II) {
-         const LI = II.iframe.contentDocument;
-         if (null === LI || void 0 === LI || !LI.documentElement.classList.contains("rrweb-paused")) return;
-         const eI = II.getMetaData().startTime + II.getCurrentTime();
-         ! function(II, LI, eI, AI) {
-           for (const XI of II) {
-             const II = XI.effect,
-               aI = eI.get(LI.getId(II.target)),
-               KI = void 0 === aI ? 1 / 0 : AI - aI,
-               SI = Math.min(Math.max(KI, Number(XI.currentTime)), Number(II.getComputedTiming().endTime));
-             Number.isFinite(SI) && (XI.currentTime = SI)
-           }
-         }(LI.getAnimations(), II.getMirror(), this.addedAt, eI)
-       }
-       record(II) {
- ... (8 more removed lines; see GitHub link above)
+         const iV = [];
+         for (; kV(zV), !(FV >= GV.length);) {
+           let lV = kV(NV);
+           if ("," === lV.slice(-1)) lV = hV(VV, lV.substring(0, lV.length - 1)), iV.push(lV);
+           else {
+             let kV = "";
+             lV = hV(VV, lV);
+             let fV = !1;
+             for (;;) {
+               const VV = GV.charAt(FV);
+               if ("" === VV) {
+                 iV.push((lV + kV).trim());
+                 break
+               }
+               if (fV) ")" === VV && (fV = !1);
+               else {
+ ... (7 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1004` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L441) · [Before (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1004)

```diff
-             of II.data.adds) this.addedAt.set(LI.id, II.timestamp)
+           }
```

#### 40. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1020-L1026` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L461) · [Before (L1020-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1020-L1026)

```diff
-     function UL(II, LI) {
-       let {
-         hosts: eI
-       } = LI, AI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const XI = II.trim();
-       if (/[\\\u0000-\u001f]/.test(XI)) return !1;
-       if (!CL.test(XI)) return !0;
+     function iG(VV, GV, FV, kV) {
```

#### 41. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1028-L1031` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L463-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L463-L467) · [Before (L1028-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1028-L1031)

```diff
-       try {
-         aI = new URL(XI.startsWith("//") ? `https:${XI}` : XI)
-       } catch {
-         return !1
+       if (oV(VV)) {
+         if (iV = VV, !wV.childNodes(iV).length) return !1
+       } else {
+         if (null === wV.parentElement(VV)) return !1;
+         iV = wV.parentElement(VV)
```

#### 42. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1033` → after: `L469-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L469-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L469-L480) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1033)

```diff
-       return "data:" === aI.protocol ? AI ? "text/css" !== XI.slice(5).split(/[,;]/)[0].trim().toLowerCase() : wL.test(XI) : "blob:" === aI.protocol || ("http:" === aI.protocol || "https:" === aI.protocol) && eI.some((II => aI.hostname === II || aI.hostname.endsWith(`.${II}`)))
+       try {
+         if ("string" === typeof GV) {
+           if (kV) {
+             if (iV.closest(`.${GV}`)) return !0
+           } else if (iV.classList.contains(GV)) return !0
+         } else if (kG(iV, GV, kV)) return !0;
+         if (FV)
+           if (kV) {
+             if (iV.closest(FV)) return !0
+           } else if (iV.matches(FV)) return !0
+       } catch (lV) {}
+       return !1
```

#### 43. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1037-L1042` → after: `L484-L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L484-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L484-L695) · [Before (L1037-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1037-L1042)

```diff
-       return II.replace(hL, (function(II) {
-         for (var eI = arguments.length, AI = new Array(eI > 1 ? eI - 1 : 0), XI = 1; XI < eI; XI++) AI[XI - 1] = arguments[XI];
-         if (UL(AI.slice(0, 7).find((II => "string" === typeof II)), LI, !0)) return II;
-         const aI = II.slice(0, 4).toLowerCase();
-         return "url(" === aI ? `url("${mL}")` : "@imp" === aI ? `@import "${mL}"` : `"${mL}"`
-       }))
+       const {
+         doc: FV,
+         mirror: kV,
+         blockClass: iV,
+         blockSelector: lV,
+         needsMask: fV,
+         inlineStylesheet: KV,
+         maskInputOptions: IV = {},
+         maskTextFn: dV,
+         maskInputFn: XV,
+         dataURLOptions: MV = {},
+         inlineImages: LV,
+         recordCanvas: jV,
+         keepIframeSrcFn: RV,
+         newlyAddedElement: eV = !1,
+         cssCaptured: gV = !1
+ ... (196 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1046` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L699) · [Before (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1046)

```diff
-       return dL.test(II.replace(hL, '""'))
+       return void 0 === VV || null === VV ? "" : VV.toLowerCase()
```

#### 45. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1050-L1072` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L703-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L703-L715) · [Before (L1050-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1050-L1072)

```diff
-       let LI = "between";
-       for (let eI = 0; eI < II.length; eI++) {
-         const AI = II[eI];
-         if ("/" === AI && "*" === II[eI + 1]) {
-           if (eI = II.indexOf("*/", eI + 2), -1 === eI) return "open";
-           eI++, LI = "between"
-         } else if ('"' === AI || "'" === AI) {
-           for (eI++; eI < II.length && II[eI] !== AI && !/[\n\r\f]/.test(II[eI]); eI++) "\\" === II[eI] && eI++;
-           if (eI >= II.length) return "open";
-           LI = "token"
-         } else "\\" === AI ? (eI++, LI = "token") : ";" === AI || "{" === AI || "}" === AI ? LI = "between" : /\s/.test(AI) || (LI = "token")
-       }
-       return LI
-     }
- 
-     function lL(II, LI) {
- ... (7 more removed lines; see GitHub link above)
+       return !0 === VV || "all" === VV ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === VV,
+         headMetaDescKeywords: "all" === VV,
+         headTitleMutations: "all" === VV
+       } : VV || {}
```

#### 46. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1076-L1091` → after: `L719-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L719-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L719-L783) · [Before (L1076-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1076-L1091)

```diff
-       const eI = pL.test(II) ? lL(II, LI) : II;
-       return eI.split("/* rr_split */").every((II => "between" === FL(II))) ? eI : ""
-     }
- 
-     function DL(II, LI, eI) {
-       if ("string" === typeof LI) {
-         const AI = II.toLowerCase();
-         if (BL.has(AI)) return null;
-         if (cL.has(AI)) return function(II, LI) {
-           return II.split(",").every((II => {
-             const eI = II.trim().split(/\s+/)[0];
-             return void 0 === eI || "" === eI || UL(eI, LI)
-           }))
-         }(LI, eI) ? LI : null;
-         if (JL.has(AI)) {
-           return LI.split(";").every((II => UL(II, eI))) ? DL("", LI, eI) : null
+       const {
+         doc: FV,
+         mirror: kV,
+         blockClass: iV,
+         blockSelector: lV,
+         maskTextClass: fV,
+         maskTextSelector: KV,
+         skipChild: IV = !1,
+         inlineStylesheet: dV = !0,
+         maskInputOptions: XV = {},
+         maskTextFn: MV,
+         maskInputFn: LV,
+         slimDOMOptions: jV,
+         dataURLOptions: RV = {},
+         inlineImages: eV = !1,
+         recordCanvas: gV = !1,
+ ... (49 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1093-L1106` → after: `L785-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L785-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L785-L838) · [Before (L1093-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1093-L1106)

```diff
-         return vL.has(AI) ? UL(LI, eI) ? LI : null : "_csstext" === AI ? nL(LI, eI) : pL.test(LI) ? lL(LI, eI) : LI
-       }
-       if (Array.isArray(LI)) return LI.map((II => DL("", II, eI)));
-       if (null !== LI && "object" === typeof LI) {
-         const AI = "style" === II.toLowerCase(),
-           XI = {};
-         for (const [II, KI] of Object.entries(LI)) XI[II] = DL(AI ? "" : II, KI, eI);
-         const {
-           id: aI
-         } = XI;
-         if ("number" === typeof aI && eI.styleTextIds.has(aI))
-           for (const II of ["textContent", "value"]) {
-             const LI = XI[II];
-             "string" === typeof LI && (XI[II] = nL(LI, eI))
+         return !1
+       }(UV, jV) || !CV && UV.type === yV.Text && !UV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : nV();
+       const EV = Object.assign(UV, {
+         id: JV
+       });
+       if (kV.add(VV, EV), -2 === JV) return null;
+       YV && YV(VV);
+       let uV = !IV;
+       if (EV.type === yV.Element) {
+         uV = uV && !EV.needBlock, delete EV.needBlock;
+         const GV = wV.shadowRoot(VV);
+         GV && tV(GV) && (EV.isShadowHost = !0)
+       }
+       if ((EV.type === yV.Document || EV.type === yV.Element) && uV) {
+         jV.headWhitespace && EV.type === yV.Element && "head" === EV.tagName && (CV = !1);
+         const GV = {
+ ... (38 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1126-L1138` → after: `L841-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L841-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L841-L904) · [Before (L1126-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1126-L1138)

```diff
-     }
- 
-     function ML(II) {
-       const LI = new Set,
-         eI = [];
-       OL(II, ((II, AI) => {
-         let {
-           id: XI,
-           tagName: aI
-         } = II;
-         "number" === typeof XI && ("string" === typeof aI && "style" === aI.toLowerCase() && LI.add(XI), eI.push({
-           id: XI,
-           parentId: AI
+       const rV = wV.parentNode(VV);
+       return rV && OV(rV) && tV(rV) && (EV.isShadow = !0), EV.type === yV.Element && "iframe" === EV.tagName && function(VV, GV, FV) {
+         const kV = VV.contentWindow;
+         if (!kV) return;
+         let iV, lV = !1;
+         try {
+           iV = kV.document.readyState
+         } catch (KV) {
+           return
+         }
+         if ("complete" !== iV) {
+           const kV = setTimeout((() => {
+             lV || (GV(), lV = !0)
+           }), FV);
+           return void VV.addEventListener("load", (() => {
+             clearTimeout(kV), lV = !0, GV()
+ ... (48 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1140-L1144` → after: `L906-L933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L906-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L906-L933) · [Before (L1140-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1140-L1144)

```diff
-       }));
-       const AI = new Set;
-       for (const {
-           id: XI,
-           parentId: aI
+       }(VV, (() => {
+         if (TV) {
+           const GV = yG(VV, {
+             doc: FV,
+             mirror: kV,
+             blockClass: iV,
+             blockSelector: lV,
+             needsMask: mV,
+             maskTextClass: fV,
+             maskTextSelector: KV,
+             skipChild: !1,
+             inlineStylesheet: dV,
+             maskInputOptions: XV,
+             maskTextFn: MV,
+             maskInputFn: LV,
+             slimDOMOptions: jV,
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1146-L1147` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L935) · [Before (L1146-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1146-L1147)

```diff
-         of eI) "number" === typeof aI && LI.has(aI) && AI.add(XI);
-       return AI
+       }), cV), EV
```

#### 51. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1149-L1162` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L937) · [Before (L1149-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1149-L1162)

```diff
-     const NL = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
-         }
-       },
+     const IG = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
```

#### 52. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1164-L1167` → after: `L939-L945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L939-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L939-L945) · [Before (L1164-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1164-L1167)

```diff
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+         postcssPlugin: "postcss-custom-selectors",
+         prepare: () => ({
+           postcssPlugin: "postcss-custom-selectors",
+           AtRule: function(VV) {
+             VV.params.match(IG) && (VV.params = VV.params.replace(IG, "$1-$2"))
+           }
+         })
```

#### 53. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1169-L1174` → after: `L947-L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L947-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L947-L959) · [Before (L1169-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1169-L1174)

```diff
-       jL = "(min-width: 0px)",
-       QL = "(not (min-width: 0px))",
-       iL = /@media\b[^{;]*/gi,
-       VL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       EL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       xL = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+       XG = {
+         postcssPlugin: "postcss-hover-classes",
+         prepare: function() {
+           const VV = [];
+           return {
+             Rule: function(GV) {
+               -1 === VV.indexOf(GV) && (VV.push(GV), GV.selectors.forEach((function(VV) {
+                 VV.includes(":hover") && (GV.selector += ",\n" + VV.replace(/:hover/g, ".\\:hover"))
+               })))
+             }
+           }
+         }
+       };
```

#### 54. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1177-L1180` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L962) · [Before (L1177-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1177-L1180)

```diff
-       const LI = II.attributes,
-         eI = null === LI || void 0 === LI ? void 0 : LI.rel,
-         AI = null === LI || void 0 === LI ? void 0 : LI.href;
-       return "link" === II.tagName && "string" === typeof eI && eI.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof AI ? AI : null
+       return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
```

#### 55. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1184-L1197` → after: `L966-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L966-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L966-L981) · [Before (L1184-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1184-L1197)

```diff
-       const LI = new Map;
-       OL(II, (II => {
-         const eI = YL(II);
-         null !== eI && LI.set(II.id, eI)
-       }));
-       const eI = new Map;
-       for (const XI of II) {
-         const II = XI.data;
-         if (XI.type === MI.b.IncrementalSnapshot && (null === II || void 0 === II ? void 0 : II.source) === MI.f.Mutation)
-           for (const XI of null !== (AI = II.attributes) && void 0 !== AI ? AI : []) {
-             var AI;
-             const II = XI.attributes._cssText,
-               aI = LI.get(XI.id);
-             "string" !== typeof II || void 0 === aI || eI.has(aI) || eI.set(aI, II)
+       if (VV.__esModule) return VV;
+       var GV = VV.default;
+       if ("function" == typeof GV) {
+         var FV = function VV() {
+           return this instanceof VV ? Reflect.construct(GV, arguments, this.constructor) : GV.apply(this, arguments)
+         };
+         FV.prototype = GV.prototype
+       } else FV = {};
+       return Object.defineProperty(FV, "__esModule", {
+         value: !0
+       }), Object.keys(VV).forEach((function(GV) {
+         var kV = Object.getOwnPropertyDescriptor(VV, GV);
+         Object.defineProperty(FV, GV, kV.get ? kV : {
+           enumerable: !0,
+           get: function() {
+             return VV[GV]
```

#### 56. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1199-L1200` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L983-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L983-L984) · [Before (L1199-L1200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1199-L1200)

```diff
-       }
-       return eI
+         })
+       })), FV
```

#### 57. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1203-L1238` → after: `L990-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L990-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L990-L1021) · [Before (L1203-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1203-L1238)

```diff
-     function RL(II, LI, eI) {
-       var AI;
-       if ("string" === typeof II) {
-         if (!LI) return II;
-         const AI = function(II) {
-           return II.replace(EL, "$1-webkit-mask-clip: $3; $2")
-         }(II);
-         return null === eI.pointer ? AI : function(II, LI) {
-           return II.replace(iL, (II => II.replace(VL, ((II, eI, AI) => {
-             const XI = eI.toLowerCase(),
-               aI = NL[LI][XI];
-             if (void 0 === AI) return "none" === aI ? QL : jL;
-             const KI = AI.toLowerCase();
-             return ZL[XI].includes(KI) ? KI === aI ? jL : QL : II
-           }))))
-         }(AI, eI.pointer)
- ... (20 more removed lines; see GitHub link above)
+     function eG() {
+       if (jG) return RG.exports;
+       jG = 1;
+       var VV = String,
+         GV = function() {
+           return {
+             isColorSupported: !1,
+             reset: VV,
+             bold: VV,
+             dim: VV,
+             italic: VV,
+             underline: VV,
+             inverse: VV,
+             hidden: VV,
+             strikethrough: VV,
+             black: VV,
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1240-L1252` → after: `L1023-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1023-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1023-L1024) · [Before (L1240-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1240-L1252)

```diff
-         }(II, eI),
-         {
-           id: aI
-         } = XI,
-         KI = "number" === typeof aI && eI.styleTextIds.has(aI);
-       let SI = null;
-       for (const [fI, GI] of Object.entries(XI)) {
-         const II = RL(GI, xL.has(fI) || KI && ("textContent" === fI || "value" === fI), eI);
-         II !== GI && (SI ??= {
-           ...XI
-         }, SI[fI] = II)
-       }
-       return null !== (AI = SI) && void 0 !== AI ? AI : XI
+         };
+       return RG.exports = GV(), RG.exports.createColors = GV, RG.exports
```

#### 59. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1254-L1341` → after: `L1026-L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1026-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1026-L1067) · [Before (L1254-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1254-L1341)

```diff
-     const qL = "brv-styles",
-       tL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       gL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class PL {
-       static create(II, LI, eI, AI, XI, aI, KI, SI) {
-         if (!LI.some((II => II.type === MI.b.FullSnapshot))) return null;
-         const fI = function(II, LI) {
-           const eI = {
-             sheets: rL(II),
-             styleTextIds: ML(II),
-             pointer: LI
-           };
-           return II.map((II => {
-             if (II.type !== MI.b.FullSnapshot && II.type !== MI.b.IncrementalSnapshot) return II;
-             const LI = RL(II.data, !1, eI);
-             return LI === II.data ? II : {
- ... (72 more removed lines; see GitHub link above)
+     const gG = LG(Object.freeze(Object.defineProperty({
+       __proto__: null,
+       default: {}
+     }, Symbol.toStringTag, {
+       value: "Module"
+     })));
+     var YG, wG;
+ 
+     function oG() {
+       if (wG) return YG;
+       wG = 1;
+       let VV = eG(),
+         GV = gG;
+       class FV extends Error {
+         constructor(VV, GV, kV, iV, lV, fV) {
+           super(VV), this.name = "CssSyntaxError", this.reason = VV, lV && (this.file = lV), iV && (this.source = iV), fV && (this.plugin = fV), "undefined" !== typeof GV && "undefined" !== typeof kV && ("number" === typeof GV ? (this.line = GV, this.column = kV) : (this.line = G … [truncated]
+ ... (26 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1343-L1346` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1069-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1069-L1075) · [Before (L1343-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1343-L1346)

```diff
-             return null
-           }(II, this.canvasSelectors),
-           eI = this.videoLayer.element;
-         null !== LI ? (eI.previousSibling !== LI && LI.after(eI), eI.style.display = "", eI.style.left = `${LI.offsetLeft}px`, eI.style.top = `${LI.offsetTop}px`, eI.style.width = `${LI.offsetWidth}px`, eI.style.height = `${LI.offsetHeight}px`) : eI.style.display = "none"
+             return " " + lV(kV) + VV
+           })).join("\n")
+         }
+         toString() {
+           let VV = this.showSourceCode();
+           return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
+         }
```

#### 61. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1349-L1374` → after: `L1079-L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1079-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1079-L1082) · [Before (L1349-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1349-L1374)

```diff
-     const bL = {
-       width: 1280,
-       height: 720
-     };
-     class kL {
-       constructor(II, LI) {
-         this.root = II, this.onViewportChanged = LI, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", II.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(II)
-       }
-       setViewport(II) {
-         var LI;
-         null === II || II.width <= 0 || II.height <= 0 || II.width === (null === (LI = this.viewport) || void 0 === LI ? void 0 : LI.width) && II.height === this.viewport.height || (this.viewport = II, this.element.style.width = `${II.width}px`, this.element.style.height = `${II. … [truncated]
-       }
-       destroy() {
-         this.resizeObserver.disconnect(), this.element.remove()
- ... (10 more removed lines; see GitHub link above)
+     var OG, tG, qG, AG, TG, cG, pG, aG, BG, mG, DG, CG, UG, JG, EG, uG, rG, ZG, WG, vG, SG, PG, HG, nG, xG, sG, NG, zG, bG, hG, QG, VF, GF, FF, kF, iF, lF, fF, KF, yF, IF, dF, XF, MF, LF, jF, RF, eF, gF, YF, wF, oF, OF, tF = {};
+ 
+     function qF() {
+       return OG || (OG = 1, tF.isClean = Symbol("isClean"), tF.my = Symbol("my")), tF
```

#### 62. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1376-L1421` → after: `L1084-L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1084-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1084-L1112) · [Before (L1376-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1376-L1421)

```diff
-     class oL {
-       constructor(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eL;
-         this.urls = void 0, this.urls = new XL(II, "video URLs", LI, eI)
-       }
-       reset(II) {
-         this.urls.reset(II.flatMap((II => {
-           var LI;
-           return null !== (LI = function(II) {
-             return "url" in II ? null === II.url ? null : {
-               sequence: II.sequence,
-               url: II.url
-             } : void 0 === II.partUrls ? null : {
-               sequence: II.sequence,
-               partUrls: II.partUrls
- ... (30 more removed lines; see GitHub link above)
+ 
+     function AF() {
+       if (qG) return tG;
+       qG = 1;
+       const VV = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+ ... (13 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1424-L1492` → after: `L1115-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1115-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1115-L1249) · [Before (L1424-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1424-L1492)

```diff
-       })()))), AI.slice(0, XI)
-     }
- 
-     function Le(II) {
-       const LI = [];
-       let eI = 0;
-       for (const uI of II) LI.push(eI), eI += uI.byteLength;
-       let AI = 0;
-       const XI = eI => {
-           for (; LI[AI] > eI;) AI--;
-           for (; AI + 1 < LI.length && LI[AI + 1] <= eI;) AI++;
-           return II[AI][eI - LI[AI]]
-         },
-         aI = II => XI(II) * 2 ** 24 + 65536 * XI(II + 1) + 256 * XI(II + 2) + XI(II + 3);
-       let KI = 0,
-         SI = !1,
- ... (53 more removed lines; see GitHub link above)
+         beforeAfter(VV, GV) {
+           let FV;
+           FV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === GV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
+           let kV = VV.parent,
+             iV = 0;
+           for (; kV && "root" !== kV.type;) iV += 1, kV = kV.parent;
+           if (FV.includes("\n")) {
+             let GV = this.raw(VV, null, "indent");
+             if (GV.length)
+               for (let VV = 0; VV < iV; VV++) FV += GV
+           }
+           return FV
+         }
+         block(VV, GV) {
+           let FV, kV = this.raw(VV, "between", "beforeOpen");
+           this.builder(GV + kV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), FV = this.raw(VV, "after")) : FV = this.raw(VV, "after", "emptyBody"), FV && this.builder(FV), this.builder("}", VV, "end")
+ ... (119 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1496-L1511` → after: `L1254-L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1254-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1254-L1257) · [Before (L1496-L1511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1496-L1511)

```diff
-     function Xe(II, LI) {
-       return `${II}/${LI}`
-     }
- 
-     function ae(II) {
-       const LI = function(II) {
-         return II.map(((LI, eI) => {
-           const AI = II[eI + 1];
-           return void 0 === AI ? LI.endMs : Math.min(LI.endMs, AI.startMs)
-         }))
-       }(II);
-       return II.map(((II, eI) => ({
-         ...II,
-         endMs: LI[eI]
-       }))).filter((II => II.endMs > II.startMs))
-     }
+     function TF() {
+       if (TG) return AG;
+       TG = 1;
+       let VV = AF();
```

#### 65. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1513-L1523` → after: `L1259-L1260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1259-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1259-L1260) · [Before (L1513-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1513-L1523)

```diff
-     function Ke(II, LI) {
-       let eI = 0,
-         AI = II.length - 1;
-       for (; eI <= AI;) {
-         const XI = eI + AI >> 1,
-           aI = II[XI];
-         if (LI < aI.startMs) AI = XI - 1;
-         else {
-           if (!(LI >= aI.endMs)) return aI;
-           eI = XI + 1
-         }
+       function GV(GV, FV) {
+         new VV(FV).stringify(GV)
```

#### 66. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1525-L1529` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1262) · [Before (L1525-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1525-L1529)

```diff
-       return null
-     }
- 
-     function Se(II, LI) {
-       return (LI - II.startMs) / 1e3
+       return AG = GV, GV.default = GV, AG
```

#### 67. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1532-L1534` → after: `L1265-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1265-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1265-L1271) · [Before (L1532-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1532-L1534)

```diff
-     function fe(II) {
-       return Math.max(.4, .1 * II)
-     }
+     function cF() {
+       if (pG) return cG;
+       pG = 1;
+       let {
+         isClean: VV,
+         my: GV
+       } = qF(), FV = oG(), kV = AF(), iV = TF();
```

#### 68. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1536-L1559` → after: `L1273-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1273-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1273-L1280) · [Before (L1536-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1536-L1559)

```diff
-     function Ge(II) {
-       return Math.max(.0625, Math.min(16, II))
-     }
-     class ue {
-       constructor(II, LI, eI, AI, XI, aI, KI) {
-         this.still = LI, this.clock = eI, this.frameDurationS = AI, this.wallNowMs = XI, this.onLoadFailed = KI, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Ae, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = ae(II), this.segmentUrls = new oL(aI), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
-       get visible() {
- ... (8 more removed lines; see GitHub link above)
+       function lV(VV, GV) {
+         let FV = new VV.constructor;
+         for (let kV in VV) {
+           if (!Object.prototype.hasOwnProperty.call(VV, kV)) continue;
+           if ("proxyCache" === kV) continue;
+           let iV = VV[kV],
+             fV = typeof iV;
+           "parent" === kV && "object" === fV ? GV && (FV[kV] = GV) : "source" === kV ? FV[kV] = iV : Array.isArray(iV) ? FV[kV] = iV.map((VV => lV(VV, FV))) : ("object" === fV && null !== iV && (iV = lV(iV)), FV[kV] = iV)
```

#### 69. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1562-L1589` → after: `L1284-L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1284-L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1284-L1292) · [Before (L1562-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1562-L1589)

```diff
-       failedAt(II) {
-         const LI = Ke(this.segments, II);
-         return null !== LI && this.failed.has(LI.sequence)
-       }
-       replaceSegments(II, LI) {
-         for (const eI of this.slots.values()) this.release(eI);
-         this.slots.clear(), this.failed.clear(), this.segments = ae(II), this.segmentUrls.reset(this.segments), this.still = LI
-       }
-       update(II) {
-         var LI, eI;
-         this.segmentUrls.update(this.segments, II, this.clock.speed);
-         const AI = Ke(this.segments, II),
-           XI = function(II, LI) {
-             const eI = II.find((II => II.startMs > LI));
-             return void 0 === eI ? null : eI.startMs - LI <= ("parts" in eI ? 15e3 : 8e3) ? eI : null
-           }(this.segments, II);
- ... (12 more removed lines; see GitHub link above)
+       class fV {
+         constructor() {
+           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[VV] = !1, this[GV] = !0;
+           for (let VV in FV)
+             if ("nodes" === VV) {
+               this.nodes = [];
+               for (let GV of FV[VV]) "function" === typeof GV.clone ? this.append(GV.clone()) : this.append(GV)
+             } else this[VV] = FV[VV]
```

#### 70. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1591-L1605` → after: `L1294-L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1294-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1294-L1299) · [Before (L1591-L1605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1591-L1605)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: II,
-           sumAbsDriftMs: LI,
-           maxAbsDriftMs: eI,
-           withinOneFrame: AI,
-           seeks: XI
-         } = this.stats;
-         return {
-           frames: II,
-           meanAbsDriftMs: 0 === II ? 0 : LI / II,
-           maxAbsDriftMs: eI,
-           withinOneFrame: 0 === II ? 1 : AI / II,
-           seeks: XI
+         addToError(VV) {
+           if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
+             let GV = this.source;
+             VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${GV.input.from}:${GV.start.line}:${GV.start.column}$&`)
+           }
+           return VV
```

#### 71. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1607-L1614` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1301-L1302) · [Before (L1607-L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1607-L1614)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         after(VV) {
+           return this.parent.insertAfter(this, VV), this
```

#### 72. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1616-L1655` → after: `L1304-L1348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1304-L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1304-L1348) · [Before (L1616-L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1616-L1655)

```diff
-       }
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const II of this.slots.values()) this.release(II);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
-       }
-       sync(II, LI) {
-         const {
-           video: eI
-         } = II;
-         if (eI.seeking) return;
-         const {
-           playing: AI,
-           speed: XI
- ... (24 more removed lines; see GitHub link above)
+         assign() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           for (let GV in VV) this[GV] = VV[GV];
+           return this
+         }
+         before(VV) {
+           return this.parent.insertBefore(this, VV), this
+         }
+         cleanRaws(VV) {
+           delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
+         }
+         clone() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+             GV = lV(this);
+           for (let FV in VV) GV[FV] = VV[FV];
+           return GV
+ ... (29 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1657-L1658` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1350-L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1350-L1351) · [Before (L1657-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1657-L1658)

```diff
-             kind: "rate",
-             playbackRate: Ge(Math.max(.5 * XI, Math.min(1.5 * XI, SI)))
+             get: (VV, GV) => "proxyOf" === GV ? VV : "root" === GV ? () => VV.root().toProxy() : VV[GV],
+             set: (VV, GV, FV) => (VV[GV] === FV || (VV[GV] = FV, "prop" !== GV && "value" !== GV && "name" !== GV && "params" !== GV && "important" !== GV && "text" !== GV || VV.markDirty()), !0)
```

#### 74. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1660-L1756` → after: `L1353-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1353-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1353-L1482) · [Before (L1660-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1660-L1756)

```diff
-         }({
-           targetS: LI,
-           currentS: eI.currentTime,
-           playing: aI,
-           speed: XI,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === KI.kind) {
-           const LI = this.seekLatencyS * XI,
-             SI = AI ? aI ? Math.min(LI, fe(XI) / 2) : LI : 0;
-           II.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, aI && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), eI.currentTime = Math.max(0, KI.mediaTimeS + SI)
-         } else "rate" === KI.kind && Math.abs(eI.playbackRate - KI.playbackRate) > .001 && (eI.playbackRate = KI.playbackRate);
-         aI && eI.paused && eI.currentTime < eI.duration ? (eI.playbackRate = Ge(XI), eI.play().catch((II => {
-           console.warn("Replay video refused to play.", II)
-         }))) : aI || eI.paused || eI.pause()
-       }
- ... (81 more removed lines; see GitHub link above)
+         }
+         markDirty() {
+           if (this[VV]) {
+             this[VV] = !1;
+             let GV = this;
+             for (; GV = GV.parent;) GV[VV] = !1
+           }
+         }
+         next() {
+           if (!this.parent) return;
+           let VV = this.parent.index(this);
+           return this.parent.nodes[VV + 1]
+         }
+         positionBy(VV, GV) {
+           let FV = this.source.start;
+           if (VV.index) FV = this.positionInside(VV.index, GV);
+ ... (114 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1759-L1814` → after: `L1486-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1486-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1486-L1496) · [Before (L1759-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1759-L1814)

```diff
-     const ye = 1 / 30,
-       Te = ["#noa-canvas", "#noa-container"];
-     class He {
-       constructor(II, LI) {
-         var eI, AI, XI, aI, KI, SI, fI, GI;
-         let uI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.gy);
-           const II = performance.now();
-           this.applySkips();
-           const LI = this.clock.timeMs();
-           this.annotations.update(LI, this.clock.speed), this.videoLayer.update(LI), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(LI)) : this.domLayer.update(LI, this.clock.playing, II);
-           const eI = this.getState();
-           (null === this.lastState || function(II, LI) {
-             return Object.keys(II).some((eI => "positionMs" === eI ? Math.floor(II.positionMs / 1e3) !== Math.floor(LI.positionMs / 1e3) : II[eI] !== LI[eI]))
-           }(eI, this.lastState)) && this.emitState(eI)
- ... (40 more removed lines; see GitHub link above)
+ 
+     function pF() {
+       if (BG) return aG;
+       BG = 1;
+       let VV = cF();
+       class GV extends VV {
+         constructor(VV) {
+           VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
+             ...VV,
+             value: String(VV.value)
+           }), super(VV), this.type = "decl"
```

#### 76. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1816-L1827` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1498-L1499) · [Before (L1816-L1827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1816-L1827)

```diff
-       }
-       getState() {
-         const II = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(II),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(II),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
```

#### 77. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1830-L1899` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1502) · [Before (L1830-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1830-L1899)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
-       togglePlay() {
- ... (54 more removed lines; see GitHub link above)
+       return aG = GV, GV.default = GV, aG
```

#### 78. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1904-L1913` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1505-L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1505-L1524) · [Before (L1904-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1904-L1913)

```diff
-     function Je(II) {
-       let {
-         label: LI,
-         held: eI,
-         wide: AI = !1
-       } = II;
-       return (0, JI.jsx)("span", {
-         className: `brv-key${eI?" brv-key-held":""}${AI?" brv-key-wide":""}`,
-         children: LI
-       })
+     function aF() {
+       if (DG) return mG;
+       DG = 1;
+       return mG = {
+         nanoid: function() {
+           let VV = "",
+             GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return VV
+         },
+         customAlphabet: function(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let FV = "",
+               kV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV;
+             for (; kV--;) FV += VV[Math.random() * VV.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1926-L1965` → after: `L1527-L1587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1527-L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1527-L1587) · [Before (L1926-L1965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1926-L1965)

```diff
-     function he(II) {
-       const [LI, eI] = (0, AI.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, AI.useEffect)((() => {
-         let LI = 0,
-           AI = "";
-         const XI = () => {
-           LI = requestAnimationFrame(XI);
-           const aI = II.timeline.toTime(II.getPositionMs()),
-             {
-               actions: KI,
-               keys: SI
-             } = II.input,
-             TI = function(II, LI) {
- ... (24 more removed lines; see GitHub link above)
+     function BF() {
+       if (UG) return CG;
+       UG = 1;
+       let {
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         existsSync: FV,
+         readFileSync: kV
+       } = gG, {
+         dirname: iV,
+         join: lV
+       } = gG;
+       class fV {
+         constructor(VV, GV) {
+           if (!1 === GV.map) return;
+ ... (45 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1967-L1976` → after: `L1589-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1589-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1589-L1603) · [Before (L1967-L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1967-L1976)

```diff
-               }))
-             }(SI, aI, ve, ce),
-             vI = `${TI};${HI.map((II=>uI(II))).join(",")}`;
-           vI !== AI && (AI = vI, eI({
-             bits: TI,
-             presses: HI
-           }))
-         };
-         return XI(), () => {
-           cancelAnimationFrame(LI)
+               }
+             }
+           } else {
+             if (this.inline) return this.decodeInline(this.annotation);
+             if (this.annotation) {
+               let VV = this.annotation;
+               return FV && (VV = lV(iV(FV), VV)), this.loadFile(VV)
+             }
+           }
+         }
+         startWith(VV, GV) {
+           return !!VV && VV.substr(0, GV.length) === GV
+         }
+         withContent() {
+           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
```

#### 81. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1978` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1605-L1606) · [Before (L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1978)

```diff
-       }), [II]), LI
+       }
+       return CG = fV, fV.default = fV, CG
```

#### 82. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1981` → after: `L1609-L1611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1609-L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1609-L1611) · [Before (L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1981)

```diff
-     function pe(II) {
+     function mF() {
+       if (EG) return JG;
+       EG = 1;
```

#### 83. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1983-L2053` → after: `L1613-L1746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1613-L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1613-L1746) · [Before (L1983-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L1983-L2053)

```diff
-         controller: LI,
-         labels: eI
-       } = II;
-       const {
-         bits: AI,
-         presses: XI
-       } = he(LI), aI = II => function(II, LI) {
-         return 0 !== (II & 1 << KI.indexOf(LI))
-       }(AI, II);
-       return (0, JI.jsxs)("div", {
-         className: "brv-input",
-         "aria-hidden": !0,
-         children: [(0, JI.jsx)("div", {
-           className: "brv-input-slot",
-           children: XI.map((II => {
-             const LI = HI(II.code);
- ... (55 more removed lines; see GitHub link above)
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         fileURLToPath: FV,
+         pathToFileURL: kV
+       } = gG, {
+         isAbsolute: iV,
+         resolve: lV
+       } = gG, {
+         nanoid: fV
+       } = aF(), KV = gG, yV = oG(), IV = BF(), dV = Symbol("fromOffsetCache"), XV = Boolean(VV && GV), MV = Boolean(lV && iV);
+       class LV {
+         constructor(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
+           if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, GV.from && (!MV || /^\w+:\/\//.test(GV.from) || iV(GV.from) ? this.file = GV.from : this.file = lV(GV.from)), MV &&  … [truncated]
+ ... (118 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2074` → after: `L1749-L1751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1749-L1751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1749-L1751) · [Before (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2074)

```diff
-     function de(II) {
+     function DF() {
+       if (rG) return uG;
+       rG = 1;
```

#### 85. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2076-L2084` → after: `L1753-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1753-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1753-L1927) · [Before (L2076-L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2076-L2084)

```diff
-         path: LI
-       } = II;
-       return (0, JI.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, JI.jsx)("path", {
-           d: LI
-         })
-       })
+         SourceMapConsumer: VV,
+         SourceMapGenerator: GV
+       } = gG, {
+         dirname: FV,
+         relative: kV,
+         resolve: iV,
+         sep: lV
+       } = gG, {
+         pathToFileURL: fV
+       } = gG, KV = mF(), yV = Boolean(VV && GV), IV = Boolean(FV && iV && kV && lV);
+       return uG = class {
+         constructor(VV, GV, FV, kV) {
+           this.stringify = VV, this.mapOpts = FV.map || {}, this.root = GV, this.opts = FV, this.css = kV, this.originalCSS = kV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = ne … [truncated]
+         }
+         addAnnotation() {
+           let VV;
+ ... (159 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2092-L2105` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1930-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1930-L1939) · [Before (L2092-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2092-L2105)

```diff
-     function we(II) {
-       let {
-         label: LI,
-         onClick: eI,
-         children: AI
-       } = II;
-       return (0, JI.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: LI,
-         "aria-label": LI,
-         onClick: eI,
-         children: AI
-       })
+     function CF() {
+       if (WG) return ZG;
+       WG = 1;
+       let VV = cF();
+       class GV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "comment"
+         }
+       }
+       return ZG = GV, GV.default = GV, ZG
```

#### 87. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2108-L2113` → after: `L1942-L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1942-L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1942-L1951) · [Before (L2108-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2108-L2113)

```diff
-     function me(II) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === II ? document.exitFullscreen() : II.requestFullscreen()).catch((II => {
-         console.warn("Couldn't toggle fullscreen.", II)
-       }))
-     }
+     function UF() {
+       if (SG) return vG;
+       SG = 1;
+       let VV, GV, FV, kV, {
+           isClean: iV,
+           my: lV
+         } = qF(),
+         fV = pF(),
+         KV = CF(),
+         yV = cF();
```

#### 88. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2115-L2248` → after: `L1953-L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1953-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L1953-L2078) · [Before (L2115-L2248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2115-L2248)

```diff
-     function Ue(II) {
-       let {
-         data: LI,
-         className: eI,
-         autoPlay: XI = !1,
-         options: aI,
-         labels: KI = ze,
-         onController: SI
-       } = II;
-       const fI = (0, AI.useRef)(null),
-         GI = (0, AI.useRef)(null),
-         uI = (0, AI.useRef)(aI);
-       uI.current = aI;
-       const yI = (0, AI.useRef)(XI);
-       yI.current = XI;
-       const TI = (0, AI.useRef)(SI);
- ... (118 more removed lines; see GitHub link above)
+       function IV(VV) {
+         return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
+       }
+ 
+       function dV(VV) {
+         if (VV[iV] = !1, VV.proxyOf.nodes)
+           for (let GV of VV.proxyOf.nodes) dV(GV)
+       }
+       class XV extends yV {
+         append() {
+           for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+           for (let kV of GV) {
+             let VV = this.normalize(kV, this.last);
+             for (let GV of VV) this.proxyOf.nodes.push(GV)
+           }
+           return this.markDirty(), this
+ ... (110 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2250-L2252` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2080) · [Before (L2250-L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2250-L2252)

```diff
-           }(HI, LI, cI, {
-             root: II.currentTarget,
-             toggleKeys: dI
+             return !1 !== kV && GV.walk && (kV = GV.walk(VV)), kV
```

#### 90. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2254-L2347` → after: `L2082-L2134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2082-L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2082-L2134) · [Before (L2254-L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2254-L2347)

```diff
-         },
-         children: [(0, JI.jsxs)("div", {
-           ref: fI,
-           className: "brv-viewport",
-           onClick: () => {
-             null === HI || void 0 === HI || HI.togglePlay()
-           },
-           children: [null !== cI && null !== cI.notice && (0, JI.jsx)("div", {
-             className: "brv-overlay",
-             children: KI[cI.notice]
-           }), null !== HI && pI && wI && (0, JI.jsx)(pe, {
-             controller: HI,
-             labels: KI
-           })]
-         }), null !== HI && null !== cI && (0, JI.jsxs)(JI.Fragment, {
-           children: [(0, JI.jsx)(CI, {
- ... (78 more removed lines; see GitHub link above)
+         }
+         walkAtRules(VV, GV) {
+           return GV ? VV instanceof RegExp ? this.walk(((FV, kV) => {
+             if ("atrule" === FV.type && VV.test(FV.name)) return GV(FV, kV)
+           })) : this.walk(((FV, kV) => {
+             if ("atrule" === FV.type && FV.name === VV) return GV(FV, kV)
+           })) : (GV = VV, this.walk(((VV, FV) => {
+             if ("atrule" === VV.type) return GV(VV, FV)
+           })))
+         }
+         walkComments(VV) {
+           return this.walk(((GV, FV) => {
+             if ("comment" === GV.type) return VV(GV, FV)
+           }))
+         }
+         walkDecls(VV, GV) {
+ ... (37 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2352-L2386` → after: `L2137-L2146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2137-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2137-L2146) · [Before (L2352-L2386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2352-L2386)

```diff
-     function Fe(II) {
-       let {
-         gameAnalyticsId: LI,
-         recordingId: eI,
-         userContext: XI,
-         autoPlay: aI
-       } = II;
-       const {
-         t: KI
-       } = (0, mI.C)(), [SI, fI] = (0, AI.useState)({
-         status: "loading"
-       }), [GI, uI] = (0, AI.useState)(0), yI = (0, AI.useMemo)((() => function(II) {
-         return {
-           play: II("studio:replayPlay"),
-           pause: II("studio:replayPause"),
-           speed: II("studio:replaySpeed"),
- ... (19 more removed lines; see GitHub link above)
+     function JF() {
+       if (HG) return PG;
+       HG = 1;
+       let VV, GV, FV = UF();
+       class kV extends FV {
+         constructor(VV) {
+           super({
+             type: "document",
+             ...VV
+           }), this.nodes || (this.nodes = [])
```

#### 92. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2388-L2398` → after: `L2148-L2150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2148-L2150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2148-L2150) · [Before (L2388-L2398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2388-L2398)

```diff
-       }(KI)), [KI]), TI = (0, AI.useMemo)((() => ({
-         resourceHosts: We,
-         loadTelemetryChunk: lI.C,
-         refreshUrls: async () => (0, lI.t)(await se.d.getReplay(XI, LI, eI)),
-         segmentUrls: {
-           load: async II => (await se.d.getReplaySegmentUrls(XI, LI, eI, II, [])).videoSegments,
-           maxSequences: DI.e
-         },
-         telemetryUrls: {
-           load: async II => (await se.d.getReplaySegmentUrls(XI, LI, eI, [], II)).telemetrySegments,
-           maxSequences: DI.j
+         toResult() {
+           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new VV(new GV, this, FV).stringify()
```

#### 93. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2400-L2455` → after: `L2152-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2152-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2152-L2157) · [Before (L2400-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2400-L2455)

```diff
-       })), [LI, eI]);
-       return (0, AI.useEffect)((() => {
-         let II = !1;
-         return fI({
-           status: "loading"
-         }), (0, lI.G)({
-           getReplay: () => se.d.getReplay(XI, LI, eI),
-           loadDomEvents: lI.A,
-           onPreparing: () => {
-             fI({
-               status: "preparing"
-             })
-           },
-           wait: II => new Promise((LI => {
-             setTimeout(LI, II)
-           })),
- ... (40 more removed lines; see GitHub link above)
+       }
+       return kV.registerLazyResult = GV => {
+         VV = GV
+       }, kV.registerProcessor = VV => {
+         GV = VV
+       }, PG = kV, kV.default = kV, PG
```

#### 94. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2458-L2476` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2160-L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2160-L2166) · [Before (L2458-L2476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2458-L2476)

```diff
-     function le(II) {
-       let {
-         onPlay: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, mI.C)();
-       return (0, JI.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": eI("general:play"),
-         onClick: LI,
-         children: (0, JI.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, JI.jsx)(FI.d, {
-             name: "play"
- ... (3 more removed lines; see GitHub link above)
+     function EF() {
+       if (xG) return nG;
+       xG = 1;
+       let VV = {};
+       return nG = function(GV) {
+         VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
+       }
```

#### 95. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2506-L2536` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2169-L2189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2169-L2189) · [Before (L2506-L2536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2506-L2536)

```diff
-     function je(II) {
-       let {
-         item: LI,
-         selected: eI,
-         onSelect: AI
-       } = II;
-       const {
-         t: XI
-       } = (0, mI.C)(), KI = (0, lI.q)(LI);
-       return (0, JI.jsxs)("button", {
-         type: "button",
-         className: aI()("StudioReplayListItem", {
-           StudioReplayListItemSelected: eI
-         }),
-         onClick: AI,
-         children: [(0, JI.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+     function uF() {
+       if (NG) return sG;
+       NG = 1;
+       class VV {
+         constructor(VV) {
+           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
+             let VV = GV.node.rangeBy(GV);
+             this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
+           }
+           for (let FV in GV) this[FV] = GV[FV]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2539-L2564` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2192-L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2192-L2216) · [Before (L2539-L2564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2539-L2564)

```diff
-     function Qe(II) {
-       let {
-         gameAnalyticsId: LI,
-         userContext: eI,
-         availability: AI
-       } = II;
-       const {
-         t: XI
-       } = (0, mI.C)();
-       return "on" === AI ? (0, JI.jsx)(ie, {
-         gameAnalyticsId: LI,
-         userContext: eI
-       }) : "failed" === AI ? (0, JI.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, JI.jsx)(FI.d, {
-           name: "face-dizzy"
- ... (10 more removed lines; see GitHub link above)
+     function rF() {
+       if (bG) return zG;
+       bG = 1;
+       let VV = uF();
+       class GV {
+         constructor(VV, GV, FV) {
+           this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(GV) {
+           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
+           let kV = new VV(GV, FV);
+           return this.messages.push(kV), kV
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2567-L2599` → after: `L2219-L2235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2219-L2235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2219-L2235) · [Before (L2567-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2567-L2599)

```diff
-     function ie(II) {
-       var LI, eI;
-       let {
-         gameAnalyticsId: XI,
-         userContext: KI
-       } = II;
-       const {
-         t: SI
-       } = (0, mI.C)(), fI = function(II, LI) {
-         const {
-           t: eI
-         } = (0, mI.C)(), [XI, aI] = (0, AI.useState)({
-           status: "loading"
-         });
-         return (0, AI.useEffect)((() => {
-           let AI = !1;
- ... (17 more removed lines; see GitHub link above)
+     function ZF() {
+       if (GF) return VF;
+       GF = 1;
+       let VV = UF();
+       class GV extends VV {
+         constructor(VV) {
+           super(VV), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return VF = GV, GV.default = GV, VV.registerAtRule(GV), VF
+ ... (1 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2601-L2606` → after: `L2237-L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2237-L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2237-L2260) · [Before (L2601-L2606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2601-L2606)

```diff
-       function OI(II) {
-         II === hI && II === BI || (DI.current = null, wI.current = !0, dI(!0), pI(II), uI((LI => {
-           (0, UI.j)(LI, De, II)
-         }), {
-           push: !0
-         }))
+     function WF() {
+       if (kF) return FF;
+       kF = 1;
+       let VV, GV, FV = UF();
+       class kV extends FV {
+         constructor(VV) {
+           super(VV), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(VV, GV, FV) {
+           let kV = super.normalize(VV);
+           if (GV)
+             if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
+             else if (this.first !== GV)
+             for (let iV of kV) iV.raws.before = GV.raws.before;
+           return kV
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2609-L2613` → after: `L2269-L11240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2269-L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/335.js#L2269-L11240) · [Before (L2609-L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/335.js#L2609-L2613)

```diff
-       function MI(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         BI !== hI && (DI.current = BI), uI((eI => {
-           (0, UI.j)(eI, De, BI), (0, UI.j)(eI, Oe, (0, lI.i)(II)), LI && (0, UI.j)(eI, Me, null)
-         }))
+     function vF() {
+       if (lF) return iF;
+       lF = 1;
+       let VV = {
+         comma: GV => VV.split(GV, [","], !0),
+         space: GV => VV.split(GV, [" ", "\n", "\t"]),
+         split(VV, GV, FV) {
+           let kV = [],
+             iV = "",
+             lV = !1,
+             fV = 0,
+             KV = !1,
+             yV = "",
+             IV = !1;
+           for (let dV of VV) IV ? IV = !1 : "\\" === dV ? IV = !0 : KV ? dV === yV && (KV = !1) : '"' === dV || "'" === dV ? (KV = !0, yV = dV) : "(" === dV ? fV += 1 : ")" === dV ? fV > 0 && (fV -= 1) : 0 === fV && GV.includes(dV) && (lV = !0), lV ? ("" !== iV && kV.push(iV.trim … [truncated]
+           return (FV || "" !== iV) && kV.push(iV.trim()), kV
+ ... (8956 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/336.js#L4-L6) · [Before (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/336.js#L5-L10)

```diff
-   43799: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => WK,
-       f: () => FK,
-       i: () => lK,
-       j: () => Sf
+   43870: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       PRESET_SOURCES: () => kV
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L28-L11240` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L9-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/336.js#L9-L37) · [Before (L28-L11240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/336.js#L28-L11240)

```diff
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       uI = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       yI = {},
-       TI = {};
- 
-     function HI(II) {
-       if (yI[II]) return yI[II];
- ... (11197 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/337.js#L5) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/337.js#L4)

```diff
-   43830: (II, LI, eI) => {
+   43882: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L7-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/337.js#L7-L24) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/337.js#L6)

```diff
-       PRESET_SOURCES: () => AI
+       FirebaseError: () => kV.b,
+       SDK_VERSION: () => kV.f,
+       _DEFAULT_ENTRY_NAME: () => kV.h,
+       _addComponent: () => kV.k,
+       _addOrOverwriteComponent: () => kV.m,
+       _apps: () => kV.q,
+       _clearComponents: () => kV.t,
+       _components: () => kV.v,
+       _getProvider: () => kV.x,
+       _registerComponent: () => kV.B,
+       _removeServiceInstance: () => kV.E,
+       deleteApp: () => kV.F,
+       getApp: () => kV.M,
+       getApps: () => kV.I,
+       initializeApp: () => kV.Q,
+       onLog: () => kV.S,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L39` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/337.js#L26-L27) · [Before (L8-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/337.js#L8-L39)

```diff
-     const AI = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
- ... (16 more removed lines; see GitHub link above)
+     var kV = FV(43889);
+     (0, kV.W)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/338.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/338.js#L1)

```diff
- /*! For license information please see 72s1ex.338.62d22099.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.338.aa4994e0.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5-L24` → after: `L5-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/338.js#L5-L30) · [Before (L5-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/338.js#L5-L24)

```diff
-   43838: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       FirebaseError: () => AI.c,
-       SDK_VERSION: () => AI.d,
-       _DEFAULT_ENTRY_NAME: () => AI.e,
-       _addComponent: () => AI.f,
-       _addOrOverwriteComponent: () => AI.j,
-       _apps: () => AI.k,
-       _clearComponents: () => AI.n,
-       _components: () => AI.q,
-       _getProvider: () => AI.r,
-       _registerComponent: () => AI.v,
-       _removeServiceInstance: () => AI.x,
-       deleteApp: () => AI.z,
-       getApp: () => AI.E,
-       getApps: () => AI.D,
- ... (4 more removed lines; see GitHub link above)
+   43900: (VV, GV, FV) => {
+     FV.d(GV, {
+       $: () => gV,
+       A: () => XV,
+       B: () => dV,
+       D: () => MV,
+       H: () => WV,
+       L: () => jV,
+       P: () => eV,
+       T: () => TV,
+       U: () => YV,
+       Y: () => wV,
+       Z: () => RV,
+       cb: () => BV,
+       e: () => LV,
+       f: () => qV,
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L27` → after: `L32-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L32-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/338.js#L32-L1233) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/338.js#L26-L27)

```diff
-     var AI = eI(43843);
-     (0, AI.M)("firebase", "9.23.0", "app")
+     const kV = function(VV) {
+         const GV = [];
+         let FV = 0;
+         for (let kV = 0; kV < VV.length; kV++) {
+           let iV = VV.charCodeAt(kV);
+           iV < 128 ? GV[FV++] = iV : iV < 2048 ? (GV[FV++] = iV >> 6 | 192, GV[FV++] = 63 & iV | 128) : 55296 === (64512 & iV) && kV + 1 < VV.length && 56320 === (64512 & VV.charCodeAt(kV + 1)) ? (iV = 65536 + ((1023 & iV) << 10) + (1023 & VV.charCodeAt(++kV)), GV[FV++] = iV >> 1 … [truncated]
+         }
+         return GV
+       },
+       iV = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (1186 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1)

```diff
- /*! For license information please see 72s1ex.339.d9f9983c.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.339.cb394a16.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L5-L30` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L5-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L5-L18) · [Before (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L5-L30)

```diff
-   43859: (II, LI, eI) => {
-     eI.d(LI, {
-       $: () => pI,
-       A: () => nI,
-       D: () => yI,
-       G: () => uI,
-       K: () => TI,
-       M: () => VI,
-       Q: () => vI,
-       U: () => JI,
-       W: () => UI,
-       Y: () => hI,
-       c: () => HI,
-       cb: () => cI,
-       fb: () => BI,
-       g: () => wI,
- ... (10 more removed lines; see GitHub link above)
+   43918: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getAnalytics: () => xG,
+       getGoogleAnalyticsClientId: () => bG,
+       initializeAnalytics: () => sG,
+       isSupported: () => NG,
+       logEvent: () => FF,
+       setAnalyticsCollectionEnabled: () => VF,
+       setConsent: () => kF,
+       setCurrentScreen: () => zG,
+       setDefaultEventParameters: () => GF,
+       setUserId: () => hG,
+       setUserProperties: () => QG,
+       settings: () => HG
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L32-L438` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L20-L23) · [Before (L32-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L32-L438)

```diff
-     const AI = function(II) {
-         const LI = [];
-         let eI = 0;
-         for (let AI = 0; AI < II.length; AI++) {
-           let XI = II.charCodeAt(AI);
-           XI < 128 ? LI[eI++] = XI : XI < 2048 ? (LI[eI++] = XI >> 6 | 192, LI[eI++] = 63 & XI | 128) : 55296 === (64512 & XI) && AI + 1 < II.length && 56320 === (64512 & II.charCodeAt(AI + 1)) ? (XI = 65536 + ((1023 & XI) << 10) + (1023 & II.charCodeAt(++AI)), LI[eI++] = XI >> 1 … [truncated]
-         }
-         return LI
-       },
-       XI = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (391 more removed lines; see GitHub link above)
+     var kV = FV(43889),
+       iV = FV(43909),
+       lV = FV(43900),
+       fV = FV(43897);
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L539-L583` → after: `L124-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L124-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L124-L129) · [Before (L539-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L539-L583)

```diff
-     class CI {
-       constructor(II) {
-         this.container = II
-       }
-       getPlatformInfoString() {
-         return this.container.getProviders().map((II => {
-           if (function(II) {
-               const LI = II.getComponent();
-               return "VERSION" === (null === LI || void 0 === LI ? void 0 : LI.type)
-             }(II)) {
-             const LI = II.getImmediate();
-             return `${LI.library}/${LI.version}`
-           }
-           return null
-         })).filter((II => II)).join(" ")
-       }
- ... (29 more removed lines; see GitHub link above)
+     const qV = "@firebase/installations",
+       AV = "0.6.4",
+       TV = 1e4,
+       cV = `w:${AV}`,
+       pV = "FIS_v2",
+       aV = 36e5,
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L585-L610` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L131-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L131-L136) · [Before (L585-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L585-L610)

```diff
-         [wI]: "fire-core",
-         [sI]: "fire-core-compat",
-         [FI]: "fire-analytics",
-         [WI]: "fire-analytics-compat",
-         [nI]: "fire-app-check",
-         [lI]: "fire-app-check-compat",
-         [DI]: "fire-auth",
-         [OI]: "fire-auth-compat",
-         [MI]: "fire-rtdb",
-         [NI]: "fire-rtdb-compat",
-         [ZI]: "fire-fn",
-         [jI]: "fire-fn-compat",
-         [QI]: "fire-iid",
-         [iI]: "fire-iid-compat",
-         [VI]: "fire-fcm",
-         [EI]: "fire-fcm-compat",
- ... (10 more removed lines; see GitHub link above)
+         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
+         "not-registered": "Firebase Installation is not registered.",
+         "installation-not-found": "Firebase Installation not found.",
+         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
+         "app-offline": "Could not process request. Application offline.",
+         "delete-pending-registration": "Can't delete installation while there is a pending registration request."
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L612-L613` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L138) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L612-L613)

```diff
-       IL = new Map,
-       LL = new Map;
+       mV = new lV.f("installations", "Installations", BV);
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L615-L620` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L140-L141) · [Before (L615-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L615-L620)

```diff
-     function eL(II, LI) {
-       try {
-         II.container.weI(LI)
-       } catch (eI) {
-         UI.debug(`Component ${LI.name} failed to register with FirebaseApp ${II.name}`, eI)
-       }
+     function DV(VV) {
+       return VV instanceof lV.h && VV.code.includes("request-failed")
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L623-L624` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L144-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L144-L148) · [Before (L623-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L623-L624)

```diff
-     function AL(II, LI) {
-       II.container.addOrOverwriteComponent(LI)
+     function CV(VV) {
+       let {
+         projectId: GV
+       } = VV;
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${GV}/installations`
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L628-L632` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L152-L158) · [Before (L628-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L628-L632)

```diff
-       const LI = II.name;
-       if (LL.has(LI)) return UI.debug(`There were multiple attempts to register component ${LI}.`), !1;
-       LL.set(LI, II);
-       for (const eI of IL.values()) eL(eI, II);
-       return !0
+       return {
+         token: VV.token,
+         requestStatus: 2,
+         expiresIn: (GV = VV.expiresIn, Number(GV.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var GV
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L634-L639` → after: `L160-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L160-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L160-L167) · [Before (L634-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L634-L639)

```diff
- 
-     function aL(II, LI) {
-       const eI = II.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return eI && eI.triggerHeartbeat(), II.container.getProvider(LI)
+     async function JV(VV, GV) {
+       const FV = (await GV.json()).error;
+       return mV.create("request-failed", {
+         requestName: VV,
+         serverCode: FV.code,
+         serverMessage: FV.message,
+         serverStatus: FV.status
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L642-L644` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L170-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L170-L178) · [Before (L642-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L642-L644)

```diff
-     function KL(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kI;
-       aL(II, LI).clearInstance(eI)
+     function EV(VV) {
+       let {
+         apiKey: GV
+       } = VV;
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": GV
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L647-L648` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L181-L188) · [Before (L647-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L647-L648)

```diff
-     function SL() {
-       LL.clear()
+     function uV(VV, GV) {
+       let {
+         refreshToken: FV
+       } = GV;
+       const kV = EV(VV);
+       return kV.append("Authorization", function(VV) {
+         return `${pV} ${VV}`
+       }(FV)), kV
```

#### 13. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L650-L696` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L190-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L190-L192) · [Before (L650-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L650-L696)

```diff
-     const fL = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       GL = new aI.g("app", "Firebase", fL);
-     class uL {
-       constructor(II, LI, eI) {
- ... (31 more removed lines; see GitHub link above)
+     async function rV(VV) {
+       const GV = await VV();
+       return GV.status >= 500 && GV.status < 600 ? VV() : GV
```

#### 14. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L701-L727` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L196-L198) · [Before (L701-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L701-L727)

```diff
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         eI = II;
-       if ("object" !== typeof LI) {
-         LI = {
-           name: LI
-         }
-       }
-       const XI = Object.assign({
-           name: kI,
-           automaticDataCollectionEnabled: !1
-         }, LI),
-         KI = XI.name;
-       if ("string" !== typeof KI || !KI) throw GL.create("bad-app-name", {
-         appName: String(KI)
-       });
-       if (eI || (eI = (0, aI.D)()), !eI) throw GL.create("no-options");
- ... (11 more removed lines; see GitHub link above)
+       return new Promise((GV => {
+         setTimeout(GV, VV)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L731-L737` → after: `L203-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L203-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L203-L214) · [Before (L731-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L731-L737)

```diff
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kI;
-       const LI = IL.get(II);
-       if (!LI && II === kI && (0, aI.D)()) return TL();
-       if (!LI) throw GL.create("no-app", {
-         appName: II
-       });
-       return LI
+       try {
+         const VV = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(VV), VV[0] = 112 + VV[0] % 16;
+         const GV = function(VV) {
+           const GV = (FV = VV, btoa(String.fromCharCode(...FV)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var FV;
+           return GV.substr(0, 22)
+         }(VV);
+         return WV.test(GV) ? GV : ""
+       } catch (VV) {
+         return ""
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L740-L745` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L217-L218) · [Before (L740-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L740-L745)

```diff
-     function vL() {
-       return Array.from(IL.values())
-     }
-     async function cL(II) {
-       const LI = II.name;
-       IL.has(LI) && (IL.delete(LI), await Promise.all(II.container.getProviders().map((II => II.delete()))), II.isDeleted = !0)
+     function SV(VV) {
+       return `${VV.appName}!${VV.appId}`
```

#### 17. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L748-L761` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L222-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L222-L232) · [Before (L748-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L748-L761)

```diff
-     function JL(II, LI, eI) {
-       var XI;
-       let aI = null !== (XI = oI[II]) && void 0 !== XI ? XI : II;
-       eI && (aI += `-${eI}`);
-       const KI = aI.match(/\s|\//),
-         SI = LI.match(/\s|\//);
-       if (KI || SI) {
-         const II = [`Unable to register library "${aI}" with version "${LI}":`];
-         return KI && II.push(`library name "${aI}" contains illegal characters (whitespace or "/")`), KI && SI && II.push("and"), SI && II.push(`version name "${LI}" contains illegal characters (whitespace or "/")`), void UI.warn(II.join(" "))
-       }
-       XL(new AI.i(`${aI}-version`, (() => ({
-         library: aI,
-         version: LI
-       })), "VERSION"))
+     function HV(VV, GV) {
+       const FV = SV(VV);
+       nV(FV, GV),
+         function(VV, GV) {
+           const FV = sV();
+           FV && FV.postMessage({
+             key: VV,
+             fid: GV
+           });
+           NV()
+         }(FV, GV)
```

#### 18. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L765-L766` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L236-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L236-L238) · [Before (L765-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L765-L766)

```diff
-       if (null !== II && "function" !== typeof II) throw GL.create("invalid-log-argument");
-       (0, XI.j)(II, LI)
+       const FV = PV.get(VV);
+       if (FV)
+         for (const kV of FV) kV(GV)
```

#### 19. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L769-L770` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L242-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L242-L245) · [Before (L769-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L769-L770)

```diff
-     function hL(II) {
-       (0, XI.i)(II)
+     function sV() {
+       return !xV && "BroadcastChannel" in self && (xV = new BroadcastChannel("[Firebase] FID Change"), xV.onmessage = VV => {
+         nV(VV.data.key, VV.data.fid)
+       }), xV
```

#### 20. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L772` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L247-L251) · [Before (L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L772)

```diff
-     const pL = "firebase-heartbeat-store";
+ 
+     function NV() {
+       0 === PV.size && xV && (xV.close(), xV = null)
+     }
+     const zV = "firebase-installations-store";
```

#### 21. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L786-L788` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L265-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L265-L267) · [Before (L786-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L786-L788)

```diff
-           AI(JI(KI.result), II.oldVersion, II.newVersion, JI(KI.transaction), II)
-         })), eI && KI.addEventListener("blocked", (II => eI(II.oldVersion, II.newVersion, II))), SI.then((II => {
-           aI && II.addEventListener("close", (() => aI())), XI && II.addEventListener("versionchange", (II => XI(II.oldVersion, II.newVersion, II)))
+           kV(gV(fV.result), VV.oldVersion, VV.newVersion, gV(fV.transaction))
+         })), FV && fV.addEventListener("blocked", (() => FV())), KV.then((VV => {
+           lV && VV.addEventListener("close", (() => lV())), iV && VV.addEventListener("versionchange", (() => iV()))
```

#### 22. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L790` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L269) · [Before (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L790)

```diff
-       }("firebase-heartbeat-database", 1, {
+       }("firebase-installations-database", 1, {
```

#### 23. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L794-L798` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L273) · [Before (L794-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L794-L798)

```diff
-       }).catch((II => {
-         throw GL.create("idb-open", {
-           originalErrorMessage: II.message
-         })
-       }))), zL
+       })), bV
```

#### 24. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L801-L813` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L276-L280) · [Before (L801-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L801-L813)

```diff
-       try {
-         const eI = (await dL()).transaction(pL, "readwrite"),
-           AI = eI.objectStore(pL);
-         await AI.put(LI, wL(II)), await eI.done
-       } catch (eI) {
-         if (eI instanceof aI.j) UI.warn(eI.message);
-         else {
-           const II = GL.create("idb-set", {
-             originalErrorMessage: null === eI || void 0 === eI ? void 0 : eI.message
-           });
-           UI.warn(II.message)
-         }
-       }
+       const FV = SV(VV),
+         kV = (await hV()).transaction(zV, "readwrite"),
+         iV = kV.objectStore(zV),
+         lV = await iV.get(FV);
+       return await iV.put(GV, FV), await kV.done, lV && lV.fid === GV.fid || HV(VV, GV.fid), GV
```

#### 25. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L815-L817` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L282-L285) · [Before (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L815-L817)

```diff
- 
-     function wL(II) {
-       return `${II.name}!${II.options.appId}`
+     async function VG(VV) {
+       const GV = SV(VV),
+         FV = (await hV()).transaction(zV, "readwrite");
+       await FV.objectStore(zV).delete(GV), await FV.done
```

#### 26. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L819-L851` → after: `L287-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L287-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L287-L310) · [Before (L819-L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L819-L851)

```diff
-     class mL {
-       constructor(II) {
-         this.container = II, this._heartbeatsCache = null;
-         const LI = this.container.getProvider("app").getImmediate();
-         this.meI = new sL(LI), this._heartbeatsCachePromise = this.meI.read().then((II => (this._heartbeatsCache = II, II)))
-       }
-       async triggerHeartbeat() {
-         const II = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           LI = UL();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== LI && !this._heartbeatsCache.heartbeats.some((II => II.date === LI))) return this._heartbeatsCache.heartbeats.push({
-           date: LI,
-           agent: II
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((II => {
-           const LI = new Date(II.date).valueOf();
-           return Date.now() - LI <= 2592e6
-         })), this.meI.overwrite(this._heartbeatsCache)
- ... (17 more removed lines; see GitHub link above)
+     async function GG(VV, GV) {
+       const FV = SV(VV),
+         kV = (await hV()).transaction(zV, "readwrite"),
+         iV = kV.objectStore(zV),
+         lV = await iV.get(FV),
+         fV = GV(lV);
+       return void 0 === fV ? await iV.delete(FV) : await iV.put(fV, FV), await kV.done, !fV || lV && lV.fid === fV.fid || HV(VV, fV.fid), fV
+     }
+     async function FG(VV) {
+       let GV;
+       const FV = await GG(VV.appConfig, (FV => {
+         const kV = function(VV) {
+             const GV = VV || {
+               fid: vV(),
+               registrationStatus: 0
+             };
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L860` → after: `L313-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L313-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L313-L370) · [Before (L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L860)

```diff
-               AI = AI.slice(1)
+               const FV = {
+                   fid: GV.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 kV = async function(VV, GV) {
+                   try {
+                     const FV = await async function(VV, GV) {
+                       let {
+                         appConfig: FV,
+                         heartbeatServiceProvider: kV
+                       } = VV, {
+                         fid: iV
+                       } = GV;
+                       const lV = CV(FV),
+                         fV = EV(FV),
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L862-L864` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L372-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L372-L376) · [Before (L862-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L862-L864)

```diff
-             return {
-               heartbeatsToSend: eI,
-               unsentEntries: AI
+             return 1 === GV.registrationStatus ? {
+               installationEntry: GV,
+               registrationPromise: kG(VV)
+             } : {
+               installationEntry: GV
```

#### 29. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L866-L871` → after: `L378-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L378-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L378-L385) · [Before (L866-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L866-L871)

```diff
-           }(this._heartbeatsCache.heartbeats),
-           AI = (0, aI.r)(JSON.stringify({
-             version: 2,
-             heartbeats: LI
-           }));
-         return this._heartbeatsCache.lastSentHeartbeatDate = II, eI.length > 0 ? (this._heartbeatsCache.heartbeats = eI, await this.meI.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.meI.overwrite(this._heartbeatsCache)), AI
+           }(VV, kV);
+         return GV = iV.registrationPromise, iV.installationEntry
+       }));
+       return "" === FV.fid ? {
+         installationEntry: await GV
+       } : {
+         installationEntry: FV,
+         registrationPromise: GV
```

#### 30. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L875-L876` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L401-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L401-L405) · [Before (L875-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L875-L876)

```diff
-     function UL() {
-       return (new Date).toISOString().substring(0, 10)
+     function iG(VV) {
+       return GG(VV, (VV => {
+         if (!VV) throw mV.create("installation-not-found");
+         return lG(VV)
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L878-L880` → after: `L407-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L407-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L407-L432) · [Before (L878-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L878-L880)

```diff
-     class sL {
-       constructor(II) {
-         this.app = II, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+ 
+     function lG(VV) {
+       return 1 === (GV = VV).registrationStatus && GV.registrationTime + TV < Date.now() ? {
+         fid: VV.fid,
+         registrationStatus: 0
+       } : VV;
+       var GV
+     }
+     async function fG(VV, GV) {
+       let {
+         appConfig: FV,
+         heartbeatServiceProvider: kV
+       } = VV;
+       const iV = function(VV, GV) {
+           let {
+             fid: FV
+ ... (10 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L882-L883` → after: `L434-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L434-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L434-L447) · [Before (L882-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L882-L883)

```diff
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, aI.$)() && (0, aI.ob)().then((() => !0)).catch((() => !1))
+       const KV = {
+           installation: {
+             sdkVersion: cV,
+             appId: FV.appId
+           }
+         },
+         yV = {
+           method: "POST",
+           headers: lV,
+           body: JSON.stringify(KV)
+         },
+         IV = await rV((() => fetch(iV, yV)));
+       if (IV.ok) {
+         return UV(await IV.json())
```

#### 33. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L885-L887` → after: `L449-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L449-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L449-L479) · [Before (L885-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L885-L887)

```diff
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(II) {
+       throw await JV("Generate Auth Token", IV)
+     }
+     async function KG(VV) {
+       let GV, FV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const kV = await GG(VV.appConfig, (kV => {
+         if (!IG(kV)) throw mV.create("not-registered");
+         const iV = kV.authToken;
+         if (!FV && function(VV) {
+             return 2 === VV.requestStatus && ! function(VV) {
+               const GV = Date.now();
+               return GV < VV.creationTime || VV.creationTime + VV.expiresIn < GV + aV
+             }(VV)
+           }(iV)) return kV;
+         if (1 === iV.requestStatus) return GV = async function(VV, GV) {
+           let FV = await yG(VV.appConfig);
+           for (; 1 === FV.authToken.requestStatus;) await ZV(100), FV = await yG(VV.appConfig);
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L889-L890` → after: `L481-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L481-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L481-L485) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L889-L890)

```diff
-               const LI = await dL();
-               return await LI.transaction(pL).objectStore(pL).get(wL(II))
+               const FV = await fG(VV, GV),
+                 kV = Object.assign(Object.assign({}, GV), {
+                   authToken: FV
+                 });
+               return await QV(VV.appConfig, kV), FV
```

#### 35. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L892-L895` → after: `L487-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L487-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L487-L491) · [Before (L892-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L892-L895)

```diff
-               if (LI instanceof aI.j) UI.warn(LI.message);
-               else {
-                 const II = GL.create("idb-get", {
-                   originalErrorMessage: null === LI || void 0 === LI ? void 0 : LI.message
+               if (!DV(FV) || 401 !== FV.customData.serverCode && 404 !== FV.customData.serverCode) {
+                 const FV = Object.assign(Object.assign({}, GV), {
+                   authToken: {
+                     requestStatus: 0
+                   }
```

#### 36. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L897-L898` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L493-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L493-L495) · [Before (L897-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L897-L898)

```diff
-                 UI.warn(II.message)
-               }
+                 await QV(VV.appConfig, FV)
+               } else await VG(VV.appConfig);
+               throw FV
```

#### 37. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L900-L902` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L497) · [Before (L900-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L900-L902)

```diff
-           }(this.app) || {
-             heartbeats: []
-           }
+           }(VV, FV), FV
```

#### 38. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L905` → after: `L553-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L553-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L553-L556) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L905)

```diff
-           heartbeats: []
+           app: GV,
+           appConfig: FV,
+           heartbeatServiceProvider: (0, kV.x)(GV, "heartbeat"),
+           _delete: () => Promise.resolve()
```

#### 39. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L907-L925` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L558-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L558-L571) · [Before (L907-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L907-L925)

```diff
-       }
-       async overwrite(II) {
-         var LI;
-         if (await this._canUseIndexedDBPromise) {
-           const eI = await this.read();
-           return CL(this.app, {
-             lastSentHeartbeatDate: null !== (LI = II.lastSentHeartbeatDate) && void 0 !== LI ? LI : eI.lastSentHeartbeatDate,
-             heartbeats: II.heartbeats
-           })
-         }
-       }
-       async add(II) {
-         var LI;
-         if (await this._canUseIndexedDBPromise) {
-           const eI = await this.read();
-           return CL(this.app, {
- ... (3 more removed lines; see GitHub link above)
+       },
+       jG = VV => {
+         const GV = VV.getProvider("app").getImmediate(),
+           FV = (0, kV.x)(GV, MG).getImmediate();
+         return {
+           getId: () => async function(VV) {
+             const GV = VV,
+               {
+                 installationEntry: FV,
+                 registrationPromise: kV
+               } = await FG(GV);
+             return kV ? kV.catch(console.error) : KG(GV).catch(console.error), FV.fid
+           }(FV),
+           getToken: VV => dG(FV, VV)
```

#### 40. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L931-L934` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L605) · [Before (L931-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L931-L934)

```diff
-       return (0, aI.r)(JSON.stringify({
-         version: 2,
-         heartbeats: II
-       })).length
+       return Promise.all(VV.map((VV => VV.catch((VV => VV)))))
```

#### 41. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L936-L960` → after: `L607-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L607-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L607-L617) · [Before (L936-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L936-L960)

```diff
-     var FL;
-     FL = "", XL(new AI.i("platform-logger", (II => new CI(II)), "PRIVATE")), XL(new AI.i("heartbeat", (II => new mL(II)), "PRIVATE")), JL(wI, mI, FL), JL(wI, mI, "esm2017"), JL("fire-js", "")
-   },
-   43850: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => SI,
-       i: () => XI
-     });
-     var AI = eI(43859);
-     class XI {
-       constructor(II, LI, eI) {
-         this.name = II, this.instanceFactory = LI, this.type = eI, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(II) {
-         return this.instantiationMode = II, this
-       }
- ... (9 more removed lines; see GitHub link above)
+ 
+     function tG(VV, GV) {
+       const FV = function(VV, GV) {
+           let FV;
+           return window.trustedTypes && (FV = window.trustedTypes.createPolicy(VV, GV)), FV
+         }("firebase-js-sdk-policy", {
+           createScriptURL: oG
+         }),
+         kV = document.createElement("script"),
+         iV = `${eG}?l=${VV}&id=${GV}`;
+       kV.src = FV ? null === FV || void 0 === FV ? void 0 : FV.createScriptURL(iV) : iV, kV.async = !0, document.head.appendChild(kV)
```

#### 42. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L962-L987` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L619-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L619-L621) · [Before (L962-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L962-L987)

```diff
-     const aI = "[DEFAULT]";
-     class KI {
-       constructor(II, LI) {
-         this.name = II, this.container = LI, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(II) {
-         const LI = this.normalizeInstanceIdentifier(II);
-         if (!this.instancesDeferred.has(LI)) {
-           const II = new AI.c;
-           if (this.instancesDeferred.set(LI, II), this.isInitialized(LI) || this.shouldAutoInitialize()) try {
-             const eI = this.getOrInitializeService({
-               instanceIdentifier: LI
-             });
-             eI && II.resolve(eI)
-           } catch (eI) {}
-         }
- ... (10 more removed lines; see GitHub link above)
+ 
+     function qG(VV, GV, FV, kV) {
+       return async function(iV) {
```

#### 43. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L989-L991` → after: `L623-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L623-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L623-L672) · [Before (L989-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L989-L991)

```diff
-           return this.getOrInitializeService({
-             instanceIdentifier: eI
-           })
+           for (var lV = arguments.length, fV = new Array(lV > 1 ? lV - 1 : 0), KV = 1; KV < lV; KV++) fV[KV - 1] = arguments[KV];
+           if ("event" === iV) {
+             const [kV, iV] = fV;
+             await async function(VV, GV, FV, kV, iV) {
+               try {
+                 let lV = [];
+                 if (iV && iV.send_to) {
+                   let VV = iV.send_to;
+                   Array.isArray(VV) || (VV = [VV]);
+                   const kV = await OG(FV);
+                   for (const FV of VV) {
+                     const VV = kV.find((VV => VV.measurementId === FV)),
+                       iV = VV && GV[VV.appId];
+                     if (!iV) {
+                       lV = [];
+                       break
+ ... (34 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L993-L1019` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L674) · [Before (L993-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L993-L1019)

```diff
-           if (AI) return null;
-           throw XI
-         }
-       }
-       getComponent() {
-         return this.component
-       }
-       setComponent(II) {
-         if (II.name !== this.name) throw Error(`Mismatching Component ${II.name} for Provider ${this.name}.`);
-         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
-         if (this.component = II, this.shouldAutoInitialize()) {
-           if (function(II) {
-               return "EAGER" === II.instantiationMode
-             }(II)) try {
-             this.getOrInitializeService({
-               instanceIdentifier: aI
- ... (11 more removed lines; see GitHub link above)
+           gG.error(yV)
```

#### 45. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1022-L1028` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L677-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L677-L682) · [Before (L1022-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1022-L1028)

```diff
-       clearInstance() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI;
-         this.instancesDeferred.delete(II), this.instancesOptions.delete(II), this.instances.delete(II)
-       }
-       async delete() {
-         const II = Array.from(this.instances.values());
-         await Promise.all([...II.filter((II => "INTERNAL" in II)).map((II => II.INTERNAL.delete())), ...II.filter((II => "_delete" in II)).map((II => II._delete()))])
+     }
+     const AG = new class {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = VV, this.intervalMillis = GV
```

#### 46. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1030-L1031` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L684-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L684-L685) · [Before (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getThrottleMetadata(VV) {
+         return this.throttleMetadata[VV]
```

#### 47. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1033-L1035` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L687-L688) · [Before (L1033-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1033-L1035)

```diff
-       isInitialized() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI;
-         return this.instances.has(II)
+       setThrottleMetadata(VV, GV) {
+         this.throttleMetadata[VV] = GV
```

#### 48. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1037-L1039` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L690-L691) · [Before (L1037-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1037-L1039)

```diff
-       getOptions() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI;
-         return this.instancesOptions.get(II) || {}
+       deleteThrottleMetadata(VV) {
+         delete this.throttleMetadata[VV]
```

#### 49. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1041-L1055` → after: `L693-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L693-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L693-L758) · [Before (L1041-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1041-L1055)

```diff
-       initialize() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: LI = {}
-         } = II, eI = this.normalizeInstanceIdentifier(II.instanceIdentifier);
-         if (this.isInitialized(eI)) throw Error(`${this.name}(${eI}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const AI = this.getOrInitializeService({
-           instanceIdentifier: eI,
-           options: LI
-         });
-         for (const [XI, aI] of this.instancesDeferred.entries()) {
-           eI === this.normalizeInstanceIdentifier(XI) && aI.resolve(AI)
-         }
-         return AI
+     };
+ 
+     function TG(VV) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": VV
+       })
+     }
+     async function cG(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AG,
+         FV = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: kV,
+         apiKey: iV,
+         measurementId: lV
+       } = VV.options;
+ ... (50 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1057-L1064` → after: `L760-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L760-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L760-L795) · [Before (L1057-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1057-L1064)

```diff
-       oy(II, LI) {
-         var eI;
-         const AI = this.normalizeInstanceIdentifier(LI),
-           XI = null !== (eI = this.onInitCallbacks.get(AI)) && void 0 !== eI ? eI : new Set;
-         XI.add(II), this.onInitCallbacks.set(AI, XI);
-         const aI = this.instances.get(AI);
-         return aI && II(aI, AI), () => {
-           XI.delete(II)
+       try {
+         const GV = await async function(VV) {
+           var GV;
+           const {
+             appId: FV,
+             apiKey: kV
+           } = VV, iV = {
+             method: "GET",
+             headers: TG(kV)
+           }, lV = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FV), fV = await fetch(lV, iV);
+           if (200 !== fV.status && 304 !== fV.status) {
+             let VV = "";
+             try {
+               const FV = await fV.json();
+               (null === (GV = FV.error) || void 0 === GV ? void 0 : GV.message) && (VV = FV.error.message)
+             } catch (KV) {}
+ ... (20 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1066-L1093` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L797-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L797-L802) · [Before (L1066-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1066-L1093)

```diff
-       }
-       invokeOnInitCallbacks(II, LI) {
-         const eI = this.onInitCallbacks.get(LI);
-         if (eI)
-           for (const XI of eI) try {
-             XI(II, LI)
-           } catch (AI) {}
-       }
-       getOrInitializeService(II) {
-         let {
-           instanceIdentifier: LI,
-           options: eI = {}
-         } = II, AI = this.instances.get(LI);
-         if (!AI && this.component && (AI = this.component.instanceFactory(this.container, {
-             instanceIdentifier: (XI = LI, XI === aI ? void 0 : XI),
-             options: eI
- ... (12 more removed lines; see GitHub link above)
+         const kV = 503 === Number(null === (KV = null === GV || void 0 === GV ? void 0 : GV.customData) || void 0 === KV ? void 0 : KV.httpStatus) ? (0, lV.s)(iV, fV.intervalMillis, 30) : (0, lV.s)(iV, fV.intervalMillis),
+           XV = {
+             throttleEndTimeMillis: Date.now() + kV,
+             backoffCount: iV + 1
+           };
+         return fV.setThrottleMetadata(yV, XV), gG.debug(`Calling attemptFetch again in ${kV} millis`), pG(VV, XV, FV, fV)
```

#### 52. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1097-L1106` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L806-L807) · [Before (L1097-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1097-L1106)

```diff
-       constructor(II) {
-         this.name = II, this.providers = new Map
-       }
-       weI(II) {
-         const LI = this.getProvider(II.name);
-         if (LI.isComponentSet()) throw new Error(`Component ${II.name} has already been registered with ${this.name}`);
-         LI.setComponent(II)
-       }
-       addOrOverwriteComponent(II) {
-         this.getProvider(II.name).isComponentSet() && this.providers.delete(II.name), this.weI(II)
+       constructor() {
+         this.listeners = []
```

#### 53. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1108-L1111` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L809-L810) · [Before (L1108-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1108-L1111)

```diff
-       getProvider(II) {
-         if (this.providers.has(II)) return this.providers.get(II);
-         const LI = new KI(II, this);
-         return this.providers.set(II, LI), LI
+       addEventListener(VV) {
+         this.listeners.push(VV)
```

#### 54. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1113-L1114` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L812-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L812-L813) · [Before (L1113-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1113-L1114)

```diff
-       getProviders() {
-         return Array.from(this.providers.values())
+       abort() {
+         this.listeners.forEach((VV => VV()))
```

#### 55. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1117-L1153` → after: `L816-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L816-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L816-L852) · [Before (L1117-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1117-L1153)

```diff
-   },
-   43862: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => XI,
-       e: () => GI,
-       i: () => uI,
-       j: () => yI
-     });
-     const AI = [];
-     var XI;
-     ! function(II) {
-       II[II.DEBUG = 0] = "DEBUG", II[II.VERBOSE = 1] = "VERBOSE", II[II.INFO = 2] = "INFO", II[II.WARN = 3] = "WARN", II[II.ERROR = 4] = "ERROR", II[II.SILENT = 5] = "SILENT"
-     }(XI || (XI = {}));
-     const aI = {
-         debug: XI.DEBUG,
-         verbose: XI.VERBOSE,
- ... (21 more removed lines; see GitHub link above)
+     let BG, mG;
+ 
+     function DG(VV) {
+       mG = VV
+     }
+ 
+     function CG(VV) {
+       BG = VV
+     }
+     async function UG(VV, GV, FV, kV, iV, fV, KV) {
+       var yV;
+       const IV = cG(VV);
+       IV.then((GV => {
+         FV[GV.measurementId] = GV.appId, VV.options.measurementId && GV.measurementId !== VV.options.measurementId && gG.warn(`The measurement ID in the local Firebase config (${VV.options.measurementId}) does not match the measurement ID fetched from the server (${GV.measurement … [truncated]
+       })).catch((VV => gG.error(VV))), GV.push(IV);
+       const dV = async function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1156-L1166` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L855) · [Before (L1156-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1156-L1166)

```diff
-         this.name = II, this._logLevel = KI, this._logHandler = fI, this._userLogHandler = null, AI.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(II) {
-         if (!(II in XI)) throw new TypeError(`Invalid value "${II}" assigned to \`logLevel\``);
-         this._logLevel = II
-       }
-       setLogLevel(II) {
-         this._logLevel = "string" === typeof II ? aI[II] : II
+         this.app = VV
```

#### 57. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1168-L1169` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L857-L858) · [Before (L1168-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1168-L1169)

```diff
-       get logHandler() {
-         return this._logHandler
+       _delete() {
+         return delete EG[this.app.options.appId], Promise.resolve()
```

#### 58. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1171-L1199` → after: `L860-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L860-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L860-L911) · [Before (L1171-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1171-L1199)

```diff
-       set logHandler(II) {
-         if ("function" !== typeof II) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = II
-       }
-       get userLogHandler() {
-         return this._userLogHandler
-       }
-       set userLogHandler(II) {
-         this._userLogHandler = II
-       }
-       debug() {
-         for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
-         this._userLogHandler && this._userLogHandler(this, XI.DEBUG, ...LI), this._logHandler(this, XI.DEBUG, ...LI)
-       }
-       log() {
-         for (var II = arguments.length, LI = new Array(II), eI = 0; eI < II; eI++) LI[eI] = arguments[eI];
- ... (13 more removed lines; see GitHub link above)
+     }
+     let EG = {},
+       uG = [];
+     const rG = {};
+     let ZG, WG, vG = "dataLayer",
+       SG = "gtag",
+       PG = !1;
+ 
+     function HG(VV) {
+       if (PG) throw wG.create("already-initialized");
+       VV.dataLayerName && (vG = VV.dataLayerName), VV.gtagName && (SG = VV.gtagName)
+     }
+ 
+     function nG(VV, GV, FV) {
+       ! function() {
+         const VV = [];
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1204-L1206` → after: `L925-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L925-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L925-L992) · [Before (L1204-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1204-L1206)

```diff
-       AI.forEach((LI => {
-         LI.setLogLevel(II)
-       }))
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const FV = (0, kV.x)(VV, RG);
+       if (FV.isInitialized()) {
+         const VV = FV.getImmediate();
+         if ((0, lV.x)(GV, FV.getOptions())) return VV;
+         throw wG.create("already-initialized")
+       }
+       return FV.initialize({
+         options: GV
+       })
+     }
+     async function NG() {
+       if ((0, lV.P)()) return !1;
+       if (!(0, lV.j)()) return !1;
+       if (!(0, lV.Y)()) return !1;
+       try {
+ ... (52 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1210-L1230` → after: `L996-L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L996-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L996-L1013) · [Before (L1210-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1210-L1230)

```diff
-       for (const eI of AI) {
-         let AI = null;
-         LI && LI.level && (AI = aI[LI.level]), eI.userLogHandler = null === II ? null : function(LI, eI) {
-           for (var aI = arguments.length, KI = new Array(aI > 2 ? aI - 2 : 0), SI = 2; SI < aI; SI++) KI[SI - 2] = arguments[SI];
-           const fI = KI.map((II => {
-             if (null == II) return null;
-             if ("string" === typeof II) return II;
-             if ("number" === typeof II || "boolean" === typeof II) return II.toString();
-             if (II instanceof Error) return II.message;
-             try {
-               return JSON.stringify(II)
-             } catch (LI) {
-               return null
-             }
-           })).filter((II => II)).join(" ");
-           eI >= (null !== AI && void 0 !== AI ? AI : LI.logLevel) && II({
- ... (5 more removed lines; see GitHub link above)
+       VV = (0, lV.H)(VV), async function(VV, GV) {
+         const FV = await VV;
+         window[`ga-disable-${FV}`] = !GV
+       }(EG[VV.app.options.appId], GV).catch((VV => gG.error(VV)))
+     }
+ 
+     function GF(VV) {
+       WG ? WG("set", VV) : CG(VV)
+     }
+ 
+     function FF(VV, GV, FV, kV) {
+       VV = (0, lV.H)(VV), async function(VV, GV, FV, kV, iV) {
+         if (iV && iV.global) VV("event", FV, kV);
+         else {
+           const iV = await GV;
+           VV("event", FV, Object.assign(Object.assign({}, kV), {
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1232` → after: `L1015-L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1015-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/339.js#L1015-L1019) · [Before (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/339.js#L1232)

```diff
-       }
+       }(WG, EG[VV.app.options.appId], GV, FV, kV).catch((VV => gG.error(VV)))
+     }
+ 
+     function kF(VV) {
+       WG ? WG("consent", "update", VV) : DG(VV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L1)

```diff
- /*! For license information please see 72s1ex.340.34f44d80.chunk.js.LICENSE.txt */
+ /*! For license information please see teh2lt.340.ebdc8532.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L68` → after: `L5-L2364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L5-L2364) · [Before (L5-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L5-L68)

```diff
-   43871: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       getAnalytics: () => qL,
-       getGoogleAnalyticsClientId: () => bL,
-       initializeAnalytics: () => tL,
-       isSupported: () => gL,
-       logEvent: () => ee,
-       setAnalyticsCollectionEnabled: () => Ie,
-       setConsent: () => Ae,
-       setCurrentScreen: () => PL,
-       setDefaultEventParameters: () => Le,
-       setUserId: () => kL,
-       setUserProperties: () => oL,
-       settings: () => rL
-     });
-     var AI = eI(43843),
- ... (48 more removed lines; see GitHub link above)
+     43925: (VV, GV, FV) => {
+         FV.r(GV), FV.d(GV, {
+           ActionCodeOperation: () => MV,
+           ActionCodeURL: () => bG,
+           AuthCredential: () => rG,
+           AuthErrorCodes: () => gV,
+           EmailAuthCredential: () => nG,
+           EmailAuthProvider: () => QG,
+           FacebookAuthProvider: () => kF,
+           FactorId: () => yV,
+           GithubAuthProvider: () => lF,
+           GoogleAuthProvider: () => iF,
+           OAuthCredential: () => sG,
+           OAuthProvider: () => FF,
+           OperationType: () => XV,
+           PhoneAuthCredential: () => zG,
+ ... (2344 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L70-L81` → after: `L2366-L2413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2366-L2413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L2366-L2413) · [Before (L70-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L70-L81)

```diff
-           II.addEventListener("complete", XI), II.addEventListener("error", aI), II.addEventListener("abort", aI)
-         }));
-         uI.set(II, LI)
-       }(II), LI = II, (SI || (SI = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((II => LI instanceof II)) ? new Proxy(II, vI) : II);
-       var LI
-     }
- 
-     function BI(II) {
-       if (II instanceof IDBRequest) return function(II) {
-         const LI = new Promise(((LI, eI) => {
-           const AI = () => {
-               II.removeEventListener("success", XI), II.removeEventListener("error", aI)
+           if (null === (kV = iV._getRecaptchaConfig()) || void 0 === kV ? void 0 : kV.emailPasswordEnabled) {
+             const VV = await aG(iV, lV, "getOobCode", !0);
+             FV && aF(iV, VV, FV), await PG(iV, VV)
+           } else FV && aF(iV, lV, FV), await PG(iV, lV).catch((async VV => {
+             if ("auth/missing-recaptcha-token" !== VV.code) return Promise.reject(VV);
+             {
+               console.log("Password resets are protected by reCAPTCHA for this project. Automatically triggering the reCAPTCHA flow and restarting the password reset flow.");
+               const VV = await aG(iV, lV, "getOobCode", !0);
+               FV && aF(iV, VV, FV), await PG(iV, VV)
+             }
+           }))
+         }
+         async function mF(VV, GV, FV) {
+           await ZG((0, kV.H)(VV), {
+             oobCode: GV,
+             newPassword: FV
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L83-L84` → after: `L2415-L2490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2415-L2490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L2415-L2490) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L83-L84)

```diff
-             XI = () => {
-               LI(BI(II.result)), AI()
+             operation: lV
+           }
+         }
+         async function UF(VV, GV) {
+           const {
+             data: FV
+           } = await CF((0, kV.H)(VV), GV);
+           return FV.email
+         }
+         async function JF(VV, GV, FV) {
+           var kV;
+           const iV = DG(VV),
+             lV = {
+               returnSecureToken: !0,
+               email: GV,
+               password: FV,
+ ... (60 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L86-L87` → after: `L2492-L2518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2492-L2518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L2492-L2518) · [Before (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L86-L87)

```diff
-             aI = () => {
-               eI(II.error), AI()
+             {
+               signinMethods: iV
+             } = await async function(VV, GV) {
+               return rV(VV, "POST", "/v1/accounts:createAuthUri", uV(VV, GV))
+             }((0, kV.H)(VV), FV);
+           return iV || []
+         }
+         async function vF(VV, GV) {
+           const FV = (0, kV.H)(VV),
+             iV = {
+               requestType: "VERIFY_EMAIL",
+               idToken: await VV.getIdToken()
+             };
+           GV && aF(FV.auth, iV, GV);
+           const {
+             email: lV
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L89-L207` → after: `L2520-L2737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2520-L2737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L2520-L2737) · [Before (L89-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L89-L207)

```diff
-           II.addEventListener("success", XI), II.addEventListener("error", aI)
-         }));
-         return LI.then((LI => {
-           LI instanceof IDBCursor && GI.set(LI, II)
-         })).catch((() => {})), HI.set(LI, II), LI
-       }(II);
-       if (TI.has(II)) return TI.get(II);
-       const LI = JI(II);
-       return LI !== II && (TI.set(II, LI), HI.set(LI, II)), LI
-     }
-     const hI = II => HI.get(II);
-     const pI = ["get", "getKey", "getAll", "getAllKeys", "count"],
-       zI = ["put", "add", "delete", "clear"],
-       dI = new Map;
- 
-     function CI(II, LI) {
- ... (103 more removed lines; see GitHub link above)
+           FV && aF(iV.auth, lV, FV);
+           const {
+             email: fV
+           } = await async function(VV, GV) {
+             return SG(VV, GV)
+           }(iV.auth, lV);
+           fV !== VV.email && await VV.reload()
+         }
+         async function PF(VV, GV) {
+           let {
+             displayName: FV,
+             photoURL: iV
+           } = GV;
+           if (void 0 === FV && void 0 === iV) return;
+           const lV = (0, kV.H)(VV),
+             fV = {
+ ... (202 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L209-L229` → after: `L2739-L3074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2739-L3074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L2739-L3074) · [Before (L209-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L209-L229)

```diff
-           return LI.substr(0, 22)
-         }(II);
-         return VI.test(LI) ? LI : ""
-       } catch (II) {
-         return ""
-       }
-     }
- 
-     function xI(II) {
-       return `${II.appName}!${II.appId}`
-     }
-     const YI = new Map;
- 
-     function rI(II, LI) {
-       const eI = xI(II);
-       RI(eI, LI),
- ... (5 more removed lines; see GitHub link above)
+           const iV = (0, kV.H)(VV),
+             lV = GV;
+           return TV(GV.customData.operationType, iV, "argument-error"), TV(null === (FV = lV.customData._serverResponse) || void 0 === FV ? void 0 : FV.mfaPendingCredential, iV, "argument-error"), Xk._fromError(iV, lV)
+         }
+         class Lk {
+           constructor(VV) {
+             this.user = VV, this.enrolledFactors = [], VV._onReload((GV => {
+               GV.mfaInfo && (this.enrolledFactors = GV.mfaInfo.map((GV => TF._fromServerResponse(VV.auth, GV))))
+             }))
+           }
+           static _fromUser(VV) {
+             return new Lk(VV)
+           }
+           async getSession() {
+             return dk._fromIdtoken(await this.user.getIdToken(), this.user.auth)
+           }
+ ... (320 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L231-L310` → after: `L3076-L3115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3076-L3115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3076-L3115) · [Before (L231-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L231-L310)

```diff
-           gI()
-         }(eI, LI)
-     }
- 
-     function RI(II, LI) {
-       const eI = YI.get(II);
-       if (eI)
-         for (const AI of eI) AI(LI)
-     }
-     let qI = null;
- 
-     function tI() {
-       return !qI && "BroadcastChannel" in self && (qI = new BroadcastChannel("[Firebase] FID Change"), qI.onmessage = II => {
-         RI(II.data.key, II.data.fid)
-       }), qI
-     }
- ... (64 more removed lines; see GitHub link above)
+           return new Dk(kV).toPromise()
+         }
+ 
+         function Ek(VV, GV) {
+           const FV = Ck(VV, !0).delete(GV);
+           return new Dk(FV).toPromise()
+         }
+         class uk {
+           constructor() {
+             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
+           }
+           async _openDb() {
+             return this.db || (this.db = await Uk()), this.db
+           }
+           async _withRetries(VV) {
+             let GV = 0;
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L313-L369` → after: `L3175-L3363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3175-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3175-L3363) · [Before (L313-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L313-L369)

```diff
-               const eI = {
-                   fid: LI.fid,
-                   registrationStatus: 1,
-                   registrationTime: Date.now()
-                 },
-                 AI = async function(II, LI) {
-                   try {
-                     const eI = await async function(II, LI) {
-                       let {
-                         appConfig: eI,
-                         heartbeatServiceProvider: AI
-                       } = II, {
-                         fid: XI
-                       } = LI;
-                       const aI = OI(eI),
-                         KI = ZI(eI),
- ... (41 more removed lines; see GitHub link above)
+               of VV) FV.add(kV), JSON.stringify(this.localCache[kV]) !== JSON.stringify(iV) && (this.notifyListeners(kV, iV), GV.push(kV));
+             for (const kV of Object.keys(this.localCache)) this.localCache[kV] && !FV.has(kV) && (this.notifyListeners(kV, null), GV.push(kV));
+             return GV
+           }
+           notifyListeners(VV, GV) {
+             this.localCache[VV] = GV;
+             const FV = this.listeners[VV];
+             if (FV)
+               for (const kV of Array.from(FV)) kV(GV)
+           }
+           startPolling() {
+             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
+           }
+           stopPolling() {
+             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
+           }
+ ... (173 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L372-L376` → after: `L3366-L3377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3366-L3377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3366-L3377) · [Before (L372-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L372-L376)

```diff
-             return 1 === LI.registrationStatus ? {
-               installationEntry: LI,
-               registrationPromise: AL(II)
-             } : {
-               installationEntry: LI
+           }
+           assertNotDestroyed() {
+             TV(!this.destroyed, this.auth, "internal-error")
+           }
+           async makeRenderPromise() {
+             if (await this.init(), !this.widgetId) {
+               let VV = this.container;
+               if (!this.isInvisible) {
+                 const GV = document.createElement("div");
+                 VV.appendChild(GV), VV = GV
+               }
+               this.widgetId = this.getAssertedRecaptcha().render(VV, this.parameters)
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L378-L422` → after: `L3379-L3549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3379-L3549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3379-L3549) · [Before (L378-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L378-L422)

```diff
-           }(II, AI);
-         return LI = XI.registrationPromise, XI.installationEntry
-       }));
-       return "" === eI.fid ? {
-         installationEntry: await LI
-       } : {
-         installationEntry: eI,
-         registrationPromise: LI
-       }
-     }
-     async function AL(II) {
-       let LI = await XL(II.appConfig);
-       for (; 1 === LI.registrationStatus;) await iI(100), LI = await XL(II.appConfig);
-       if (0 === LI.registrationStatus) {
-         const {
-           installationEntry: LI,
- ... (29 more removed lines; see GitHub link above)
+             return this.widgetId
+           }
+           async init() {
+             TV(BV() && !pk(), this.auth, "internal-error"), await
+             function() {
+               let VV = null;
+               return new Promise((GV => {
+                 "complete" !== document.readyState ? (VV = () => GV(), window.addEventListener("load", VV)) : GV()
+               })).catch((GV => {
+                 throw VV && window.removeEventListener("load", VV), GV
+               }))
+             }(), this.recaptcha = await this._recaptchaLoader.load(this.auth, this.auth.languageCode || void 0);
+             const VV = await async function(VV) {
+               return (await rV(VV, "GET", "/v1/recaptchaParams")).recaptchaSiteKey || ""
+             }(this.auth);
+             TV(VV, this.auth, "internal-error"), this.parameters.sitekey = VV
+ ... (155 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L424-L470` → after: `L3551-L3587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3551-L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3551-L3587) · [Before (L424-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L424-L470)

```diff
-           return `${OI(II)}/${eI}/authTokens:generate`
-         }(eI, LI),
-         aI = jI(eI, LI),
-         KI = AI.getImmediate({
-           optional: !0
-         });
-       if (KI) {
-         const II = await KI.getHeartbeatsHeader();
-         II && aI.append("x-firebase-client", II)
-       }
-       const SI = {
-           installation: {
-             sdkVersion: sI,
-             appId: eI.appId
-           }
-         },
- ... (31 more removed lines; see GitHub link above)
+           return TV(FV, GV, "internal-error"), wF(FV, new ii(VV), VV.bypassAuthState)
+         }
+         async function Ki(VV) {
+           const {
+             auth: GV,
+             user: FV
+           } = VV;
+           return TV(FV, GV, "internal-error"), gF(FV, new ii(VV), VV.bypassAuthState)
+         }
+         class yi {
+           constructor(VV, GV, FV, kV) {
+             let iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             this.auth = VV, this.resolver = FV, this.user = kV, this.bypassAuthState = iV, this.pendingPromise = null, this.eventManager = null, this.filter = Array.isArray(GV) ? GV : [GV]
+           }
+           execute() {
+             return new Promise((async (VV, GV) => {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L472-L473` → after: `L3589-L3595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3589-L3595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3589-L3595) · [Before (L472-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L472-L473)

```diff
-               requestStatus: 1,
-               requestTime: Date.now()
+               auth: this.auth,
+               requestUri: GV,
+               sessionId: FV,
+               tenantId: iV || void 0,
+               postBody: kV || void 0,
+               user: this.user,
+               bypassAuthState: this.bypassAuthState
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L481-L485` → after: `L3598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3598) · [Before (L481-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L481-L485)

```diff
-               const eI = await KL(II, LI),
-                 AI = Object.assign(Object.assign({}, LI), {
-                   authToken: eI
-                 });
-               return await oI(II.appConfig, AI), eI
+               this.resolve(await this.getIdpTask(fV)(KV))
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L487-L495` → after: `L3600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3600) · [Before (L487-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L487-L495)

```diff
-               if (!DI(eI) || 401 !== eI.customData.serverCode && 404 !== eI.customData.serverCode) {
-                 const eI = Object.assign(Object.assign({}, LI), {
-                   authToken: {
-                     requestStatus: 0
-                   }
-                 });
-                 await oI(II.appConfig, eI)
-               } else await IL(II.appConfig);
-               throw eI
+               this.reject(yV)
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L497-L549` → after: `L3602-L3709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3602-L3709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3602-L3709) · [Before (L497-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L497-L549)

```diff
-           }(II, eI), eI
-         }
-       }));
-       return LI ? await LI : AI.authToken
-     }
- 
-     function fL(II) {
-       return LL(II, (II => {
-         if (!GL(II)) throw nI.create("not-registered");
-         const LI = II.authToken;
-         return 1 === (eI = LI).requestStatus && eI.requestTime + UI < Date.now() ? Object.assign(Object.assign({}, II), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : II;
-         var eI
- ... (37 more removed lines; see GitHub link above)
+           }
+           onError(VV) {
+             this.reject(VV)
+           }
+           getIdpTask(VV) {
+             switch (VV) {
+               case "signInViaPopup":
+               case "signInViaRedirect":
+                 return li;
+               case "linkViaPopup":
+               case "linkViaRedirect":
+                 return Ki;
+               case "reauthViaPopup":
+               case "reauthViaRedirect":
+                 return fi;
+               default:
+ ... (92 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L552-L602` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3854-L3858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3854-L3858) · [Before (L552-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L552-L602)

```diff
-         return {
-           app: LI,
-           appConfig: eI,
-           heartbeatServiceProvider: (0, AI.r)(LI, "heartbeat"),
-           _delete: () => Promise.resolve()
-         }
-       },
-       vL = II => {
-         const LI = II.getProvider("app").getImmediate(),
-           eI = (0, AI.r)(LI, TL).getImmediate();
-         return {
-           getId: () => async function(II) {
-             const LI = II,
-               {
-                 installationEntry: eI,
-                 registrationPromise: AI
- ... (35 more removed lines; see GitHub link above)
+           for (const kV of GV) try {
+             if (Ji(kV)) return
+           } catch (FV) {}
+           oV(VV, "unauthorized-domain")
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L604-L606` → after: `L3860-L3875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3860-L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3860-L3875) · [Before (L604-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L604-L606)

```diff
-     function dL(II) {
-       return Promise.all(II.map((II => II.catch((II => II)))))
-     }
+         function Ji(VV) {
+           const GV = aV(),
+             {
+               protocol: FV,
+               hostname: kV
+             } = new URL(GV);
+           if (VV.startsWith("chrome-extension://")) {
+             const iV = new URL(VV);
+             return "" === iV.hostname && "" === kV ? "chrome-extension:" === FV && VV.replace("chrome-extension://", "") === GV.replace("chrome-extension://", "") : "chrome-extension:" === FV && iV.hostname === kV
+           }
+           if (!Ci.test(FV)) return !1;
+           if (Di.test(VV)) return kV === VV;
+           const iV = VV.replace(/\./g, "\\.");
+           return new RegExp("^(.+\\." + iV + "|" + iV + ")$", "i").test(kV)
+         }
+         const Ei = new DV(3e4, 6e4);
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L608-L645` → after: `L3877-L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3877-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3877-L3900) · [Before (L608-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L608-L645)

```diff
-     function CL(II, LI) {
-       const eI = function(II, LI) {
-           let eI;
-           return window.trustedTypes && (eI = window.trustedTypes.createPolicy(II, LI)), eI
-         }("firebase-js-sdk-policy", {
-           createScriptURL: zL
-         }),
-         AI = document.createElement("script"),
-         XI = `${JL}?l=${II}&id=${LI}`;
-       AI.src = eI ? null === eI || void 0 === eI ? void 0 : eI.createScriptURL(XI) : XI, AI.async = !0, document.head.appendChild(AI)
-     }
- 
-     function wL(II, LI, eI, AI) {
-       return async function(XI) {
-         try {
-           for (var aI = arguments.length, KI = new Array(aI > 1 ? aI - 1 : 0), SI = 1; SI < aI; SI++) KI[SI - 1] = arguments[SI];
- ... (22 more removed lines; see GitHub link above)
+         function ui() {
+           const VV = ck().___jsl;
+           if (null === VV || void 0 === VV ? void 0 : VV.H)
+             for (const GV of Object.keys(VV.H))
+               if (VV.H[GV].r = VV.H[GV].r || [], VV.H[GV].L = VV.H[GV].L || [], VV.H[GV].r = [...VV.H[GV].L], VV.CP)
+                 for (let FV = 0; FV < VV.CP.length; FV++) VV.CP[FV] = null
+         }
+         let ri = null;
+ 
+         function Zi(VV) {
+           return ri = ri || function(VV) {
+             return new Promise(((GV, FV) => {
+               var kV, iV, lV;
+ 
+               function fV() {
+                 ui(), gapi.load("gapi.iframes", {
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L647-L656` → after: `L3902-L3908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3902-L3908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3902-L3908) · [Before (L647-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L647-L656)

```diff
-             }(II, LI, eI, AI, XI)
-           } else if ("config" === XI) {
-             const [XI, aI] = KI;
-             await async function(II, LI, eI, AI, XI, aI) {
-               const KI = AI[XI];
-               try {
-                 if (KI) await LI[KI];
-                 else {
-                   const II = (await dL(eI)).find((II => II.measurementId === XI));
-                   II && await LI[II.appId]
+               if (null === (iV = null === (kV = ck().gapi) || void 0 === kV ? void 0 : kV.iframes) || void 0 === iV ? void 0 : iV.Iframe) GV(gapi.iframes.getContext());
+               else {
+                 if (!(null === (lV = ck().gapi) || void 0 === lV ? void 0 : lV.load)) {
+                   const GV = cG("iframefcb");
+                   return ck()[GV] = () => {
+                     gapi.load ? fV() : FV(OV(VV, "network-request-failed"))
+                   }, TG(`https://apis.google.com/js/api.js?onload=${GV}`).catch((VV => FV(VV)))
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L658-L659` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3910) · [Before (L658-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L658-L659)

```diff
-               } catch (SI) {
-                 BL.error(SI)
+                 fV()
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L661-L749` → after: `L3912-L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3912-L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3912-L3913) · [Before (L661-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L661-L749)

```diff
-               II("config", XI, aI)
-             }(II, LI, eI, AI, XI, aI)
-           } else if ("consent" === XI) {
-             const [LI] = KI;
-             II("consent", "update", LI)
-           } else if ("get" === XI) {
-             const [LI, eI, AI] = KI;
-             II("get", LI, eI, AI)
-           } else if ("set" === XI) {
-             const [LI] = KI;
-             II("set", LI)
-           } else II(XI, ...KI)
-         } catch (fI) {
-           BL.error(fI)
-         }
-       }
- ... (73 more removed lines; see GitHub link above)
+             })).catch((VV => {
+               throw ri = null, VV
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L751-L756` → after: `L3915-L3952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3915-L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3915-L3952) · [Before (L751-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L751-L756)

```diff
-           }))
-         }(eI, AI)
-       } catch (uI) {
-         if (GI) return BL.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${GI} provided in the "measurementId" field in the local Firebase config. [${null===uI||void 0===uI?void 0:uI.message}]`), {
-           appId: fI,
-           measurementId: GI
+           }(VV), ri
+         }
+         const Wi = new DV(5e3, 15e3),
+           vi = {
+             style: {
+               position: "absolute",
+               top: "-100px",
+               width: "1px",
+               height: "1px"
+             },
+             "aria-hidden": "true",
+             tabindex: "-1"
+           },
+           Si = new Map([
+             ["identitytoolkit.googleapis.com", "p"],
+             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L758-L774` → after: `L3954-L3960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3954-L3960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3954-L3960) · [Before (L758-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L758-L774)

```diff
-         throw uI
-       }
-       try {
-         const LI = await async function(II) {
-           var LI;
-           const {
-             appId: eI,
-             apiKey: AI
-           } = II, XI = {
-             method: "GET",
-             headers: UL(AI)
-           }, aI = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", eI), KI = await fetch(aI, XI);
-           if (200 !== KI.status && 304 !== KI.status) {
-             let II = "";
-             try {
-               const eI = await KI.json();
- ... (1 more removed lines; see GitHub link above)
+         class ni {
+           constructor(VV) {
+             this.window = VV, this.associatedEvent = null
+           }
+           close() {
+             if (this.window) try {
+               this.window.close()
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L797-L1013` → after: `L3964-L3997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3964-L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3964-L3997) · [Before (L797-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L797-L1013)

```diff
-         const AI = 503 === Number(null === (SI = null === LI || void 0 === LI ? void 0 : LI.customData) || void 0 === SI ? void 0 : SI.httpStatus) ? (0, aI.s)(XI, KI.intervalMillis, 30) : (0, aI.s)(XI, KI.intervalMillis),
-           yI = {
-             throttleEndTimeMillis: Date.now() + AI,
-             backoffCount: XI + 1
-           };
-         return KI.setThrottleMetadata(fI, yI), BL.debug(`Calling attemptFetch again in ${AI} millis`), WL(II, yI, eI, KI)
-       }
-     }
-     class FL {
-       constructor() {
-         this.listeners = []
-       }
-       addEventListener(II) {
-         this.listeners.push(II)
-       }
-       abort() {
- ... (201 more removed lines; see GitHub link above)
+ 
+         function xi(VV, GV, FV) {
+           let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
+             lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
+           const fV = Math.max((window.screen.availHeight - lV) / 2, 0).toString(),
+             KV = Math.max((window.screen.availWidth - iV) / 2, 0).toString();
+           let yV = "";
+           const IV = Object.assign(Object.assign({}, Hi), {
+               width: iV.toString(),
+               height: lV.toString(),
+               top: fV,
+               left: KV
+             }),
+             dV = (0, kV.L)().toLowerCase();
+           FV && (yV = LG(dV) ? "_blank" : FV), XG(dV) && (GV = GV || "http://localhost", IV.scrollbars = "yes");
+           const XV = Object.entries(IV).reduce(((VV, GV) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1015-L1043` → after: `L3999-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3999-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/340.js#L3999-L4026) · [Before (L1015-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/340.js#L1015-L1043)

```diff
-       }(VL, ZL[II.app.options.appId], LI, eI, AI).catch((II => BL.error(II)))
-     }
- 
-     function Ae(II) {
-       VL ? VL("consent", "update", II) : DL(II)
-     }
-     const Xe = "@firebase/analytics",
-       ae = "0.10.0";
-     (0, AI.v)(new KI.i(cL, ((II, LI) => {
-       let {
-         options: eI
-       } = LI;
-       return RL(II.getProvider("app").getImmediate(), II.getProvider("installations-internal").getImmediate(), eI)
-     }), "PUBLIC")), (0, AI.v)(new KI.i("analytics-internal", (function(II) {
-       try {
-         const LI = II.getProvider(cL).getImmediate();
- ... (13 more removed lines; see GitHub link above)
+         const si = "__/auth/handler",
+           Ni = "emulator/auth/handler",
+           zi = encodeURIComponent("fac");
+         async function bi(VV, GV, FV, lV, fV, KV) {
+             TV(VV.config.authDomain, VV, "auth-domain-config-required"), TV(VV.config.apiKey, VV, "invalid-api-key");
+             const yV = {
+               apiKey: VV.config.apiKey,
+               appName: VV.name,
+               authType: FV,
+               redirectUrl: lV,
+               v: iV.f,
+               eventId: fV
+             };
+             if (GV instanceof VF) {
+               GV.setDefaultLanguage(VV.languageCode), yV.providerId = GV.providerId || "", (0, kV.T)(GV.getCustomParameters()) || (yV.customParameters = JSON.stringify(GV.getCustomParameters()));
+               for (const [VV, GV] of Object.entries(KV || {})) yV[VV] = GV
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L5-L536` → after: `L4-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/341.js#L4-L47) · [Before (L5-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/341.js#L5-L536)

```diff
-     43875: (II, LI, eI) => {
-         eI.r(LI), eI.d(LI, {
-           ActionCodeOperation: () => TI,
-           ActionCodeURL: () => bL,
-           AuthCredential: () => QL,
-           AuthErrorCodes: () => BI,
-           EmailAuthCredential: () => RL,
-           EmailAuthProvider: () => oL,
-           FacebookAuthProvider: () => Ae,
-           FactorId: () => fI,
-           GithubAuthProvider: () => ae,
-           GoogleAuthProvider: () => Xe,
-           OAuthCredential: () => tL,
-           OAuthProvider: () => ee,
-           OperationType: () => yI,
-           PhoneAuthCredential: () => PL,
- ... (516 more removed lines; see GitHub link above)
+   43932: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       VenatusHashedEmailId: () => XV,
+       hashEmailForVenatus: () => dV,
+       normaliseEmailForVenatus: () => IV,
+       startVenatusHashedEmailId: () => MV
+     });
+     var kV = FV(1103),
+       iV = FV(1227),
+       lV = FV(1832),
+       fV = FV(6223),
+       KV = FV(27),
+       yV = FV(1475);
+ 
+     function IV(VV) {
+       const GV = VV.trim().toLowerCase(),
+ ... (28 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L538-L1173` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/341.js#L49-L51) · [Before (L538-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/341.js#L538-L1173)

```diff
-         }
-         async function iI(II, LI, eI) {
-           II._canInitEmulator = !1;
-           const XI = Object.assign(Object.assign({}, NI), LI);
-           try {
-             const LI = new xI(II),
-               AI = await Promise.race([eI(), LI.promise]);
-             LI.clearNetworkTimeout();
-             const aI = await AI.json();
-             if ("needConfirmation" in aI) throw YI(II, "account-exists-with-different-credential", aI);
-             if (AI.ok && !("errorMessage" in aI)) return aI;
-             {
-               const LI = AI.ok ? aI.errorMessage : aI.error.message,
-                 [eI, KI] = LI.split(" : ");
-               if ("FEDERATED_USER_ID_ALREADY_LINKED" === eI) throw YI(II, "credential-already-in-use", aI);
-               if ("EMAIL_EXISTS" === eI) throw YI(II, "email-already-in-use", aI);
- ... (620 more removed lines; see GitHub link above)
+         }), (() => {
+           window.__VM.push(((VV, GV) => {
+             GV.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1175-L3068` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L53-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/341.js#L53-L56) · [Before (L1175-L3068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/341.js#L1175-L3068)

```diff
-         }
- 
-         function sL(II) {
-           return `__${II}${Math.floor(1e6*Math.random())}`
-         }
-         class WL {
-           constructor(II) {
-             this.type = "recaptcha-enterprise", this.auth = DL(II)
-           }
-           async verify() {
-             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
-               LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- 
-             function eI(LI, eI, AI) {
-               const XI = window.grecaptcha;
-               wL(XI) ? XI.enterprise.ready((() => {
- ... (1878 more removed lines; see GitHub link above)
+         })),
+         GV = GV => {
+           VV.onLogin(GV.type).catch((VV => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", VV)
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L3070-L4026` → after: `L58-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L58-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/341.js#L58-L65) · [Before (L3070-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/341.js#L3070-L4026)

```diff
-         }
-         async function MA(II, LI, eI) {
-           const AI = DA(II, !0).put({
-             [lA]: LI,
-             value: eI
-           });
-           return new nA(AI).toPromise()
-         }
- 
-         function NA(II, LI) {
-           const eI = DA(II, !0).delete(LI);
-           return new nA(eI).toPromise()
-         }
-         class ZA {
-           constructor() {
-             this.type = "LOCAL", this._shouldAllowMigration = !0, this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.pendingWrites = 0, this.receiver = null, this.sender = null, this.serviceWorkerReceiverAvailable = !1, this.activeServiceWorker = null, this._w … [truncated]
- ... (941 more removed lines; see GitHub link above)
+         },
+         FV = yV.userContextManager.peekCurrentUserContext();
+       null !== FV && GV(FV), KV.i.subscribe("userContextUpdated", GV)
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const VV in modules) Object.freeze(modules[VV]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L9` → after: `L4-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/342.js#L4-L145) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/342.js#L4-L9)

```diff
-   43877: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       VenatusHashedEmailId: () => yI,
-       hashEmailForVenatus: () => uI,
-       normaliseEmailForVenatus: () => GI,
-       startVenatusHashedEmailId: () => TI
+   43945: (VV, GV, FV) => {
+     FV.d(GV, {
+       $c: () => RV,
+       $e: () => WF,
+       Ab: () => ZV,
+       Ac: () => kG,
+       Ad: () => nG,
+       Ae: () => CF,
+       B: () => HV,
+       Bb: () => FF,
+       Bf: () => Kk,
+       Bg: () => nF,
+       Cb: () => GF,
+       Df: () => Fk,
+       Ec: () => XG,
+       Ed: () => WV,
+ ... (126 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L11-L16` → after: `L147-L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L147-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/342.js#L147-L920) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/342.js#L11-L16)

```diff
-     var AI = eI(1049),
-       XI = eI(1160),
-       aI = eI(1702),
-       KI = eI(6043),
-       SI = eI(29),
-       fI = eI(1374);
+     const kV = -2147483648,
+       iV = 12,
+       lV = 12,
+       fV = 4095,
+       KV = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       yV = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (758 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L19-L21` → after: `L923-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L923-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/342.js#L923-L941) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/342.js#L19-L21)

```diff
-       const LI = II.trim().toLowerCase(),
-         eI = LI.lastIndexOf("@");
-       return "gmail.com" !== LI.slice(eI + 1) ? LI : `${LI.slice(0,eI).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+       return dF.buffer !== VV.buffer && (dF = new Uint8Array(VV.buffer)), dF
+     }
+ 
+     function MF(VV, GV, FV) {
+       const kV = VV.EX(66, GV, 4);
+       if (kV < 0) return !1;
+       return VV.view.setUint8(kV + 0, FV), !0
+     }
+ 
+     function LF(VV, GV, FV) {
+       const kV = VV.EX(67, GV, 4);
+       if (kV < 0) return !1;
+       return VV.view.setUint32(kV + 0, FV, !0), !0
+     }
+ 
+     function jF(VV, GV, FV) {
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L23-L25` → after: `L943-L1281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L943-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/342.js#L943-L1281) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/342.js#L23-L25)

```diff
-     async function uI(II) {
-       const LI = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(GI(II)));
-       return (0, KI.h)(new Uint8Array(LI))
+ 
+     function RF(VV, GV, FV, kV) {
+       const iV = VV.EX(69, GV, 4 + kV.length);
+       if (iV < 0) return !1;
+       const lV = VV.view;
+       return lV.setUint8(iV + 0, FV), XF(lV).set(kV, lV.byteOffset + iV + 4), !0
+     }
+ 
+     function eF(VV, GV, FV, kV, iV) {
+       const lV = VV.EX(128, GV, 4 + iV.length);
+       if (lV < 0) return !1;
+       const fV = VV.view;
+       return fV.setUint8(lV + 0, FV), fV.setUint16(lV + 2, kV, !0), XF(fV).set(iV, fV.byteOffset + lV + 4), !0
+     }
+ 
+     function gF(VV, GV, FV) {
+ ... (323 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L28-L60` → after: `L1284-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1284-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/342.js#L1284-L1430) · [Before (L28-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/342.js#L28-L60)

```diff
-       constructor(II, LI, eI) {
-         this.firebaseSdk = II, this.setHashedEmail = LI, this.clearHashedEmail = eI, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(II) {
-         const LI = ++this.latestUpdate,
-           eI = (0, AI.f)(XI.m, II) ? await this.emailOf(II) : null,
-           aI = null === eI ? null : await uI(eI);
-         LI === this.latestUpdate && aI !== this.sentHash && (this.sentHash = aI, null === aI ? this.clearHashedEmail() : this.setHashedEmail(aI))
-       }
-       async emailOf(II) {
-         var LI, eI;
-         const AI = null !== (LI = await (null === (eI = await this.firebaseSdk()) || void 0 === eI ? void 0 : eI.getCurrentUserEmail(II))) && void 0 !== LI ? LI : null;
-         return null === AI && console.warn(`AD: The ${II} login has no email to hash for Venatus`), AI
-       }
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         this.core = VV, this.afterCall = GV
+       }
+       canModify(VV, GV, FV) {
+         const kV = this.core.N7(VV, GV, FV);
+         return this.afterCall(), kV
+       }
+       terrainBlocked(VV, GV, FV, kV, iV) {
+         const lV = this.core.DVV(VV, GV, FV, kV, iV);
+         return this.afterCall(), lV
+       }
+       tM(VV, GV, FV, kV) {
+         const iV = this.core.yVV(VV, GV, FV, kV);
+         return this.afterCall(), iV
+       }
+       blockData(VV, GV, FV) {
+ ... (131 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L4)

```diff
-   43890: (II, LI, eI) => {
+   43970: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L6-L9` → after: `L6-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L6-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L6-L459) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L6-L9)

```diff
-       $c: () => fL,
-       $d: () => VI,
-       Bb: () => ee,
-       Bf: () => Ue,
+       d: () => yV,
+       h: () => KV,
+       i: () => fV
+     });
+     var kV = FV(43974),
+       iV = FV(7861),
+       lV = FV(43977);
+ 
+     function fV(VV) {
+       return VV.payloadKind === iV.vc.Msgpack ? (0, kV.e)(VV.payload) : void 0
+     }
+ 
+     function KV(VV, GV) {
+       if (GV.payloadKind === iV.vc.Bytes || GV.payloadKind === iV.vc.MsgpackBin) return (0, lV.b)(VV, GV.payload)
+     }
+ 
+ ... (438 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L11-L20` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L461) · [Before (L11-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L11-L20)

```diff
-       Cd: () => CI,
-       Cf: () => le,
-       Cg: () => we,
-       D: () => qL,
-       Db: () => Le,
-       Dc: () => rL,
-       Dd: () => MI,
-       De: () => KA,
-       Eb: () => HL,
-       Ef: () => We,
+       E: () => iV,
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L22-L39` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L463) · [Before (L22-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L22-L39)

```diff
-       Fc: () => EI,
-       Fd: () => OI,
-       Ff: () => se,
-       Fg: () => ze,
-       Ge: () => oe,
-       Gg: () => te,
-       H: () => XL,
-       Hb: () => SL,
-       Hc: () => RI,
-       Hd: () => ZI,
-       He: () => Be,
-       Hf: () => IA,
-       Hg: () => he,
-       Ie: () => de,
-       Kb: () => XI,
-       Kc: () => tL,
- ... (2 more removed lines; see GitHub link above)
+       I: () => LV,
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L41-L53` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L465-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L465-L466) · [Before (L41-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L41-L53)

```diff
-       Ld: () => NI,
-       Mb: () => BI,
-       Me: () => Ye,
-       N: () => lI,
-       Nf: () => eA,
-       Ng: () => Te,
-       Ob: () => hL,
-       Oc: () => AL,
-       Og: () => ve,
-       Pb: () => PI,
-       Pd: () => vL,
-       Pe: () => He,
-       Pf: () => XA,
+       O: () => AV,
+       P: () => tV,
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L55-L64` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L468-L469) · [Before (L55-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L55-L64)

```diff
-       Rf: () => LA,
-       Sb: () => Ie,
-       Sc: () => yL,
-       Se: () => ge,
-       Td: () => fI,
-       U: () => xL,
-       Uc: () => sI,
-       Uf: () => AA,
-       V: () => HI,
-       Vf: () => aA,
+       S: () => XV,
+       T: () => cV,
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L66-L81` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L471-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L471-L472) · [Before (L66-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L66-L81)

```diff
-       Wb: () => nI,
-       Wd: () => uI,
-       We: () => qe,
-       Xc: () => GL,
-       Xd: () => JL,
-       Xe: () => Oe,
-       Zb: () => kI,
-       Zd: () => RL,
-       Ze: () => Ne,
-       Zf: () => Pe,
-       _: () => GA,
-       _b: () => bI,
-       ad: () => eL,
-       af: () => Me,
-       ag: () => Ce,
-       c: () => aI,
+       X: () => wV,
+       Y: () => RV,
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L83-L91` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L474) · [Before (L83-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L83-L91)

```diff
-       cc: () => LL,
-       cd: () => UI,
-       cg: () => Je,
-       db: () => gI,
-       de: () => TL,
-       df: () => ke,
-       ec: () => cL,
-       ed: () => zI,
-       ef: () => De,
+       d: () => OV,
```

#### 9. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L93-L105` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L476) · [Before (L93-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L93-L105)

```diff
-       gg: () => be,
-       hb: () => bL,
-       he: () => gL,
-       hg: () => je,
-       ic: () => qI,
-       id: () => AI,
-       if: () => ie,
-       ig: () => Qe,
-       j: () => wI,
-       kb: () => kL,
-       ke: () => VL,
-       kf: () => ne,
-       lc: () => DI,
+       k: () => gV,
```

#### 10. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L113-L120` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L479) · [Before (L113-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L113-L120)

```diff
-       ob: () => tI,
-       od: () => JI,
-       oe: () => IL,
-       pb: () => PL,
-       pc: () => aL,
-       qd: () => cI,
-       qf: () => Ve,
-       qg: () => re,
+       p: () => kV,
```

#### 11. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L122-L145` → after: `L481-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L481-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L481-L484) · [Before (L122-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L122-L145)

```diff
-       rb: () => QI,
-       s: () => SI,
-       sc: () => hI,
-       sd: () => vI,
-       se: () => oI,
-       tb: () => Ae,
-       te: () => xI,
-       tf: () => fA,
-       u: () => EL,
-       ub: () => Xe,
-       ue: () => dI,
-       uf: () => me,
-       ug: () => ce,
-       vc: () => pI,
-       vd: () => ae,
-       ve: () => yI,
- ... (8 more removed lines; see GitHub link above)
+       v: () => oV,
+       w: () => MV,
+       x: () => IV,
+       z: () => fV
```

#### 12. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L147-L148` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L486) · [Before (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L147-L148)

```diff
-     const AI = -2147483648,
-       XI = 12,
+     const kV = 2,
```

#### 13. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L150-L777` → after: `L488-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L488-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L488-L491) · [Before (L150-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L150-L777)

```diff
-       KI = 4095,
-       SI = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       fI = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
-         Spectating: 16,
-         AttemptingBreak: 32,
-         Aiming: 64,
- ... (612 more removed lines; see GitHub link above)
+       lV = 27,
+       fV = 40,
+       KV = 52,
+       yV = 59,
```

#### 14. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L779-L808` → after: `L493-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L493-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L493-L512) · [Before (L779-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L779-L808)

```diff
-       Se = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
-         SoundPos: 41,
-         SoundSet: 42,
- ... (14 more removed lines; see GitHub link above)
+       dV = 83,
+       XV = 84,
+       MV = 89,
+       LV = 91,
+       jV = 93,
+       RV = 94,
+       eV = 95,
+       gV = 97,
+       YV = 101,
+       wV = 102,
+       oV = 73,
+       OV = 16,
+       tV = 86,
+       qV = 60,
+       AV = 17,
+       TV = 56,
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L810-L859` → after: `L514-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L514-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L514-L679) · [Before (L810-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L810-L859)

```diff
-         case 32:
-           return 4 === AI && (null === (aI = XI.tickEnd) || void 0 === aI || aI.call(XI, BL.gy(LI, eI)), !0);
-         case 33:
-           return 12 === AI && (null === (KI = XI.entitySpawned) || void 0 === KI || KI.call(XI, hL.serverId(LI, eI), hL.index(LI, eI), hL.kind(LI, eI)), !0);
-         case 34:
-           return 12 === AI && (null === (SI = XI.entityDespawned) || void 0 === SI || SI.call(XI, hL.serverId(LI, eI), hL.index(LI, eI), hL.kind(LI, eI)), !0);
-         case 39:
-           return !(AI < 20) && (null === (fI = XI.changeBlockFail) || void 0 === fI || fI.call(XI, pL.pos(LI, eI, 0), pL.pos(LI, eI, 1), pL.pos(LI, eI, 2), pL.actual(LI, eI), pL.dataLen(LI, eI), eI + 20, AI - 20), !0);
-         case 46:
-           return 0 === AI && (null === (GI = XI.changeBlockFailEnd) || void 0 === GI || GI.call(XI), !0);
-         case 48:
-           return 20 === AI && (null === (uI = XI.inventoryEvent) || void 0 === uI || uI.call(XI, zL.what(LI, eI), zL.value(LI, eI), zL.pos(LI, eI, 0), zL.pos(LI, eI, 1), zL.pos(LI, eI, 2), zL.block(LI, eI)), !0);
-         case 49:
-           return 4 === AI && (null === (yI = XI.heldItemChanged) || void 0 === yI || yI.call(XI, dL.item(LI, eI), dL.slot(LI, eI)), !0);
-         case 50:
-           return 16 === AI && (null === (TI = XI.shotDamage) || void 0 === TI || TI.call(XI, CL.target(LI, eI), CL.damage(LI, eI), CL.distance(LI, eI), CL.crit(LI, eI)), !0);
- ... (34 more removed lines; see GitHub link above)
+         case kV:
+           return function(VV) {
+             return {
+               Ei: NV(VV),
+               Zi: VV.float(),
+               Wi: VV.long()
+             }
+           }(GV);
+         case iV:
+           return function(VV) {
+             return {
+               rG: UV(VV),
+               ZG: UV(VV)
+             }
+           }(GV);
+         case lV:
+ ... (150 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L861` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L681) · [Before (L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L861)

```diff
-           return !1
+           throw new Error(`no reader for to-client message ${VV}`)
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L996-L999` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L685-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L685-L688) · [Before (L996-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L996-L999)

```diff
-     function we(II, LI, eI) {
-       const AI = II.iy(258, LI, 4);
-       if (AI < 0) return !1;
-       return II.view.setUint8(AI + 0, eI), !0
+     function BV(VV) {
+       return {
+         entityName: VV.str()
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1002-L1009` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L691-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L691-L693) · [Before (L1002-L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1002-L1009)

```diff
-     function me(II, LI, eI, AI, XI, aI, KI, SI, fI) {
-       const GI = II.iy(320, LI, 48 + fI.length);
-       if (GI < 0) return !1;
-       const uI = II.view;
-       uI.setUint32(GI + 0, eI, !0), uI.setUint16(GI + 4, AI, !0), uI.setUint16(GI + 6, XI, !0), uI.setUint32(GI + 8, aI, !0);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat64(GI + 12 + 8 * yI, KI[yI], !0);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat32(GI + 36 + 4 * yI, SI[yI], !0);
-       return ye(uI).set(fI, uI.byteOffset + GI + 48), !0
+     function mV(VV) {
+       const GV = VV.index(4);
+       return 0 === GV ? VV.str() : 1 === GV ? VV.long() : 2 === GV ? VV.bool() : BV(VV)
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1012-L1019` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L696-L699) · [Before (L1012-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1012-L1019)

```diff
-     function Ue(II, LI, eI, AI, XI, aI, KI, SI, fI) {
-       const GI = II.iy(321, LI, 48 + fI.length);
-       if (GI < 0) return !1;
-       const uI = II.view;
-       uI.setUint32(GI + 0, eI, !0), uI.setInt32(GI + 4, AI, !0), uI.setUint16(GI + 8, XI, !0), uI.setUint16(GI + 10, aI, !0);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat64(GI + 12 + 8 * yI, KI[yI], !0);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat32(GI + 36 + 4 * yI, SI[yI], !0);
-       return ye(uI).set(fI, uI.byteOffset + GI + 48), !0
+     function DV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return VV.map(mV)
+       }(VV)
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1022-L1029` → after: `L702-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L702-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L702-L706) · [Before (L1022-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1022-L1029)

```diff
-     function se(II, LI, eI, AI, XI, aI, KI) {
-       const SI = II.iy(322, LI, 44 + KI.length);
-       if (SI < 0) return !1;
-       const fI = II.view;
-       fI.setUint32(SI + 0, eI, !0), fI.setUint32(SI + 4, AI, !0);
-       for (let GI = 0; GI < 3; GI++) fI.setFloat64(SI + 8 + 8 * GI, XI[GI], !0);
-       for (let GI = 0; GI < 3; GI++) fI.setFloat32(SI + 32 + 4 * GI, aI[GI], !0);
-       return ye(fI).set(KI, fI.byteOffset + SI + 44), !0
+     function CV(VV) {
+       return {
+         translationKey: VV.str(),
+         params: DV(VV)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1032-L1035` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L709-L710) · [Before (L1032-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1032-L1035)

```diff
-     function We(II, LI, eI) {
-       const AI = II.iy(323, LI, 4);
-       if (AI < 0) return !1;
-       return II.view.setUint32(AI + 0, eI, !0), !0
+     function UV(VV) {
+       return 0 === VV.index(2) ? null : VV.str()
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1038-L1044` → after: `L713-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L713-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L713-L720) · [Before (L1038-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1038-L1044)

```diff
-     function Fe(II, LI, eI, AI, XI, aI) {
-       const KI = II.iy(324, LI, 32 + aI.length);
-       if (KI < 0) return !1;
-       const SI = II.view;
-       SI.setUint32(KI + 0, eI, !0), SI.setUint32(KI + 4, AI, !0);
-       for (let fI = 0; fI < 3; fI++) SI.setFloat64(KI + 8 + 8 * fI, XI[fI], !0);
-       return ye(SI).set(aI, SI.byteOffset + KI + 32), !0
+     function JV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           color: UV(VV),
+           colour: UV(VV),
+           fontSize: UV(VV)
+         }
+       }(VV)
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1047-L1048` → after: `L723-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L723-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L723-L727) · [Before (L1047-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1047-L1048)

```diff
-     function le(II, LI) {
-       return !(II.iy(325, LI, 0) < 0)
+     function EV(VV) {
+       return {
+         icon: VV.str(),
+         style: JV(VV)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1051-L1055` → after: `L730-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L730-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L730-L738) · [Before (L1051-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1051-L1055)

```diff
-     function ne(II, LI, eI, AI, XI, aI) {
-       const KI = II.iy(384, LI, 16);
-       if (KI < 0) return !1;
-       const SI = II.view;
-       return SI.setUint32(KI + 0, eI, !0), SI.setUint32(KI + 4, AI, !0), SI.setFloat32(KI + 8, XI, !0), SI.setFloat32(KI + 12, aI, !0), !0
+     function uV(VV) {
+       const GV = VV.index(3);
+       return 0 === GV ? {
+         string: VV.str()
+       } : 1 === GV ? {
+         styledEntityName: BV(VV)
+       } : {
+         styledTranslatedText: CV(VV)
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1058-L1064` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L741-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L741-L743) · [Before (L1058-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1058-L1064)

```diff
-     function De(II, LI, eI, AI, XI, aI, KI) {
-       const SI = II.iy(385, LI, 36 + KI.length);
-       if (SI < 0) return !1;
-       const fI = II.view;
-       fI.setUint32(SI + 0, eI, !0), fI.setUint32(SI + 4, AI, !0);
-       for (let GI = 0; GI < 3; GI++) fI.setFloat64(SI + 8 + 8 * GI, XI[GI], !0);
-       return fI.setUint32(SI + 32, aI, !0), ye(fI).set(KI, fI.byteOffset + SI + 36), !0
+     function rV(VV) {
+       const GV = VV.index(3);
+       return 0 === GV ? null : 1 === GV ? VV.str() : VV.long()
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1067-L1074` → after: `L746-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L746-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L746-L747) · [Before (L1067-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1067-L1074)

```diff
-     function Oe(II, LI, eI, AI, XI, aI, KI, SI, fI) {
-       const GI = II.iy(386, LI, 56 + fI.length);
-       if (GI < 0) return !1;
-       const uI = II.view;
-       uI.setUint32(GI + 0, eI, !0), uI.setUint8(GI + 4, AI);
-       for (let yI = 0; yI < 4; yI++) uI.setFloat32(GI + 8 + 4 * yI, XI[yI], !0);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat64(GI + 24 + 8 * yI, aI[yI], !0);
-       return uI.setUint32(GI + 48, KI, !0), uI.setUint32(GI + 52, SI, !0), ye(uI).set(fI, uI.byteOffset + GI + 56), !0
+     function ZV(VV) {
+       return 0 === VV.index(2) ? null : VV.float()
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1077-L1086` → after: `L750-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L750-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L750-L760) · [Before (L1077-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1077-L1086)

```diff
-     function Me(II, LI, eI, AI, XI, aI, KI, SI, fI) {
-       const GI = II.iy(387, LI, 56);
-       if (GI < 0) return !1;
-       const uI = II.view;
-       uI.setUint32(GI + 0, eI, !0), uI.setUint16(GI + 4, AI, !0), uI.setUint8(GI + 6, XI);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat64(GI + 8 + 8 * yI, aI[yI], !0);
-       for (let yI = 0; yI < 2; yI++) uI.setFloat32(GI + 32 + 4 * yI, KI[yI], !0);
-       uI.setFloat32(GI + 40, SI, !0);
-       for (let yI = 0; yI < 3; yI++) uI.setFloat32(GI + 44 + 4 * yI, fI[yI], !0);
-       return !0
+     function WV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           color: UV(VV),
+           colour: UV(VV),
+           fontWeight: rV(VV),
+           fontStyle: UV(VV),
+           fontSize: UV(VV),
+           opacity: ZV(VV)
+         }
+       }(VV)
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1089-L1092` → after: `L763-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L763-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L763-L768) · [Before (L1089-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1089-L1092)

```diff
-     function Ne(II, LI, eI) {
-       const AI = II.iy(388, LI, 4);
-       if (AI < 0) return !1;
-       return II.view.setUint32(AI + 0, eI, !0), !0
+     function vV(VV) {
+       return {
+         str: uV(VV),
+         style: WV(VV),
+         clickableUrl: UV(VV)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1095-L1099` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L771-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L771-L772) · [Before (L1095-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1095-L1099)

```diff
-     function Ze(II, LI, eI, AI) {
-       const XI = II.iy(389, LI, 8);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       return aI.setInt32(XI + 0, eI, !0), aI.setFloat32(XI + 4, AI, !0), !0
+     function SV(VV) {
+       return VV.str()
```

#### 30. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1102-L1106` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L775-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L775-L776) · [Before (L1102-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1102-L1106)

```diff
-     function je(II, LI, eI, AI) {
-       const XI = II.iy(390, LI, 8);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       return aI.setInt32(XI + 0, eI, !0), aI.setFloat32(XI + 4, AI, !0), !0
+     function PV(VV) {
+       return VV.TX(SV)
```

#### 31. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1109-L1113` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L779-L780) · [Before (L1109-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1109-L1113)

```diff
-     function Qe(II, LI, eI, AI, XI, aI) {
-       const KI = II.iy(391, LI, 12);
-       if (KI < 0) return !1;
-       const SI = II.view;
-       return SI.setFloat32(KI + 0, eI, !0), SI.setFloat32(KI + 4, AI, !0), SI.setUint8(KI + 8, XI), SI.setUint8(KI + 9, aI), !0
+     function HV(VV) {
+       return 0 === VV.index(2) ? null : PV(VV)
```

#### 32. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1116-L1119` → after: `L783-L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L783-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L783-L791) · [Before (L1116-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1116-L1119)

```diff
-     function ie(II, LI, eI) {
-       const AI = II.iy(392, LI, 4);
-       if (AI < 0) return !1;
-       return II.view.setUint32(AI + 0, eI, !0), !0
+     function nV(VV) {
+       return {
+         type: VV.str(),
+         progress: VV.float(),
+         width: UV(VV),
+         height: UV(VV),
+         colours: HV(VV),
+         backgroundColour: UV(VV)
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1122-L1126` → after: `L794-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L794-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L794-L799) · [Before (L1122-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1122-L1126)

```diff
-     function Ve(II, LI, eI, AI, XI) {
-       const aI = II.iy(393, LI, 12);
-       if (aI < 0) return !1;
-       const KI = II.view;
-       return KI.setUint32(aI + 0, eI, !0), KI.setUint16(aI + 4, AI, !0), KI.setFloat32(aI + 8, XI, !0), !0
+     function xV(VV) {
+       return {
+         type: VV.str(),
+         action: VV.str(),
+         style: WV(VV)
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1129-L1137` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L802-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L802-L818) · [Before (L1129-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1129-L1137)

```diff
-     function Ee(II, LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI) {
-       const HI = II.iy(394, LI, 60 + TI.length);
-       if (HI < 0) return !1;
-       const vI = II.view;
-       vI.setUint32(HI + 0, eI, !0), vI.setUint16(HI + 4, AI, !0), vI.setUint8(HI + 6, XI), vI.setUint8(HI + 7, aI);
-       for (let cI = 0; cI < 3; cI++) vI.setFloat64(HI + 8 + 8 * cI, KI[cI], !0);
-       vI.setFloat32(HI + 32, SI, !0), vI.setInt32(HI + 36, fI, !0);
-       for (let cI = 0; cI < 3; cI++) vI.setFloat32(HI + 40 + 4 * cI, GI[cI], !0);
-       return vI.setFloat32(HI + 52, uI, !0), vI.setFloat32(HI + 56, yI, !0), ye(vI).set(TI, vI.byteOffset + HI + 60), !0
+     function sV(VV) {
+       const GV = VV.index(7);
+       return 0 === GV ? {
+         string: VV.str()
+       } : 1 === GV ? {
+         entityName: BV(VV)
+       } : 2 === GV ? {
+         translatedText: CV(VV)
+       } : 3 === GV ? {
+         styledIcon: EV(VV)
+       } : 4 === GV ? {
+         ui: vV(VV)
+       } : 5 === GV ? {
+         styledProgressBar: nV(VV)
+       } : {
+         styledKeyBinding: xV(VV)
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1140-L1143` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L821-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L821-L822) · [Before (L1140-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1140-L1143)

```diff
-     function xe(II, LI, eI) {
-       const AI = II.iy(398, LI, 4);
-       if (AI < 0) return !1;
-       return II.view.setUint32(AI + 0, eI, !0), !0
+     function NV(VV) {
+       return VV.TX(sV)
```

#### 36. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1146-L1150` → after: `L826-L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L826-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L826-L827) · [Before (L1146-L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1146-L1150)

```diff
-     function Ye(II, LI, eI, AI, XI) {
-       const aI = II.iy(399, LI, 12);
-       if (aI < 0) return !1;
-       const KI = II.view;
-       return KI.setUint32(aI + 0, eI, !0), KI.setUint32(aI + 4, AI, !0), KI.setFloat32(aI + 8, XI, !0), !0
+     function bV(VV) {
+       return zV[VV.index(5)]
```

#### 37. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1153-L1158` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L830-L831) · [Before (L1153-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1153-L1158)

```diff
-     function re(II, LI, eI) {
-       const AI = II.iy(400, LI, 128);
-       if (AI < 0) return !1;
-       const XI = II.view;
-       for (let aI = 0; aI < 32; aI++) XI.setFloat32(AI + 0 + 4 * aI, eI[aI], !0);
-       return !0
+     function hV(VV) {
+       return 0 === VV.index(2) ? null : VV.double()
```

#### 38. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1161-L1164` → after: `L834-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L834-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L834-L846) · [Before (L1161-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1161-L1164)

```diff
-     function Re(II, LI, eI) {
-       const AI = II.iy(448, LI, 4);
-       if (AI < 0) return !1;
-       return II.view.setFloat32(AI + 0, eI, !0), !0
+     function QV(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           bi: hV(VV),
+           Qi: VV.double(),
+           Vl: VV.double(),
+           Gl: VV.bool(),
+           description: NV(VV),
+           Fl: VV.str(),
+           scale: hV(VV),
+           rotation: hV(VV)
+         }
+       }(VV)
```

#### 39. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1167-L1172` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L849-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L849-L850) · [Before (L1167-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1167-L1172)

```diff
-     function qe(II, LI, eI, AI) {
-       const XI = II.iy(450, LI, 12);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       for (let KI = 0; KI < 2; KI++) aI.setFloat32(XI + 0 + 4 * KI, eI[KI], !0);
-       return aI.setUint8(XI + 8, AI), !0
+     function VG(VV) {
+       return 0 === VV.index(2) ? null : VV.bool()
```

#### 40. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1175-L1179` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L853-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L853-L864) · [Before (L1175-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1175-L1179)

```diff
-     function te(II, LI, eI, AI) {
-       const XI = II.iy(452, LI, 8);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       return aI.setFloat32(XI + 0, eI, !0), aI.setUint8(XI + 4, AI), !0
+     function GG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           il: VV.double(),
+           icon: VV.str(),
+           label: NV(VV),
+           fl: VV.bool(),
+           scale: hV(VV),
+           rotation: hV(VV),
+           Kl: VG(VV)
+         }
+       }(VV)
```

#### 41. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1182-L1186` → after: `L867-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L867-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L867-L882) · [Before (L1182-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1182-L1186)

```diff
-     function ge(II, LI, eI, AI, XI) {
-       const aI = II.iy(454, LI, 4);
-       if (aI < 0) return !1;
-       const KI = II.view;
-       return KI.setUint8(aI + 0, eI), KI.setUint8(aI + 1, AI), KI.setUint8(aI + 2, XI), !0
+     function FG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           bi: hV(VV),
+           Il: VV.double(),
+           dl: VV.double(),
+           Xl: VV.double(),
+           gravity: VV.double(),
+           Ml: VV.double(),
+           Ll: VV.double(),
+           jl: VV.double(),
+           Gl: VV.bool(),
+           description: NV(VV),
+           icon: UV(VV)
+         }
+       }(VV)
```

#### 42. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1189-L1194` → after: `L885-L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L885-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L885-L895) · [Before (L1189-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1189-L1194)

```diff
-     function Pe(II, LI, eI, AI) {
-       const XI = II.iy(455, LI, 40);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       for (let KI = 0; KI < 9; KI++) aI.setInt32(XI + 0 + 4 * KI, eI[KI], !0);
-       return aI.setUint32(XI + 36, AI, !0), !0
+     function kG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           speed: VV.double(),
+           el: VV.double(),
+           label: NV(VV),
+           icon: UV(VV),
+           scale: hV(VV),
+           rotation: hV(VV)
+         }
+       }(VV)
```

#### 43. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1197-L1201` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L898-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L898-L899) · [Before (L1197-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1197-L1201)

```diff
-     function be(II, LI, eI, AI) {
-       const XI = II.iy(456, LI, 8);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       return aI.setFloat32(XI + 0, eI, !0), aI.setUint8(XI + 4, AI), !0
+     function iG(VV) {
+       return 0 === VV.index(2) ? null : VV.long()
```

#### 44. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1204-L1210` → after: `L902-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L902-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L902-L912) · [Before (L1204-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1204-L1210)

```diff
-     function ke(II, LI, eI, AI, XI) {
-       const aI = II.iy(457, LI, 16);
-       if (aI < 0) return !1;
-       const KI = II.view;
-       for (let SI = 0; SI < 3; SI++) KI.setInt32(aI + 0 + 4 * SI, eI[SI], !0);
-       for (let SI = 0; SI < 3; SI++) KI.setInt8(aI + 12 + 1 * SI, AI[SI]);
-       return KI.setUint8(aI + 15, XI), !0
+     function lG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           Yl: VV.long(),
+           wl: VV.double(),
+           ol: VV.double(),
+           Ol: iG(VV),
+           label: NV(VV),
+           icon: UV(VV)
+         }
+       }(VV)
```

#### 45. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1213-L1218` → after: `L915-L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L915-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L915-L923) · [Before (L1213-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1213-L1218)

```diff
-     function oe(II, LI, eI, AI) {
-       const XI = II.iy(458, LI, 16);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       for (let KI = 0; KI < 3; KI++) aI.setFloat32(XI + 0 + 4 * KI, eI[KI], !0);
-       return aI.setFloat32(XI + 12, AI, !0), !0
+     function fG(VV) {
+       return {
+         type: bV(VV),
+         progressBar: QV(VV),
+         timedClick: GG(VV),
+         gravityBar: FG(VV),
+         precisionBar: kG(VV),
+         rhythmClick: lG(VV)
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1221-L1225` → after: `L927-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L927-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L927-L930) · [Before (L1221-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1221-L1225)

```diff
-     function IA(II, LI, eI, AI, XI) {
-       const aI = II.iy(459, LI, 12);
-       if (aI < 0) return !1;
-       const KI = II.view;
-       return KI.setInt32(aI + 0, eI, !0), KI.setUint32(aI + 4, AI, !0), KI.setUint8(aI + 8, XI), !0
+     function yG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return KG[VV.index(2)]
+       }(VV)
```

#### 47. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1228-L1232` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L933-L934) · [Before (L1228-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1228-L1232)

```diff
-     function LA(II, LI, eI, AI) {
-       const XI = II.iy(530, LI, 4 + AI.length);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       return aI.setUint8(XI + 0, eI), ye(aI).set(AI, aI.byteOffset + XI + 4), !0
+     function IG(VV) {
+       return VV.float()
```

#### 48. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1235-L1239` → after: `L937-L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L937-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L937-L938) · [Before (L1235-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1235-L1239)

```diff
-     function eA(II, LI, eI, AI, XI, aI) {
-       const KI = II.iy(531, LI, 12 + aI.length);
-       if (KI < 0) return !1;
-       const SI = II.view;
-       return SI.setFloat32(KI + 0, eI, !0), SI.setFloat32(KI + 4, AI, !0), SI.setUint32(KI + 8, XI, !0), ye(SI).set(aI, SI.byteOffset + KI + 12), !0
+     function dG(VV) {
+       return VV.TX(IG)
```

#### 49. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1242-L1246` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L941-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L941-L942) · [Before (L1242-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1242-L1246)

```diff
-     function AA(II, LI, eI, AI, XI, aI) {
-       const KI = II.iy(532, LI, 12 + aI.length);
-       if (KI < 0) return !1;
-       const SI = II.view;
-       return SI.setInt32(KI + 0, eI, !0), SI.setInt32(KI + 4, AI, !0), SI.setUint32(KI + 8, XI, !0), ye(SI).set(aI, SI.byteOffset + KI + 12), !0
+     function XG(VV) {
+       return 0 === VV.index(2) ? null : dG(VV)
```

#### 50. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1249-L1253` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L945-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L945-L946) · [Before (L1249-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1249-L1253)

```diff
-     function XA(II, LI, eI, AI, XI) {
-       const aI = II.iy(533, LI, 8 + XI.length);
-       if (aI < 0) return !1;
-       const KI = II.view;
-       return KI.setInt32(aI + 0, eI, !0), KI.setInt32(aI + 4, AI, !0), ye(KI).set(XI, KI.byteOffset + aI + 8), !0
+     function MG(VV) {
+       return 0 === VV.index(2) ? null : NV(VV)
```

#### 51. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1256-L1257` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L949-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L949-L950) · [Before (L1256-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1256-L1257)

```diff
-     function aA(II, LI) {
-       return !(II.iy(576, LI, 0) < 0)
+     function LG(VV) {
+       return VV.long()
```

#### 52. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1260-L1267` → after: `L953-L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L953-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L953-L956) · [Before (L1260-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1260-L1267)

```diff
-     function KA(II, LI, eI, AI, XI, aI) {
-       const KI = II.iy(577, LI, 36 + aI.length);
-       if (KI < 0) return !1;
-       const SI = II.view;
-       SI.setUint8(KI + 0, eI);
-       for (let fI = 0; fI < 16; fI++) SI.setUint8(KI + 4 + 1 * fI, AI[fI]);
-       for (let fI = 0; fI < 16; fI++) SI.setUint8(KI + 20 + 1 * fI, XI[fI]);
-       return ye(SI).set(aI, SI.byteOffset + KI + 36), !0
+     function jG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return VV.TX(LG)
+       }(VV)
```

#### 53. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1270-L1274` → after: `L959-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L959-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L959-L965) · [Before (L1270-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1270-L1274)

```diff
-     function SA(II, LI, eI, AI) {
-       const XI = II.iy(578, LI, 4 + AI.length);
-       if (XI < 0) return !1;
-       const aI = II.view;
-       return aI.setUint8(XI + 0, eI), ye(aI).set(AI, aI.byteOffset + XI + 4), !0
+     function RG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           LV: VV.str(),
+           wV: VV.long()
+         }
+       }(VV)
```

#### 54. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1277-L1281` → after: `L968-L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L968-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L968-L970) · [Before (L1277-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1277-L1281)

```diff
-     function fA(II, LI, eI, AI, XI, aI, KI, SI) {
-       const fI = II.iy(579, LI, 36);
-       if (fI < 0) return !1;
-       const GI = II.view;
-       return GI.setFloat64(fI + 0, eI, !0), GI.setFloat64(fI + 8, AI, !0), GI.setFloat64(fI + 16, XI, !0), GI.setFloat64(fI + 24, aI, !0), GI.setUint16(fI + 32, KI, !0), GI.setUint8(fI + 34, SI), !0
+     function eG(VV) {
+       const GV = VV.index(3);
+       return 0 === GV ? null : 1 === GV ? VV.str() : CV(VV)
```

#### 55. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1283-L1397` → after: `L972-L977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L972-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L972-L977) · [Before (L1283-L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1283-L1397)

```diff
-     class GA {
-       constructor(II, LI) {
-         this.core = II, this.afterCall = LI
-       }
-       canModify(II, LI, eI) {
-         const AI = this.core.Vk(II, LI, eI);
-         return this.afterCall(), AI
-       }
-       terrainBlocked(II, LI, eI, AI, XI) {
-         const aI = this.core.pII(II, LI, eI, AI, XI);
-         return this.afterCall(), aI
-       }
-       pT(II, LI, eI, AI) {
-         const XI = this.core.k_(II, LI, eI, AI);
-         return this.afterCall(), XI
-       }
- ... (99 more removed lines; see GitHub link above)
+ 
+     function gG(VV) {
+       return {
+         yi: VV.str(),
+         Ii: VV.str(),
+         di: VV.str()
```

#### 56. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1399-L1401` → after: `L979-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L979-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L979-L986) · [Before (L1399-L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1399-L1401)

```diff
-       salvageRecipe(II) {
-         const LI = this.core.Y_(II);
-         return this.afterCall(), LI
+     }
+ 
+     function YG(VV) {
+       return {
+         qV: VV.str(),
+         AV: UV(VV),
+         TV: UV(VV),
+         cV: PV(VV)
```

#### 57. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1403-L1405` → after: `L988-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L988-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L988-L999) · [Before (L1403-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1403-L1405)

```diff
-       craftingView(II, LI, eI) {
-         const AI = this.core.I5(II, LI, eI);
-         return this.afterCall(), AI
+     }
+ 
+     function wG(VV) {
+       return VV.TX(YG)
+     }
+ 
+     function oG(VV) {
+       return {
+         pF: VV.str(),
+         x: VV.long(),
+         y: VV.long(),
+         z: VV.long()
```

#### 58. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1407-L1409` → after: `L1001-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1001-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L1001-L1026) · [Before (L1407-L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1407-L1409)

```diff
-       directorView() {
-         const II = this.core.G9();
-         return this.afterCall(), II
+     }
+ 
+     function OG(VV) {
+       return VV.TX(oG)
+     }
+ 
+     function tG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return {
+           zF: VV.float(),
+           bF: VV.long(),
+           hF: VV.long()
+         }
+       }(VV)
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1411-L1413` → after: `L1028-L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1028-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L1028-L1039) · [Before (L1411-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1411-L1413)

```diff
-       directorDefaultPose() {
-         const II = this.core.B5();
-         return this.afterCall(), II
+     }
+ 
+     function AG(VV) {
+       return 0 === VV.index(2) ? null : function(VV) {
+         return VV.TX(qG)
+       }(VV)
+     }
+ 
+     function TG(VV) {
+       return {
+         rF: VV.str(),
+         ZF: AG(VV)
```

#### 60. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1415-L1417` → after: `L1041-L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1041-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L1041-L1046) · [Before (L1415-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1415-L1417)

```diff
-       directorEntity(II) {
-         const LI = this.core.Y5(II);
-         return this.afterCall(), LI
+     }
+ 
+     function cG(VV) {
+       return {
+         blockName: VV.str(),
+         frequency: VV.float()
```

#### 61. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1419-L1421` → after: `L1048-L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1048-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L1048-L1059) · [Before (L1419-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1419-L1421)

```diff
-       directorPose(II, LI, eI, AI, XI, aI) {
-         const KI = this.core.o5(II, LI, eI, AI, XI, aI);
-         return this.afterCall(), KI
+     }
+ 
+     function pG(VV) {
+       return VV.TX(cG)
+     }
+ 
+     function aG(VV) {
+       return {
+         Gk: VV.str(),
+         Fk: VV.str(),
+         frequency: VV.float(),
+         kk: pG(VV)
```

#### 62. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1423-L1425` → after: `L1061-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1061-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L1061-L1074) · [Before (L1423-L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1423-L1425)

```diff
-       passTimings(II) {
-         const LI = this.core.J_(II);
-         return this.afterCall(), LI
+     }
+ 
+     function BG(VV) {
+       return VV.TX(aG)
+     }
+ 
+     function mG(VV) {
+       return {
+         blockName: VV.str(),
+         radius: VV.long(),
+         Kk: VV.long(),
+         DF: VV.long(),
+         CF: VV.long(),
+         yk: VV.float()
```

#### 63. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1427-L1429` → after: `L1076-L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1076-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/343.js#L1076-L1090) · [Before (L1427-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/343.js#L1427-L1429)

```diff
-       drawCensus() {
-         const II = this.core.J9();
-         return this.afterCall(), II
+     }
+ 
+     function DG(VV) {
+       return VV.TX(mG)
+     }
+ 
+     function CG(VV) {
+       return {
+         DF: VV.long(),
+         CF: VV.long(),
+         UF: VV.long(),
+         JF: VV.bool(),
+         EF: TG(VV),
+         QF: BG(VV),
+         lk: DG(VV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L4)

```diff
-   43926: (II, LI, eI) => {
+   44201: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L8` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L7-L11) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L7-L8)

```diff
-       c: () => SI,
-       e: () => KI
+       d: () => YV,
+       f: () => gV,
+       j: () => eV,
+       m: () => RV,
+       n: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10-L23` → after: `L13-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L13-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L13-L68) · [Before (L10-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L10-L23)

```diff
-     var AI = eI(43934),
-       XI = eI(7670),
-       aI = eI(43937);
- 
-     function KI(II) {
-       return II.payloadKind === XI.oc.Msgpack ? (0, AI.b)(II.payload) : void 0
-     }
- 
-     function SI(II, LI) {
-       if (LI.payloadKind === XI.oc.Bytes || LI.payloadKind === XI.oc.MsgpackBin) return (0, aI.b)(II, LI.payload)
-     }
- 
-     function fI(II) {
-       return null !== II && "object" === typeof II
+     const kV = 4,
+       iV = 1e4;
+     let lV = 0,
+       fV = 0,
+       KV = 0,
+       yV = 0,
+       IV = 0,
+       dV = 0,
+       XV = !1;
+     const MV = [];
+ 
+     function LV(VV) {
+       MV.push(VV), jV()
+     }
+ 
+     function jV() {
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L26-L94` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L71) · [Before (L26-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L26-L94)

```diff
-   43942: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => yI,
-       i: () => TI,
-       j: () => HI,
-       n: () => uI,
-       r: () => JI
-     });
-     var AI = eI(7670),
-       XI = eI(41772);
-     const aI = new Map,
-       KI = new Set,
-       SI = new Set;
-     let fI = 0,
-       GI = 0;
- 
- ... (53 more removed lines; see GitHub link above)
+   44142: (VV, GV, FV) => {
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L97` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L74-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L74-L78) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L97)

```diff
-       e: () => uI
+       f: () => MV,
+       g: () => wV,
+       j: () => OV,
+       m: () => oV,
+       o: () => qV
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L99-L104` → after: `L80-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L80-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L80-L115) · [Before (L99-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L99-L104)

```diff
-     const AI = new TextDecoder;
- 
-     function XI(II) {
-       const LI = new aI(II),
-         eI = LI.value();
-       if (LI.at !== II.length) throw new Error(`msgpack: ${II.length-LI.at} bytes after the value`);
+     var kV = FV(922),
+       iV = FV(21),
+       lV = FV(27),
+       fV = FV(6031),
+       KV = FV(1695),
+       yV = FV(39167),
+       IV = FV(1e3),
+       dV = FV(116),
+       XV = FV(913);
+ 
+     function MV() {
+       var VV;
+       const GV = (0, fV.H)(),
+         FV = function(VV, GV) {
+           return {
+             sampleCount: VV.antiAliasing ? 4 : 1,
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L107-L211` → after: `L118-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L118-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L118-L374) · [Before (L107-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L107-L211)

```diff
-     class aI {
-       constructor(II) {
-         this.bytes = II, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(II.buffer, II.byteOffset, II.byteLength)
-       }
-       value() {
-         const II = this.u8();
-         if (II <= 127) return II;
-         if (II >= 224) return II - 256;
-         if (II >= 128 && II <= 143) return this.map(15 & II);
-         if (II >= 144 && II <= 159) return this.array(15 & II);
-         if (II >= 160 && II <= 191) return this.str(31 & II);
-         switch (II) {
-           case 192:
-             return null;
-           case 194:
-             return !1;
- ... (89 more removed lines; see GitHub link above)
+ 
+     function wV(VV) {
+       const GV = (0, fV.j)(),
+         [FV, kV] = YV().size(GV);
+       return (0, fV.i)(FV, kV, GV, VV.n)
+     }
+ 
+     function oV(VV) {
+       var GV, FV, kV, iV;
+       const lV = (0, fV.j)(),
+         [yV, IV] = YV().size(lV);
+       if (yV <= 0 || IV <= 0) return null;
+       const dV = (0, fV.i)(yV, IV, lV, MV().n);
+       return (0, fV.g)(VV, dV), VV.style.left = `${null!==(GV=null===(FV=eV)||void 0===FV?void 0:FV.rect.left)&&void 0!==GV?GV:0}px`, VV.style.top = `${null!==(kV=null===(iV=eV)||void 0===iV?void 0:iV.rect.top)&&void 0!==kV?kV:0}px`, (0, KV.tb)(VV.style, eV), dV
+     }
+ 
+ ... (241 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L214-L257` → after: `L377-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L377-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L377-L391) · [Before (L214-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L214-L257)

```diff
-         }
-         return AI.decode(eI.subarray(LI, LI + II))
-       }
-       bin(II) {
-         const LI = this.take(II);
-         return this.bytes.subarray(LI, LI + II)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(II) {
-         this.enter();
-         const LI = [];
-         for (let eI = 0; eI < II; eI++) LI.push(this.value());
-         return this.depth--, LI
-       }
- ... (28 more removed lines; see GitHub link above)
+         }()) {
+         const kV = function(VV, GV, FV, kV) {
+           const iV = `${FV} ${VV}`,
+             lV = cV.get(iV);
+           if (void 0 === lV) {
+             const lV = {
+               key: iV,
+               holders: new Set([kV]),
+               loaded: ZV(VV, GV, FV, !0)
+             };
+             return cV.set(iV, lV), lV.loaded.then((VV => {
+               pV.set(VV.id, lV)
+             }), (() => {
+               cV.get(iV) === lV && cV.delete(iV)
+             })), lV.loaded
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L259-L1122` → after: `L393-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L393-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/344.js#L393-L455) · [Before (L259-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/344.js#L259-L1122)

```diff
-           throw new Error(`msgpack: ext type ${LI} of ${II} bytes`)
-         }
-       }
-     }
-     const KI = new TextEncoder,
-       SI = -(2n ** 63n),
-       fI = 2n ** 63n - 1n,
-       GI = 2n ** 64n - 1n;
- 
-     function uI(II) {
-       const LI = new yI;
-       return LI.value(II, 0), LI.bytes()
-     }
-     class yI {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
- ... (848 more removed lines; see GitHub link above)
+           if (lV.holders.has(kV)) return null;
+           return lV.holders.add(kV), lV.loaded.catch((() => ZV(VV, GV, FV, !0)))
+         }(GV, FV, iV, VV);
+         if (null !== kV) return kV
+       }
+       return ZV(GV, FV, iV, lV)
+     }
+     async function ZV(VV, GV, FV, kV) {
+       const IV = "string" === typeof VV ? VV : null,
+         dV = await gV(VV, GV),
+         XV = await oV(dV, IV, FV),
+         {
+           width: MV,
+           height: LV
+         } = XV,
+         jV = AV++,
+ ... (47 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L6` → after: `L4-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L4-L129) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L4-L6)

```diff
-   44174: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => XI,
+   44150: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV
+     });
+     var kV = FV(1930),
+       iV = FV(897);
+ 
+     function lV() {
+       return Date.now() - performance.now()
+     }
+     class fV {
+       constructor() {
+         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = lV(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
+           for (const GV of VV) this.viewChanges.push([GV.time, GV.isIntersecting]);
+           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
+         }, this.onHeartbeat = () => {
+ ... (110 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L20` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L131-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L131-L136) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L8-L20)

```diff
-       g: () => BI,
-       k: () => JI,
-       l: () => cI,
-       n: () => HI
-     });
-     const AI = 4,
-       XI = 1e4;
-     let aI = 0,
-       KI = 0,
-       SI = 0,
-       fI = 0,
-       GI = 0,
-       uI = 0,
+       h: () => yV
+     });
+     var kV = FV(7867),
+       iV = FV(4268),
+       lV = FV(7735);
+     let fV = !1,
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L22-L44` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L138-L144) · [Before (L22-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L22-L44)

```diff
-     const TI = [];
- 
-     function HI(II) {
-       TI.push(II), vI()
-     }
- 
-     function vI() {
-       if (!yI) {
-         yI = !0;
-         try {
-           for (; uI < AI && TI.length > 0;) {
-             const II = TI.shift();
-             uI++;
-             let LI = !1;
-             const eI = () => {
-                 LI || (LI = !0, clearTimeout(AI), uI--, vI())
- ... (7 more removed lines; see GitHub link above)
+ 
+     function yV(VV) {
+       fV = !0;
+       try {
+         VV()
+       } finally {
+         fV = !1
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L49-L71` → after: `L149-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L149-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L149-L178) · [Before (L49-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L49-L71)

```diff
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       aI += eI, KI += eI * II, SI += eI * LI
-     }
- 
-     function JI() {
-       fI++
-     }
- 
-     function BI() {
-       GI++
-     }
- 
-     function hI() {
-       return {
-         keptImages: aI,
-         keptImageKiB: Math.round(KI / 1024),
- ... (7 more removed lines; see GitHub link above)
+       if (fV) return !1;
+       switch (VV) {
+         case kV.T.MouseDown:
+         case kV.T.MouseUp:
+         case kV.T.TouchStart:
+         case kV.T.TouchEnd:
+         case kV.T.TouchCancel:
+         case kV.T.TouchButton:
+           return !0;
+         case kV.T.KeyDown:
+         case kV.T.KeyUp:
+           return 0 === (GV & iV.e.Repeat) && !(0, lV.i)(document.activeElement);
+         default:
+           return !1
+       }
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L74-L88` → after: `L181-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L181-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L181-L192) · [Before (L74-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L74-L88)

```diff
-       i: () => TI,
-       l: () => pI,
-       m: () => dI,
-       o: () => zI,
-       r: () => wI
-     });
-     var AI = eI(876),
-       XI = eI(26),
-       aI = eI(29),
-       KI = eI(5873),
-       SI = eI(1576),
-       fI = eI(39097),
-       GI = eI(954),
-       uI = eI(121),
-       yI = eI(870);
+       h: () => lV,
+       k: () => iV
+     });
+     let kV = null;
+ 
+     function iV(VV) {
+       kV = VV
+     }
+ 
+     function lV(VV) {
+       kV === VV && (kV = null)
+     }
```
