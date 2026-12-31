# Changed — Bundle Modifications Report (Part 033 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `33 / 210` (**313** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L6937` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L4-L10) · [Before (L4-L6937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L4-L6937)

```diff
-   14221: (DD, ED) => {
-     ED.discordURLBuilder = function(DD) {
-       var ED;
-       const aD = (null === (ED = null === window || void 0 === window ? void 0 : window.location) || void 0 === ED ? void 0 : ED.hostname) || "localhost",
-         cD = DD.hostname.split("."),
-         mD = !DD.hostname.includes("trycloudflare.com") && !DD.hostname.includes("discordsays.com") && cD.length > 2 ? `/${cD[0]}` : "";
-       return DD.pathname.startsWith("/.proxy") ? `${DD.protocol}//${aD}${mD}${DD.pathname}${DD.search}` : `${DD.protocol}//${aD}/.proxy/colyseus${mD}${DD.pathname}${DD.search}`
-     }
-   },
-   14205: (DD, ED, aD) => {
-     var cD, mD, kD, TD, vD = aD(14120),
-       nD = aD(14212),
-       sD = aD(14171);
-     cD = new WeakMap, mD = new WeakMap, kD = new WeakMap, TD = new WeakMap, ED.Auth = class {
-       constructor(DD) {
-         this.http = DD, this.settings = {
- ... (6918 more removed lines; see GitHub link above)
+   45367: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU,
+       e: () => dU
+     });
+     var EU = aU(2770);
+     let cU = !1;
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6939-L7226` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L12-L13) · [Before (L6939-L7226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L6939-L7226)

```diff
-     function Dm(DD, ED) {
-       DD.Mq = ED
-     }
-     Oc.encode = function(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
-         offset: 0
-       };
-       const aD = DD.context,
-         cD = new Oc,
-         mD = new fc(cD),
-         kD = aD.schemas.get(DD.state.constructor);
-       kD > 0 && (cD.rootType = kD);
-       const TD = new Set,
-         vD = {},
-         nD = DD => {
-           if (void 0 === DD.extendsId || TD.has(DD.extendsId)) {
- ... (272 more removed lines; see GitHub link above)
+     function XU() {
+       cU = !0
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7229-L7230` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L16-L17) · [Before (L7229-L7230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7229-L7230)

```diff
-     function mm(DD) {
-       return new cm((() => new DD), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
+     function dU() {
+       cU && (cU = !1, (0, EU.c)())
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7242-L7276` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L20-L22) · [Before (L7242-L7276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7242-L7276)

```diff
-   14120: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       __addDisposableResource: () => RD,
-       __assign: () => kD,
-       __asyncDelegator: () => ND,
-       __asyncGenerator: () => PD,
-       __asyncValues: () => GD,
-       __await: () => AD,
-       __awaiter: () => CD,
-       __classPrivateFieldGet: () => qD,
-       __classPrivateFieldIn: () => JD,
-       __classPrivateFieldSet: () => BD,
-       __createBinding: () => jD,
-       __decorate: () => vD,
-       __disposeResources: () => oD,
-       __esDecorate: () => sD,
- ... (19 more removed lines; see GitHub link above)
+   45114: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => cU
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7278-L7290` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L24) · [Before (L7278-L7290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7278-L7290)

```diff
-     var cD = function(DD, ED) {
-       return cD = Object.setPrototypeOf || {
-         __proto__: []
-       }
-       instanceof Array && function(DD, ED) {
-         DD.__proto__ = ED
-       } || function(DD, ED) {
-         for (var aD in ED) Object.prototype.hasOwnProperty.call(ED, aD) && (DD[aD] = ED[aD])
-       }, cD(DD, ED)
-     };
- 
-     function mD(DD, ED) {
-       if ("function" !== typeof ED && null !== ED) throw new TypeError("Class extends value " + String(ED) + " is not a constructor or null");
+     let EU = null;
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7292-L7300` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L26-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L26-L30) · [Before (L7292-L7300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7292-L7300)

```diff
-       function aD() {
-         this.constructor = DD
-       }
-       cD(DD, ED), DD.prototype = null === ED ? Object.create(ED) : (aD.prototype = ED.prototype, new aD)
-     }
-     var kD = function() {
-       return kD = Object.assign || function(DD) {
-         for (var ED, aD = 1, cD = arguments.length; aD < cD; aD++)
-           for (var mD in ED = arguments[aD]) Object.prototype.hasOwnProperty.call(ED, mD) && (DD[mD] = ED[mD]);
+     function cU() {
+       return EU ??= aU.e(78).then((() => aU(56658))).then((UU => {
+         let {
+           TEXTURE_NAMES: pU
+         } = UU;
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7302-L7312` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L32-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L32-L34) · [Before (L7302-L7312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7302-L7312)

```diff
-       }, kD.apply(this, arguments)
-     };
- 
-     function TD(DD, ED) {
-       var aD = {};
-       for (var cD in DD) Object.prototype.hasOwnProperty.call(DD, cD) && ED.indexOf(cD) < 0 && (aD[cD] = DD[cD]);
-       if (null != DD && "function" === typeof Object.getOwnPropertySymbols) {
-         var mD = 0;
-         for (cD = Object.getOwnPropertySymbols(DD); mD < cD.length; mD++) ED.indexOf(cD[mD]) < 0 && Object.prototype.propertyIsEnumerable.call(DD, cD[mD]) && (aD[cD[mD]] = DD[cD[mD]])
-       }
-       return aD
+       }), (UU => {
+         throw EU = null, UU
+       })), EU
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7314-L7321` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L36-L39) · [Before (L7314-L7321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7314-L7321)

```diff
- 
-     function vD(DD, ED, aD, cD) {
-       var mD, kD = arguments.length,
-         TD = kD < 3 ? ED : null === cD ? cD = Object.getOwnPropertyDescriptor(ED, aD) : cD;
-       if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) TD = Reflect.decorate(DD, ED, aD, cD);
-       else
-         for (var vD = DD.length - 1; vD >= 0; vD--)(mD = DD[vD]) && (TD = (kD < 3 ? mD(TD) : kD > 3 ? mD(ED, aD, TD) : mD(ED, aD)) || TD);
-       return kD > 3 && TD && Object.defineProperty(ED, aD, TD), TD
+   },
+   45237: (UU, pU, aU) => {
+     function EU(UU) {
+       return "string" === typeof UU ? UU : UU.key
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7323-L7326` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L41-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L41-L71) · [Before (L7323-L7326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7323-L7326)

```diff
- 
-     function nD(DD, ED) {
-       return function(aD, cD) {
-         ED(aD, cD, DD)
+     aU.d(pU, {
+       d: () => cU,
+       e: () => EU
+     });
+     class cU {
+       constructor(UU, pU) {
+         this.layout = pU, this.layers = new Map;
+         const aU = UU.split("\n"),
+           EU = pU.imagesPerAtlas.reduce(((UU, pU) => UU + pU), 0);
+         aU.length === EU && pU.blockAtlasUrls.length === pU.imagesPerAtlas.length ? aU.forEach(((UU, pU) => {
+           this.layers.set(UU, pU)
+         })) : console.warn(`[blockIcon] icons draw from texture files: ${aU.length} texture names for the built atlas's ${EU} layers`)
+       }
+       cell(UU, pU) {
+         const aU = this.layers.get(UU);
+         if (void 0 === aU) return null;
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7330-L7353` → after: `L82-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L82-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L82-L85) · [Before (L7330-L7353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7330-L7353)

```diff
-     function sD(DD, ED, aD, cD, mD, kD) {
-       function TD(DD) {
-         if (void 0 !== DD && "function" !== typeof DD) throw new TypeError("Function expected");
-         return DD
-       }
-       for (var vD, nD = cD.kind, sD = "getter" === nD ? "get" : "setter" === nD ? "set" : "value", ID = !ED && DD ? cD.static ? DD : DD.prototype : null, uD = ED || (ID ? Object.getOwnPropertyDescriptor(ID, cD.name) : {}), yD = !1, SD = aD.length - 1; SD >= 0; SD--) {
-         var CD = {};
-         for (var FD in cD) CD[FD] = "access" === FD ? {} : cD[FD];
-         for (var FD in cD.access) CD.access[FD] = cD.access[FD];
-         CD.addInitializer = function(DD) {
-           if (yD) throw new TypeError("Cannot add initializers after decoration has completed");
-           kD.push(TD(DD || null))
-         };
-         var jD = (0, aD[SD])("accessor" === nD ? {
-           get: uD.get,
-           set: uD.set
- ... (8 more removed lines; see GitHub link above)
+     function XU() {
+       return EU ??= Promise.all([aU.e(315), aU.e(1)]).then((() => aU(45477))).then((UU => (cU = UU, UU)), (UU => {
+         throw EU = null, UU
+       })), EU
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7356-L7358` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L113-L114) · [Before (L7356-L7358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7356-L7358)

```diff
-     function ID(DD, ED, aD) {
-       for (var cD = arguments.length > 2, mD = 0; mD < ED.length; mD++) aD = cD ? ED[mD].call(DD, aD) : ED[mD].call(DD);
-       return cD ? aD : void 0
+     function CU(UU) {
+       return null !== bU && bU.hasBlockModelIcon(UU)
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7362` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L118-L119) · [Before (L7362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7362)

```diff
-       return "symbol" === typeof DD ? DD : "".concat(DD)
+       var pU, aU;
+       return null !== (pU = null === (aU = bU) || void 0 === aU ? void 0 : aU.blockModelIconModels(UU)) && void 0 !== pU ? pU : [UU]
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7366-L7490` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L123) · [Before (L7366-L7490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7366-L7490)

```diff
-       return "symbol" === typeof ED && (ED = ED.description ? "[".concat(ED.description, "]") : ""), Object.defineProperty(DD, "name", {
-         configurable: !0,
-         value: aD ? "".concat(aD, " ", ED) : ED
-       })
-     }
- 
-     function SD(DD, ED) {
-       if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(DD, ED)
-     }
- 
-     function CD(DD, ED, aD, cD) {
-       return new(aD || (aD = Promise))((function(mD, kD) {
-         function TD(DD) {
-           try {
-             nD(cD.next(DD))
-           } catch (ED) {
- ... (109 more removed lines; see GitHub link above)
+       return null !== bU && bU.hasBlockModelIcon(UU) ? bU.getBlockModelIconUrl(UU, pU, aU) : null
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7494-L7506` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L127-L128) · [Before (L7494-L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7494-L7506)

```diff
-       var ED = "function" === typeof Symbol && Symbol.iterator,
-         aD = ED && DD[ED],
-         cD = 0;
-       if (aD) return aD.call(DD);
-       if (DD && "number" === typeof DD.length) return {
-         next: function() {
-           return DD && cD >= DD.length && (DD = void 0), {
-             value: DD && DD[cD++],
-             done: !DD
-           }
-         }
-       };
-       throw new TypeError(ED ? "Object is not iterable." : "Symbol.iterator is not defined.")
+       var pU, aU;
+       return null !== (pU = null === (aU = bU) || void 0 === aU ? void 0 : aU.drawnBlockModelIconUrl(UU)) && void 0 !== pU ? pU : null
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7509-L7513` → after: `L138-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L138-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L138-L145) · [Before (L7509-L7513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7509-L7513)

```diff
-     function bD(DD, ED) {
-       var aD = "function" === typeof Symbol && DD[Symbol.iterator];
-       if (!aD) return DD;
-       var cD, mD, kD = aD.call(DD),
-         TD = [];
+     function ZU() {
+       return lU ??= aU.e(9).then((() => aU(40599))).then((UU => (RU && (RU = !1, (0, DU.c)()), {
+         rotated: UU.rotatedBlockTextures,
+         animated: UU.animatedBlockTextures,
+         layout: UU
+       })), (UU => (lU = null, RU = !0, console.warn("[bloxd-wasm-client] the built block atlas did not load, so block icons with no file of their own stay blank", UU), null))), lU
+     }
+     async function xU() {
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7515-L7516` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L147-L148) · [Before (L7515-L7516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7515-L7516)

```diff
-         for (;
-           (void 0 === ED || ED-- > 0) && !(cD = kD.next()).done;) TD.push(cD.value)
+         const [UU, pU] = await Promise.all([ZU(), (0, WU.b)()]);
+         null !== UU && (FU = new qU.d(pU, UU.layout))
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7518-L7526` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L150) · [Before (L7518-L7526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7518-L7526)

```diff
-         mD = {
-           error: vD
-         }
-       } finally {
-         try {
-           cD && !cD.done && (aD = kD.return) && aD.call(kD)
-         } finally {
-           if (mD) throw mD.error
-         }
+         console.warn("[blockIcon] icons draw from texture files: the built atlas's texture names did not load", UU)
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7530-L7532` → after: `L153-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L153-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L153-L163) · [Before (L7530-L7532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7530-L7532)

```diff
- 
-     function WD() {
-       for (var DD = [], ED = 0; ED < arguments.length; ED++) DD = DD.concat(bD(arguments[ED]));
+     async function zU() {
+       if (null === FU) {
+         PU ??= xU();
+         const UU = PU;
+         IU ??= new Promise((pU => {
+           const aU = setTimeout(pU, 250);
+           UU.then((() => {
+             clearTimeout(aU), pU()
+           }))
+         })), await IU
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7537-L7542` → after: `L175-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L175-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L175-L182) · [Before (L7537-L7542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7537-L7542)

```diff
-       for (var DD = 0, ED = 0, aD = arguments.length; ED < aD; ED++) DD += arguments[ED].length;
-       var cD = Array(DD),
-         mD = 0;
-       for (ED = 0; ED < aD; ED++)
-         for (var kD = arguments[ED], TD = 0, vD = kD.length; TD < vD; TD++, mD++) cD[mD] = kD[TD];
-       return cD
+       return SU || (SU = !0, (VU ??= Promise.all([aU.e(315), aU.e(3)]).then((() => aU(66530))).then((UU => (bU = UU, !0)), (UU => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", UU), !1))), VU).then((UU => {
+         UU && (0, DU.c)()
+       }))), GU ??= Promise.all([(0, MU.d)(), (0, AU.g)(), (0, uU.c)(), aU.e(294).then((() => aU(40373)))]).then((UU => {
+         let [, , pU, aU] = UU;
+         pU.followBundledTextures(), NU = pU, LU = aU, (0, DU.c)()
+       }), (UU => {
+         GU = null, console.warn("[bloxd-wasm-client] the item icon tables did not load, so item icons stay blank", UU)
+       })), GU
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7545-L7548` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L185-L187) · [Before (L7545-L7548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7545-L7548)

```diff
-     function MD(DD, ED, aD) {
-       if (aD || 2 === arguments.length)
-         for (var cD, mD = 0, kD = ED.length; mD < kD; mD++) !cD && mD in ED || (cD || (cD = Array.prototype.slice.call(ED, 0, mD)), cD[mD] = ED[mD]);
-       return DD.concat(cD || Array.prototype.slice.call(ED))
+     function jU(UU) {
+       var pU, aU;
+       return null !== (pU = null === (aU = (0, BU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : NU.itemSpriteUrl(UU)
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7552` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L191-L192) · [Before (L7552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7552)

```diff
-       return this instanceof AD ? (this.v = DD, this) : new AD(DD)
+       var pU, aU;
+       return null !== (pU = null === (aU = (0, BU.h)()) || void 0 === aU ? void 0 : aU.textureUrl(UU)) && void 0 !== pU ? pU : null
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7555-L7594` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L195-L197) · [Before (L7555-L7594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7555-L7594)

```diff
-     function PD(DD, ED, aD) {
-       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
-       var cD, mD = aD.apply(DD, ED || []),
-         kD = [];
-       return cD = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), TD("next"), TD("throw"), TD("return", (function(DD) {
-         return function(ED) {
-           return Promise.resolve(ED).then(DD, sD)
-         }
-       })), cD[Symbol.asyncIterator] = function() {
-         return this
-       }, cD;
- 
-       function TD(DD, ED) {
-         mD[DD] && (cD[DD] = function(ED) {
-           return new Promise((function(aD, cD) {
-             kD.push([DD, ED, aD, cD]) > 1 || vD(DD, ED)
- ... (24 more removed lines; see GitHub link above)
+     function QU(UU) {
+       var pU;
+       return null !== (pU = eU(UU)) && void 0 !== pU ? pU : NU.blockTextureUrl(UU)
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7598-L7612` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L201-L202) · [Before (L7598-L7612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7598-L7612)

```diff
-       var ED, aD;
-       return ED = {}, cD("next"), cD("throw", (function(DD) {
-         throw DD
-       })), cD("return"), ED[Symbol.iterator] = function() {
-         return this
-       }, ED;
- 
-       function cD(cD, mD) {
-         ED[cD] = DD[cD] ? function(ED) {
-           return (aD = !aD) ? {
-             value: AD(DD[cD](ED)),
-             done: !1
-           } : mD ? mD(ED) : ED
-         } : mD
-       }
+       var pU;
+       return null !== (pU = (0, MU.c)(UU)) && void 0 !== pU ? pU : UU
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7616-L7635` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L206-L207) · [Before (L7616-L7635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7616-L7635)

```diff
-       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
-       var ED, aD = DD[Symbol.asyncIterator];
-       return aD ? aD.call(DD) : (DD = eD(DD), ED = {}, cD("next"), cD("throw"), cD("return"), ED[Symbol.asyncIterator] = function() {
-         return this
-       }, ED);
- 
-       function cD(aD) {
-         ED[aD] = DD[aD] && function(ED) {
-           return new Promise((function(cD, mD) {
-             (function(DD, ED, aD, cD) {
-               Promise.resolve(cD).then((function(ED) {
-                 DD({
-                   value: ED,
-                   done: aD
-                 })
-               }), ED)
- ... (4 more removed lines; see GitHub link above)
+       const pU = (0, BU.h)();
+       return null !== pU && (null !== pU.textureUrl(tU(UU)) || rU(UU).some((UU => null !== pU.modelUrl(UU))))
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7639-L7641` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L211-L212) · [Before (L7639-L7641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7639-L7641)

```diff
-       return Object.defineProperty ? Object.defineProperty(DD, "raw", {
-         value: ED
-       }) : DD.raw = ED, DD
+       var aU, EU, cU;
+       return null !== (aU = null !== (EU = null !== (cU = QU(UU)) && void 0 !== cU ? cU : null === pU || void 0 === pU ? void 0 : pU.rotated[UU]) && void 0 !== EU ? EU : null === pU || void 0 === pU ? void 0 : pU.animated[UU]) && void 0 !== aU ? aU : NU.notFoundUrl()
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7660-L7664` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L216) · [Before (L7660-L7664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7660-L7664)

```diff
-       if (DD && DD.__esModule) return DD;
-       var ED = {};
-       if (null != DD)
-         for (var aD = HD(DD), cD = 0; cD < aD.length; cD++) "default" !== aD[cD] && jD(ED, DD, aD[cD]);
-       return KD(ED, DD), ED
+       return void 0 !== (0, nU.e)(UU) ? UU : /^[1-9][0-9]*$/.test(UU) ? (0, nU.h)(Number(UU)) : void 0
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7668-L7669` → after: `L220-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L220-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L220-L224) · [Before (L7668-L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7668-L7669)

```diff
-       return DD && DD.__esModule ? DD : {
-         default: DD
+       var pU;
+       if (UU.startsWith(YU)) {
+         var aU;
+         const pU = (0, MU.c)(UU.slice(5));
+         return null !== (aU = void 0 === pU ? null : jU(pU)) && void 0 !== aU ? aU : NU.notFoundUrl()
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7673-L7688` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L229-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L229-L231) · [Before (L7673-L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7673-L7688)

```diff
-     function qD(DD, ED, aD, cD) {
-       if ("a" === aD && !cD) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof ED ? DD !== ED || !cD : !ED.has(DD)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === aD ? cD : "a" === aD ? cD.call(DD) : cD ? cD.value : ED.get(DD)
-     }
- 
-     function BD(DD, ED, aD, cD, mD) {
-       if ("m" === cD) throw new TypeError("Private method is not writable");
-       if ("a" === cD && !mD) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof ED ? DD !== ED || !mD : !ED.has(DD)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === cD ? mD.call(DD, aD) : mD ? mD.value = aD : ED.set(DD, aD), aD
-     }
- 
-     function JD(DD, ED) {
-       if (null === ED || "object" !== typeof ED && "function" !== typeof ED) throw new TypeError("Cannot use 'in' operator on non-object");
-       return "function" === typeof DD ? ED === DD : DD.has(ED)
+     function gU(UU) {
+       var pU;
+       return null !== (pU = jU(tU(UU))) && void 0 !== pU ? pU : NU.notFoundUrl()
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7692-L7701` → after: `L235-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L235-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L235-L276) · [Before (L7692-L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7692-L7701)

```diff
-       if (null !== ED && void 0 !== ED) {
-         if ("object" !== typeof ED && "function" !== typeof ED) throw new TypeError("Object expected.");
-         var cD, mD;
-         if (aD) {
-           if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
-           cD = ED[Symbol.asyncDispose]
-         }
-         if (void 0 === cD) {
-           if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
-           cD = ED[Symbol.dispose], aD && (mD = cD)
+       let {
+         half: EU,
+         pane: XU
+       } = aU;
+       return XU ? (0, cU.db)(UU) ? "PatternedPaneBlock" : "PaneBlock" : "StairsBlock" === pU ? pU : EU ? "SlabBlock" : "CubeBlock"
+     }
+     const wU = {
+         async blockIcon(UU) {
+           var pU;
+           let {
+             name: aU,
+             size: EU,
+             lineWidth: cU
+           } = UU;
+           await iU();
+           const XU = null !== (pU = kU(aU)) && void 0 !== pU ? pU : aU,
+ ... (26 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7703-L7708` → after: `L278-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L278-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L278-L315) · [Before (L7703-L7708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7703-L7708)

```diff
-         if ("function" !== typeof cD) throw new TypeError("Object not disposable.");
-         mD && (cD = function() {
-           try {
-             mD.call(this)
-           } catch (DD) {
-             return Promise.reject(DD)
+       },
+       OU = {
+         itemIcon: function(UU) {
+           var pU, aU, cU, XU;
+           if (null === NU) return iU(), vU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
+           if (sU(UU)) return {
+             kind: "icon",
+             url: null !== (aU = null !== (cU = null === (XU = (0, BU.h)()) || void 0 === XU ? void 0 : XU.textureUrl(UU)) && void 0 !== cU ? cU : NU.ingameIconUrl(UU)) && void 0 !== aU ? aU : NU.notFoundUrl()
+           };
+           if (UU.startsWith(dU)) return {
+             kind: "icon",
+             url: oU(UU.slice(9))
+           };
+           if (0 === (0, nU.k)()) return (0, hU.c)(), vU.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(UU);
+           const HU = null !== (pU = kU(UU)) && void 0 !== pU ? pU : UU,
+             DU = (0, nU.e)(HU),
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7710-L7740` → after: `L317-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L317-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L317-L326) · [Before (L7710-L7740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7710-L7740)

```diff
-         }), DD.stack.push({
-           value: ED,
-           dispose: cD,
-           async: aD
-         })
-       } else aD && DD.stack.push({
-         async: !0
-       });
-       return ED
-     }
-     var XD = "function" === typeof SuppressedError ? SuppressedError : function(DD, ED, aD) {
-       var cD = new Error(aD);
-       return cD.name = "SuppressedError", cD.error = DD, cD.suppressed = ED, cD
-     };
- 
-     function oD(DD) {
- ... (15 more removed lines; see GitHub link above)
+           return {
+             kind: "item",
+             url: KU
+           }
+         },
+         hasIcon: function(UU) {
+           return void 0 !== kU(UU) || sU(UU) || UU.startsWith(dU)
+         },
+         isItemName: function(UU) {
+           return void 0 !== kU(UU)
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L7742-L7785` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/265.js#L328) · [Before (L7742-L7785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/265.js#L7742-L7785)

```diff
-         if (1 === cD) return DD.hasError ? Promise.reject(DD.error) : Promise.resolve();
-         if (DD.hasError) throw DD.error
-       }()
-     }
- 
-     function LD(DD, ED) {
-       return "string" === typeof DD && /^\.\.?\//.test(DD) ? DD.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(DD, aD, cD, mD, kD) {
-         return aD ? ED ? ".jsx" : ".js" : !cD || mD && kD ? cD + mD + "." + kD.toLowerCase() + "js" : DD
-       })) : DD
-     }
-     const xD = {
-       __extends: mD,
-       __assign: kD,
-       __rest: TD,
-       __decorate: vD,
-       __param: nD,
- ... (28 more removed lines; see GitHub link above)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L7` → after: `L4-L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L4-L3159) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L4-L7)

```diff
-   14240: (DD, ED, aD) => {
-     async function cD(DD) {
-       const ED = await fetch(DD, {
-         priority: "low"
+   14370: (UU, pU) => {
+     pU.discordURLBuilder = function(UU) {
+       var pU;
+       const aU = (null === (pU = null === window || void 0 === window ? void 0 : window.location) || void 0 === pU ? void 0 : pU.hostname) || "localhost",
+         EU = UU.hostname.split("."),
+         cU = !UU.hostname.includes("trycloudflare.com") && !UU.hostname.includes("discordsays.com") && EU.length > 2 ? `/${EU[0]}` : "";
+       return UU.pathname.startsWith("/.proxy") ? `${UU.protocol}//${aU}${cU}${UU.pathname}${UU.search}` : `${UU.protocol}//${aU}/.proxy/colyseus${cU}${UU.pathname}${UU.search}`
+     }
+   },
+   14360: (UU, pU, aU) => {
+     var EU, cU, XU, dU, HU = aU(14258),
+       sU = aU(14362),
+       hU = aU(14315);
+     EU = new WeakMap, cU = new WeakMap, XU = new WeakMap, dU = new WeakMap, pU.Auth = class {
+       constructor(UU) {
+         this.http = UU, this.settings = {
+ ... (3140 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L11` → after: `L3161-L6650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR3161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L3161-L6650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L3161-L6650) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L9-L11)

```diff
-       if (!ED.ok) throw new Error(`Fetching ${DD} failed: HTTP ${ED.status}`);
-       const aD = ED.body.getReader();
-       for (; !(await aD.read()).done;);
+       let aU = UU.extraParents;
+       for (; aU;) pU.push({
+         ref: aU.ref,
+         index: aU.index
+       }), aU = aU.next;
+       return pU
+     }
+ 
+     function Ma(UU, pU, aU) {
+       const EU = pU.refTarget;
+       if (pU.isArray) {
+         const pU = EU.items,
+           cU = pU[aU];
+         if (void 0 !== cU && cU[KU] === UU) return !0;
+         for (let aU = 0, EU = pU.length; aU < EU; aU++) {
+           const EU = pU[aU];
+ ... (3474 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L13-L17` → after: `L6652-L6995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6652-L6995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L6652-L6995) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L13-L17)

```diff
-     aD.d(ED, {
-       b: () => cD
-     })
-   },
-   14260: (DD, ED, aD) => {
+     class Kc extends Error {
+       constructor(UU) {
+         super(UU), this.name = "DecodingWarning"
+       }
+     }
+     const Vc = {
+       value: 0,
+       enumerable: !1,
+       writable: !0
+     };
+     class bc {
+       refs = new Map;
+       refCount = {};
+       deletedRefs = new Set;
+       callbacks = {};
+       nextUniqueId = 0;
+ ... (328 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L19-L32` → after: `L6997-L7077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L6997-L7077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L6997-L7077) · [Before (L19-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L19-L32)

```diff
-       let {
-         afterJoin: aD,
-         joining: cD,
-         idle: mD,
-         fetchFile: kD,
-         ka: TD = () => !1
-       } = ED;
-       const vD = ED => {
-         ED >= DD.length || TD() || aD((() => {
-           mD((() => {
-             TD() || (cD() ? vD(ED) : kD(DD[ED]).catch((() => {})).finally((() => {
-               vD(ED + 1)
-             })))
-           }))
+       UU.wZ = pU
+     }
+     Wc.encode = function(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
+         offset: 0
+       };
+       const aU = UU.context,
+         EU = new Wc,
+         cU = new Mc(EU),
+         XU = aU.schemas.get(UU.state.constructor);
+       XU > 0 && (EU.rootType = XU);
+       const dU = new Set,
+         HU = {},
+         sU = UU => {
+           if (void 0 === UU.extendsId || dU.has(UU.extendsId)) {
+             dU.add(UU.id), EU.types.push(UU);
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L35` → after: `L7080-L7251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7080-L7251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7080-L7251) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L35)

```diff
-       vD(0)
+       aU.types.forEach((UU => {
+         const pU = EU.get(UU.id),
+           XU = Op.initialize(pU),
+           dU = [];
+         let HU = UU;
+         do {
+           dU.push(HU), HU = aU.types.find((UU => UU.id === HU.extendsId))
+         } while (HU);
+         let sU = 0;
+         dU.reverse().forEach((UU => {
+           cU(XU, UU, sU), sU += UU.fields.length
+         }))
+       }));
+       const XU = new(EU.get(aU.rootType || 0));
+       return new Cc(XU, EU)
+     }, Wc.makeEncodable = function(UU) {
+ ... (156 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L37-L47` → after: `L7253-L7265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7253-L7265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7253-L7265) · [Before (L37-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L37-L47)

```diff
-     aD.d(ED, {
-       d: () => cD
-     })
-   },
-   14273: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => vD,
-       f: () => TD,
-       g: () => kD,
-       i: () => mD
-     });
+     const Fc = {
+       get(UU) {
+         if (UU instanceof Cc) return new Rc(UU);
+         if ("XA" in UU.jK) return new Rc(UU.jK.XA);
+         throw new Error("Invalid room or decoder")
+       },
+       getLegacy(UU) {
+         if (UU instanceof Cc) return qc(UU);
+         if ("XA" in UU.jK) return qc(UU.jK.XA);
+         throw new Error("Invalid room or decoder")
+       },
+       getRawChanges: (UU, pU) => lc(UU, pU)
+     };
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L50` → after: `L7271-L7274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7271-L7274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7271-L7274) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L50)

```diff
-         this.maxMs = DD, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this._factory = UU, this._maxSize = pU.maxSize ?? 1 / 0;
+         const aU = pU.preallocate ?? 0;
+         for (let EU = 0; EU < aU; EU++) this._free.push(UU())
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L52-L53` → after: `L7276-L7277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7276-L7277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7276-L7277) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L52-L53)

```diff
-       get settled() {
-         return "settled" === this.phase
+       acquire() {
+         return this._free.length > 0 ? this._free.pop() : this._factory()
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L55-L56` → after: `L7279-L7338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7279-L7338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7279-L7338) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L55-L56)

```diff
-       entered() {
-         "out" === this.phase && this.start()
+       release(UU) {
+         Uc.reset(UU), this._free.length < this._maxSize && this._free.push(UU)
+       }
+       get size() {
+         return this._free.length
+       }
+     }
+ 
+     function Ic(UU) {
+       return new Pc((() => new UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
+     }
+     Wp("map", {
+       constructor: WE
+     }), Wp("array", {
+       constructor: TE
+     }), Wp("set", {
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L58-L59` → after: `L7340-L7351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7340-L7351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7340-L7351) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L58-L59)

```diff
-       chunkArrived() {
-         "settling" === this.phase && (this.lastChunkAt = performance.now())
+       instanceof Array && function(UU, pU) {
+         UU.__proto__ = pU
+       } || function(UU, pU) {
+         for (var aU in pU) Object.prototype.hasOwnProperty.call(pU, aU) && (UU[aU] = pU[aU])
+       }, EU(UU, pU)
+     };
+ 
+     function cU(UU, pU) {
+       if ("function" !== typeof pU && null !== pU) throw new TypeError("Class extends value " + String(pU) + " is not a constructor or null");
+ 
+       function aU() {
+         this.constructor = UU
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L61-L62` → after: `L7353-L7368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7353-L7368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7353-L7368) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L61-L62)

```diff
-       worldReset() {
-         "out" !== this.phase && this.start()
+       EU(UU, pU), UU.prototype = null === pU ? Object.create(pU) : (aU.prototype = pU.prototype, new aU)
+     }
+     var XU = function() {
+       return XU = Object.assign || function(UU) {
+         for (var pU, aU = 1, EU = arguments.length; aU < EU; aU++)
+           for (var cU in pU = arguments[aU]) Object.prototype.hasOwnProperty.call(pU, cU) && (UU[cU] = pU[cU]);
+         return UU
+       }, XU.apply(this, arguments)
+     };
+ 
+     function dU(UU, pU) {
+       var aU = {};
+       for (var EU in UU) Object.prototype.hasOwnProperty.call(UU, EU) && pU.indexOf(EU) < 0 && (aU[EU] = UU[EU]);
+       if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
+         var cU = 0;
+         for (EU = Object.getOwnPropertySymbols(UU); cU < EU.length; cU++) pU.indexOf(EU[cU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, EU[cU]) && (aU[EU[cU]] = UU[EU[cU]])
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L64-L65` → after: `L7370-L7384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7370-L7384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7370-L7384) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L64-L65)

```diff
-       left() {
-         return this.phase = "out", clearTimeout(this.timer), this.timer = void 0, this.waiters.splice(0)
+       return aU
+     }
+ 
+     function HU(UU, pU, aU, EU) {
+       var cU, XU = arguments.length,
+         dU = XU < 3 ? pU : null === EU ? EU = Object.getOwnPropertyDescriptor(pU, aU) : EU;
+       if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) dU = Reflect.decorate(UU, pU, aU, EU);
+       else
+         for (var HU = UU.length - 1; HU >= 0; HU--)(cU = UU[HU]) && (dU = (XU < 3 ? cU(dU) : XU > 3 ? cU(pU, aU, dU) : cU(pU, aU)) || dU);
+       return XU > 3 && dU && Object.defineProperty(pU, aU, dU), dU
+     }
+ 
+     function sU(UU, pU) {
+       return function(aU, EU) {
+         pU(aU, EU, UU)
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L67-L68` → after: `L7386-L7391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7386-L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7386-L7391) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L67-L68)

```diff
-       whenSettled(DD) {
-         this.entered(), "settled" === this.phase ? DD() : this.waiters.push(DD)
+     }
+ 
+     function hU(UU, pU, aU, EU, cU, XU) {
+       function dU(UU) {
+         if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
+         return UU
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L70-L71` → after: `L7393-L7409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7393-L7409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7393-L7409) · [Before (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L70-L71)

```diff
-       start() {
-         clearTimeout(this.timer), this.phase = "settling", this.enteredAt = performance.now(), this.lastChunkAt = this.enteredAt, this.arm()
+       for (var HU, sU = EU.kind, hU = "getter" === sU ? "get" : "setter" === sU ? "set" : "value", DU = !pU && UU ? EU.static ? UU : UU.prototype : null, vU = pU || (DU ? Object.getOwnPropertyDescriptor(DU, EU.name) : {}), AU = !1, nU = aU.length - 1; nU >= 0; nU--) {
+         var MU = {};
+         for (var KU in EU) MU[KU] = "access" === KU ? {} : EU[KU];
+         for (var KU in EU.access) MU.access[KU] = EU.access[KU];
+         MU.addInitializer = function(UU) {
+           if (AU) throw new TypeError("Cannot add initializers after decoration has completed");
+           XU.push(dU(UU || null))
+         };
+         var VU = (0, aU[nU])("accessor" === sU ? {
+           get: vU.get,
+           set: vU.set
+         } : vU[hU], MU);
+         if ("accessor" === sU) {
+           if (void 0 === VU) continue;
+           if (null === VU || "object" !== typeof VU) throw new TypeError("Object expected");
+           (HU = dU(VU.get)) && (vU.get = HU), (HU = dU(VU.set)) && (vU.set = HU), (HU = dU(VU.init)) && cU.unshift(HU)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L73-L81` → after: `L7411-L7446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7411-L7446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7411-L7446) · [Before (L73-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L73-L81)

```diff
-       arm() {
-         const DD = Math.min(this.lastChunkAt + 4e3, this.enteredAt + this.maxMs) - performance.now();
-         if (DD > 0) this.timer = setTimeout((() => {
-           this.timer = void 0, this.arm()
-         }), DD);
-         else {
-           this.phase = "settled";
-           for (const DD of this.waiters.splice(0)) try {
-             DD()
+       DU && Object.defineProperty(DU, EU.name, vU), AU = !0
+     }
+ 
+     function DU(UU, pU, aU) {
+       for (var EU = arguments.length > 2, cU = 0; cU < pU.length; cU++) aU = EU ? pU[cU].call(UU, aU) : pU[cU].call(UU);
+       return EU ? aU : void 0
+     }
+ 
+     function vU(UU) {
+       return "symbol" === typeof UU ? UU : "".concat(UU)
+     }
+ 
+     function AU(UU, pU, aU) {
+       return "symbol" === typeof pU && (pU = pU.description ? "[".concat(pU.description, "]") : ""), Object.defineProperty(UU, "name", {
+         configurable: !0,
+         value: aU ? "".concat(aU, " ", pU) : pU
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L83` → after: `L7448-L7562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7448-L7562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7448-L7562) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L83)

```diff
-             console.error("A wait for the join's chunks failed", ED)
+             XU(pU)
+           }
+         }
+ 
+         function sU(UU) {
+           var pU;
+           UU.done ? cU(UU.value) : (pU = UU.value, pU instanceof aU ? pU : new aU((function(UU) {
+             UU(pU)
+           }))).then(dU, HU)
+         }
+         sU((EU = EU.apply(UU, pU || [])).next())
+       }))
+     }
+ 
+     function KU(UU, pU) {
+       var aU, EU, cU, XU = {
+ ... (99 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L92` → after: `L7592-L7593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7592-L7593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7592-L7593) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L92)

```diff
-       mD.chunkArrived(), kD.chunkArrived()
+       for (var UU = [], pU = 0; pU < arguments.length; pU++) UU = UU.concat(rU(arguments[pU]));
+       return UU
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L96` → after: `L7597-L7602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7597-L7602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7597-L7602) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L96)

```diff
-       mD.worldReset(), kD.worldReset()
+       for (var UU = 0, pU = 0, aU = arguments.length; pU < aU; pU++) UU += arguments[pU].length;
+       var EU = Array(UU),
+         cU = 0;
+       for (pU = 0; pU < aU; pU++)
+         for (var XU = arguments[pU], dU = 0, HU = XU.length; dU < HU; dU++, cU++) EU[cU] = XU[dU];
+       return EU
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L112-L114` → after: `L7606-L7630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7606-L7630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7606-L7630) · [Before (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L112-L114)

```diff
-       const cD = aD => {
-           (0, mD.c)(ED(), (() => {
-             "inGame" === ED() ? DD.whenSettled(aD) : aD()
+       if (aU || 2 === arguments.length)
+         for (var EU, cU = 0, XU = pU.length; cU < XU; cU++) !EU && cU in pU || (EU || (EU = Array.prototype.slice.call(pU, 0, cU)), EU[cU] = pU[cU]);
+       return UU.concat(EU || Array.prototype.slice.call(pU))
+     }
+ 
+     function qU(UU) {
+       return this instanceof qU ? (this.v = UU, this) : new qU(UU)
+     }
+ 
+     function lU(UU, pU, aU) {
+       if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
+       var EU, cU = aU.apply(UU, pU || []),
+         XU = [];
+       return EU = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), dU("next"), dU("throw"), dU("return", (function(UU) {
+         return function(pU) {
+           return Promise.resolve(pU).then(UU, hU)
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L116-L142` → after: `L7632-L7639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7632-L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7632-L7639) · [Before (L116-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L116-L142)

```diff
-         },
-         kD = TD.l.subscribe("appManagerUpdated|gameState", (ED => {
-           if ("inGame" !== ED)
-             for (const aD of DD.left()) cD(aD);
-           else DD.entered()
-         }));
-       return {
-         wait: {
-           afterJoin: cD,
-           joining: () => {
-             const aD = ED();
-             return (0, mD.g)(aD) || "inGame" === aD && !DD.settled
-           },
-           idle: aD
-         },
-         settledIdle: (DD, ED) => {
- ... (11 more removed lines; see GitHub link above)
+         }, pU && (EU[UU] = pU(EU[UU])))
+       }
+ 
+       function HU(UU, pU) {
+         try {
+           (aU = cU[UU](pU)).value instanceof qU ? Promise.resolve(aU.value.v).then(sU, hU) : DU(XU[0][2], aU)
+         } catch (EU) {
+           DU(XU[0][3], EU)
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L164-L168` → after: `L7701-L7703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7701-L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7701-L7703) · [Before (L164-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L164-L168)

```diff
-       return DD.find((DD => {
-         var aD;
-         const cD = null === (aD = /\.([^.]+)$/.exec(DD.split("?", 1)[0])) || void 0 === aD ? void 0 : aD[1];
-         return void 0 !== cD && ED(cD.toLowerCase())
-       }))
+       return Object.defineProperty ? Object.defineProperty(UU, "raw", {
+         value: pU
+       }) : UU.raw = pU, UU
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L170-L217` → after: `L7705-L7778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7705-L7778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7705-L7778) · [Before (L170-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L170-L217)

```diff
-     const nD = function(DD) {
-       const ED = new Set,
-         aD = new Set,
-         mD = ED => ED.flatMap((ED => {
-           const aD = vD((0, cD.s)(ED).src, DD.canPlay);
-           return void 0 === aD ? [] : [aD]
-         }));
-       return kD => {
-         var vD;
-         const nD = (0, cD.l)(kD),
-           sD = [];
-         ED.has(nD) || (ED.add(nD), sD.push(...mD((0, cD.n)(nD).filter((DD => DD !== kD)))));
-         const [ID, uD] = null !== (vD = [...cD.d].find((DD => {
-           let [, ED] = DD;
-           return ED.includes(nD)
-         }))) && void 0 !== vD ? vD : [void 0, []];
- ... (32 more removed lines; see GitHub link above)
+     var IU = Object.create ? function(UU, pU) {
+         Object.defineProperty(UU, "default", {
+           enumerable: !0,
+           value: pU
+         })
+       } : function(UU, pU) {
+         UU.default = pU
+       },
+       ZU = function(UU) {
+         return ZU = Object.getOwnPropertyNames || function(UU) {
+           var pU = [];
+           for (var aU in UU) Object.prototype.hasOwnProperty.call(UU, aU) && (pU[pU.length] = aU);
+           return pU
+         }, ZU(UU)
+       };
+ 
+ ... (58 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L219-L241` → after: `L7780-L7847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR7780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L7780-L7847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/266.js#L7780-L7847) · [Before (L219-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/266.js#L219-L241)

```diff
-       if (SD = null, (0, uD.e)(aD)) return;
-       if (FD = aD, null !== CD && DD._playLock) return void(0, TD.e)(DD, .5 * ED, CD);
-       const cD = (0, TD.c)(DD, .5 * ED);
-       CD = DD._playLock ? cD : null, null !== CD && DD.once("resume", (() => {
-         (0, uD.e)(FD) && (0, TD.e)(DD, 0, cD)
-       }))
-     }(0, uD.t)(((DD, ED) => {
-       var aD;
-       const mD = yD ??= function() {
-         const DD = new kD.Howl({
-           src: [...(0, ID.s)("uiClick").src]
-         });
-         return DD.once("load", (() => {
-           SD && jD(DD, SD.volume, SD.inputAt)
-         })), DD
-       }();
- ... (7 more removed lines; see GitHub link above)
+       return pU
+     }
+     var LU = "function" === typeof SuppressedError ? SuppressedError : function(UU, pU, aU) {
+       var EU = new Error(aU);
+       return EU.name = "SuppressedError", EU.error = UU, EU.suppressed = pU, EU
+     };
+ 
+     function GU(UU) {
+       function pU(pU) {
+         UU.error = UU.hasError ? new LU(pU, UU.error, "An error was suppressed during disposal.") : pU, UU.hasError = !0
+       }
+       var aU, EU = 0;
+       return function cU() {
+         for (; aU = UU.stack.pop();) try {
+           if (!aU.async && 1 === EU) return EU = 0, UU.stack.push(aU), Promise.resolve().then(cU);
+           if (aU.dispose) {
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L4-L23) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   14255: (DD, ED, aD) => {
+   14398: (UU, pU, aU) => {
+     function EU(UU, pU) {
+       let {
+         afterJoin: aU,
+         joining: EU,
+         idle: cU,
+         fetchFile: XU,
+         Fp: dU = () => !1
+       } = pU;
+       const HU = pU => {
+         pU >= UU.length || dU() || aU((() => {
+           cU((() => {
+             dU() || (EU() ? HU(pU) : XU(UU[pU]).catch((() => {})).finally((() => {
+               HU(pU + 1)
+             })))
+           }))
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L7-L13` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L32-L33) · [Before (L7-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L7-L13)

```diff
-       h: () => bE,
-       l: () => uE,
-       n: () => CE,
-       p: () => SE,
-       r: () => WE,
-       s: () => yE,
-       u: () => jE
+       g: () => XU,
+       k: () => cU
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L15-L139` → after: `L35-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L35-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L35-L70) · [Before (L15-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L15-L139)

```diff
-     const cD = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       mD = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       kD = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       TD = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       vD = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       nD = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       sD = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       ID = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       uD = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       yD = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       SD = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       CD = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       FD = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       jD = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       VD = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       eD = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (109 more removed lines; see GitHub link above)
+     class EU {
+       constructor(UU) {
+         this.maxMs = UU, this.phase = "out", this.enteredAt = 0, this.lastChunkAt = 0, this.timer = void 0, this.waiters = []
+       }
+       get settled() {
+         return "settled" === this.phase
+       }
+       entered() {
+         "out" === this.phase && this.start()
+       }
+       chunkArrived() {
+         "settling" === this.phase && (this.lastChunkAt = performance.now())
+       }
+       worldReset() {
+         "out" !== this.phase && this.start()
+       }
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L141` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L72) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L141)

```diff
-         })
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L176-L177` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L75-L76) · [Before (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L176-L177)

```diff
-     const VE = new Map,
-       eE = new Map;
+     const cU = new EU(8e3),
+       XU = new EU(6e4);
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L179-L190` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L78-L79) · [Before (L179-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L179-L190)

```diff
-     function bE(DD) {
-       const ED = jE(DD),
-         aD = ED[Math.floor(Math.random() * ED.length)];
-       if (ED.length > 1) {
-         const ED = function(DD, ED) {
-           const aD = `${ED}\n${DD}`;
-           let cD = eE.get(aD);
-           return void 0 === cD && (cD = jE(DD).filter((DD => nE.get(DD).group === ED)), eE.set(aD, cD)), cD
-         }(DD, nE.get(aD).group);
-         ED.length > 1 ? VE.set(aD, ED) : VE.delete(aD)
-       }
-       return aD
+     function dU() {
+       cU.chunkArrived(), XU.chunkArrived()
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L193-L194` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L82-L83) · [Before (L193-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L193-L194)

```diff
-     function WE(DD) {
-       return VE.get(DD)
+     function HU() {
+       cU.worldReset(), XU.worldReset()
```

#### 8. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L197-L200` → after: `L86-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L86-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L86-L96) · [Before (L197-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L197-L200)

```diff
-   14245: (DD, ED, aD) => {
-     function cD(DD) {
-       return DD >= 0 && DD <= 1
-     }
+   14401: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => AU,
+       f: () => nU,
+       h: () => MU
+     });
+     var EU = aU(28),
+       cU = aU(1320),
+       XU = aU(14403),
+       dU = aU(31),
+       HU = aU(979);
```

#### 9. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L203-L211` → after: `L99-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L99-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L99-L131) · [Before (L203-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L203-L211)

```diff
-       if (DD.volume(ED, aD), !cD(ED)) return;
-       if (!("loaded" !== DD.state() || DD._playLock)) return;
-       const mD = DD._soundById(aD);
-       mD && (mD._volume = ED)
-     }
- 
-     function kD(DD, ED) {
-       const aD = DD._inactiveSound();
-       return cD(ED) && (aD._volume = ED), DD.play(aD._id), mD(DD, ED, aD._id), aD._id
+       const EU = aU => {
+           (0, cU.d)(pU(), (() => {
+             "inGame" === pU() ? UU.whenSettled(aU) : aU()
+           }))
+         },
+         XU = dU.n.subscribe("appManagerUpdated|gameState", (pU => {
+           if ("inGame" !== pU)
+             for (const aU of UU.left()) EU(aU);
+           else UU.entered()
+         }));
+       return {
+         wait: {
+           afterJoin: EU,
+           joining: () => {
+             const aU = pU();
+             return (0, cU.e)(aU) || "inGame" === aU && !UU.settled
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L214-L216` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L142-L143) · [Before (L214-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L214-L216)

```diff
-       c: () => kD,
-       e: () => mD,
-       i: () => vD
+       d: () => sU,
+       h: () => hU
```

#### 11. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L218` → after: `L145-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L145-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L145-L149) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L218)

```diff
-     const TD = ["end", "stop", "playerror"];
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14398),
+       dU = aU(14401),
+       HU = aU(1618);
```

#### 12. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L221-L226` → after: `L152-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L152-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L152-L176) · [Before (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L221-L226)

```diff
-       const aD = () => {
-         if (function(DD) {
-             return "loaded" === DD.state() && !DD.playing() && !DD._playLock
-           }(DD)) {
-           for (const ED of TD) DD.off(ED, aD);
-           DD.unload(), null === ED || void 0 === ED || ED()
+       return UU.find((UU => {
+         var aU;
+         const EU = null === (aU = /\.([^.]+)$/.exec(UU.split("?", 1)[0])) || void 0 === aU ? void 0 : aU[1];
+         return void 0 !== EU && pU(EU.toLowerCase())
+       }))
+     }
+     const hU = function(UU) {
+       const pU = new Set,
+         aU = new Set,
+         cU = pU => pU.flatMap((pU => {
+           const aU = sU((0, EU.u)(pU).src, UU.canPlay);
+           return void 0 === aU ? [] : [aU]
+         }));
+       return dU => {
+         var HU;
+         const sU = (0, EU.h)(dU),
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L228-L230` → after: `L178-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L178-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/267.js#L178-L208) · [Before (L228-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/267.js#L228-L230)

```diff
-       };
-       for (const cD of TD) DD.on(cD, aD);
-       aD()
+         hU.length > 0 && (0, XU.c)(hU, UU)
+       }
+     }({
+       ...dU.b,
+       fetchFile: HU.e,
+       canPlay: UU => !!cU.Howler.codecs(UU)
+     })
+   },
+   14377: (UU, pU, aU) => {
+     aU.r(pU);
+     var EU = aU(1203),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(979),
+       HU = aU(14385),
+       sU = aU(1618),
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [268, 269];
+ export const ids = [268];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L4-L6)

```diff
-   14299: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       openRankBenefitPopup: () => JD
+   14390: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => hp,
+       e: () => Tp,
+       h: () => vp,
+       l: () => Mp,
+       p: () => np,
+       r: () => fp,
+       u: () => Ap,
+       x: () => Vp
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L37` → after: `L15-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L15-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L15-L146) · [Before (L8-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L8-L37)

```diff
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(70),
-       TD = aD(398),
-       vD = aD(2138),
-       nD = aD(4849),
-       sD = aD(5510),
-       ID = aD(2040),
-       uD = aD(2852),
-       yD = aD(5756),
-       SD = aD(1522),
-       CD = aD(1870),
-       FD = aD(1877),
-       jD = aD(4904),
-       VD = aD(2012),
-       eD = aD(1454),
- ... (14 more removed lines; see GitHub link above)
+     const EU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       cU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       XU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       dU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       HU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       sU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       hU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       DU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       vU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       AU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       nU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       MU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       KU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       VU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       bU = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
+       CU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (116 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L40-L54` → after: `L149-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L149-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L149-L152) · [Before (L40-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L40-L54)

```diff
-       var ED, aD;
-       let {
-         popup: cD,
-         placement: ID,
-         closePopup: CD
-       } = DD;
-       const {
-         t: GD
-       } = (0, SD.H)(), {
-         userContext: tD
-       } = (0, eD.d)(), KD = (0, wD.i)(), HD = tD.getPlayerRanks().includes(TD.f.rank), rD = (0, kD.useRef)(HD), [BD, JD] = (0, kD.useState)(uD.subscriptionsSold), RD = KD && (0, uD.subscriptionsSold)() && BD, XD = null !== (ED = cD.noteKey) && void 0 !== ED ? ED : KD ? function(D … [truncated]
-         return "homes" !== DD.benefit ? null : "rankBenefit:homeLockedTitle" === DD.titleKey ? "rankBenefit:homeLockedHint" : DD.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(cD) : null, oD = KD && (0, vD.d)(TD.f.id, Date.now()), LD = (0, WD.l)(oD && RD), xD = (0, WD.i)(KD), iD = function(DD, ED) {
-         return null === ED ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${ED}`
-       }(cD.benefit, ID), zD = KD ? RD || !oD ? "cancel" : "content" : "confirm";
+       const pU = sp.get(UU);
+       if (void 0 === pU) throw new Error(`Invalid sound name ${UU} (not in any sound group)`);
+       return pU
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L56-L70` → after: `L154-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L154-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L154-L190) · [Before (L56-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L56-L70)

```diff
-       function fD() {
-         const DD = nD.k.id;
-         (0, ND.e)(CD, {
-           productId: DD,
-           logIn: (DD, ED) => {
-             (0, AD.t)(cD.benefit, iD), (0, yD.h)(DD, ED)
-           },
-           source: iD,
-           doneValue: "self:superRank",
-           pointerKey: "rankBenefitBuy",
-           failedPointerKey: "rankBenefitBuyFailed",
-           onRefused: ED => {
-             ED === sD.h.rankTierNotSold && (0, PD.c)(DD)
-           }
-         })
+     function vp(UU) {
+       return Dp(UU).group
+     }
+ 
+     function Ap(UU) {
+       return Dp(UU).file
+     }
+ 
+     function np(UU) {
+       return sp.has(UU)
+     }
+ 
+     function Mp(UU) {
+       if (!(UU in Hp)) throw new Error(`Invalid sound group ${UU}`);
+       return Object.keys(Hp[UU].sounds)
+     }
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L72-L154` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L192) · [Before (L72-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L72-L154)

```diff
-       return (0, kD.useEffect)((() => {
-         HD && !rD.current && CD(), rD.current = HD
-       }), [HD, CD]), (0, QD.jsxs)(FD.k, {
-         className: "RankBenefitPopup",
-         title: cD.titleKey,
-         subtitle: KD ? cD.textKey : null !== (aD = cD.textKeyNoPurchase) && void 0 !== aD ? aD : cD.textKey,
-         textOpts: {
-           title: cD.params,
-           subtitle: cD.params
-         },
-         confirm: KD ? void 0 : {
-           text: "general:ok",
-           onClick: CD
-         },
-         padStartsOn: zD,
-         cancel: KD ? {
- ... (67 more removed lines; see GitHub link above)
+       return aU
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L158-L205` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L196) · [Before (L158-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L158-L205)

```diff
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const aD = function(DD, ED, aD) {
-         return null !== ED || DD.onlyWhereSold && !aD() ? void 0 !== DD.limitLine && ED !== DD.benefit ? {
-           kind: "line",
-           line: DD.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(DD, rD, wD.e);
-       if ("open" !== aD.kind) return void("line" === aD.kind && function(DD) {
-         var ED;
-         KD.d.addMessage({
-           content: [DD]
-         });
- ... (32 more removed lines; see GitHub link above)
+       return bp.get(UU)
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L208-L218` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L199-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L199-L209) · [Before (L208-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L208-L218)

```diff
-   14303: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => ID
-     });
-     var cD = aD(2040),
-       mD = aD(1645),
-       kD = aD(1870),
-       TD = aD(5435),
-       vD = aD(5518),
-       nD = aD(5748);
-     let sD = !1;
+   14382: (UU, pU, aU) => {
+     function EU(UU) {
+       return UU >= 0 && UU <= 1
+     }
+ 
+     function cU(UU, pU, aU) {
+       if (UU.volume(pU, aU), !EU(pU)) return;
+       if (!("loaded" !== UU.state() || UU._playLock)) return;
+       const cU = UU._soundById(aU);
+       cU && (cU._volume = pU)
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L221-L248` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L212-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L212-L213) · [Before (L221-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L221-L248)

```diff
-       sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
-         let {
-           productId: ED,
-           logIn: aD,
-           source: ID,
-           doneValue: uD,
-           pointerKey: yD,
-           failedPointerKey: SD,
-           onRefused: CD
-         } = DD;
-         sD = !0;
-         try {
-           const DD = await (0, vD.g)(ED, null, aD, ID);
-           if (!DD) return;
-           const mD = await TD.premiumCurrencyWalletStore.purchase(ED, null, DD, ID);
-           if (null !== mD) return null === CD || void 0 === CD || CD(mD), void kD.NotificationProvider.showAlertPopup({
- ... (12 more removed lines; see GitHub link above)
+       const aU = UU._inactiveSound();
+       return EU(pU) && (aU._volume = pU), UU.play(aU._id), cU(UU, pU, aU._id), aU._id
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L254` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L217) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L254)

```diff
-       d: () => TD,
+       c: () => cU,
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L257-L261` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L220) · [Before (L257-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L257-L261)

```diff
-     const cD = "Plugin|RankBenefits|Popup",
-       mD = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       kD = 32,
-       TD = 4e3,
-       vD = 200;
+     const dU = ["end", "stop", "playerror"];
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L264-L304` → after: `L223-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L223-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/268.js#L223-L234) · [Before (L264-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/268.js#L264-L304)

```diff
-       if ("object" !== typeof DD || null === DD) return null;
-       const {
-         benefit: ED,
-         titleKey: aD,
-         textKey: cD,
-         params: TD,
-         lapsed: nD,
-         textKeyNoPurchase: sD,
-         details: ID,
-         noteKey: uD,
-         onlyWhereSold: yD,
-         limitLine: SD
-       } = DD;
-       if (CD = ED, !mD.includes(CD) || "string" !== typeof aD || "string" !== typeof cD || "boolean" !== typeof nD) return null;
-       var CD;
-       const FD = {};
- ... (25 more removed lines; see GitHub link above)
+       return "loaded" === UU.state() && !UU.playing() && !UU._playLock
+     }
+ 
+     function sU(UU, pU) {
+       const aU = () => {
+         if (HU(UU)) {
+           for (const pU of dU) UU.off(pU, aU);
+           UU.unload(), null === pU || void 0 === pU || pU()
+         }
+       };
+       for (const EU of dU) UU.on(EU, aU);
+       aU()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [269, 270];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   14299: (DD, ED, aD) => {
+   14424: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L8)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L33` → after: `L10-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L10-L33) · [Before (L10-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L10-L33)

```diff
-       kD = aD(70),
-       TD = aD(398),
-       vD = aD(2138),
-       nD = aD(4849),
-       sD = aD(5510),
-       ID = aD(2040),
-       uD = aD(2852),
-       yD = aD(5756),
-       SD = aD(1522),
-       CD = aD(1870),
-       FD = aD(1877),
-       jD = aD(4904),
-       VD = aD(2012),
-       eD = aD(1454),
-       bD = aD(6124),
-       WD = aD(6043),
- ... (8 more removed lines; see GitHub link above)
+       XU = aU(76),
+       dU = aU(419),
+       HU = aU(2132),
+       sU = aU(4990),
+       hU = aU(5641),
+       DU = aU(2038),
+       vU = aU(2865),
+       AU = aU(5869),
+       nU = aU(1609),
+       MU = aU(1897),
+       KU = aU(1901),
+       VU = aU(5038),
+       bU = aU(2018),
+       CU = aU(1482),
+       rU = aU(6227),
+       TU = aU(6125),
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L35` → after: `L35-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L35-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L35-L72) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L35)

```diff
-     var QD = aD(1435);
+ 
+     function xU(UU, pU, aU) {
+       return null !== pU || UU.onlyWhereSold && !aU() ? void 0 !== UU.limitLine && pU !== UU.benefit ? {
+         kind: "line",
+         line: UU.limitLine
+       } : {
+         kind: "drop"
+       } : {
+         kind: "open"
+       }
+     }
+ 
+     function zU(UU) {
+       var pU;
+       IU.b.addMessage({
+         content: [UU]
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L48` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L89) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L48)

```diff
-       } = (0, SD.H)(), {
+       } = (0, nU.J)(), {
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L50-L54` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L91) · [Before (L50-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L50-L54)

```diff
-       } = (0, eD.d)(), KD = (0, wD.i)(), HD = tD.getPlayerRanks().includes(TD.f.rank), rD = (0, kD.useRef)(HD), [BD, JD] = (0, kD.useState)(uD.subscriptionsSold), RD = KD && (0, uD.subscriptionsSold)() && BD, XD = null !== (ED = cD.noteKey) && void 0 !== ED ? ED : KD ? function(D … [truncated]
-         return "homes" !== DD.benefit ? null : "rankBenefit:homeLockedTitle" === DD.titleKey ? "rankBenefit:homeLockedHint" : DD.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
-       }(cD) : null, oD = KD && (0, vD.d)(TD.f.id, Date.now()), LD = (0, WD.l)(oD && RD), xD = (0, WD.i)(KD), iD = function(DD, ED) {
-         return null === ED ? `rankBenefitPopup:${DD}` : `rankBenefitPopup:${DD}:${ED}`
-       }(cD.benefit, ID), zD = KD ? RD || !oD ? "cancel" : "content" : "confirm";
+       } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : n … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L61` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L98) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L61)

```diff
-             (0, AD.t)(cD.benefit, iD), (0, yD.h)(DD, ED)
+             (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L68` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L105) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L68)

```diff
-             ED === sD.h.rankTierNotSold && (0, PD.c)(DD)
+             pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L74` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L111) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L74)

```diff
-       }), [HD, CD]), (0, QD.jsxs)(FD.k, {
+       }), [ZU, MU]), (0, uU.jsxs)(KU.i, {
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L77` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L114) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L77)

```diff
-         subtitle: KD ? cD.textKey : null !== (aD = cD.textKeyNoPurchase) && void 0 !== aD ? aD : cD.textKey,
+         subtitle: IU ? EU.textKey : null !== (aU = EU.textKeyNoPurchase) && void 0 !== aU ? aU : EU.textKey,
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L95` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L132) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L95)

```diff
-             CD(), (0, AD.t)(cD.benefit, iD)
+             MU(), (0, qU.o)(EU.benefit, QU)
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L113` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L150) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L113)

```diff
-           children: [(0, QD.jsx)(bD.b, {
+           children: [(0, uU.jsx)(rU.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L122` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L159) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L122)

```diff
-             children: (0, QD.jsx)(WD.e, {
+             children: (0, uU.jsx)(TU.c, {
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L129` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L167) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L129)

```diff
-             children: (0, QD.jsxs)(VD.i, {
+             children: (0, uU.jsxs)(bU.e, {
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L147` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L185) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L147)

```diff
-                 children: ["\xb7", (0, QD.jsx)(jD.f, {
+                 children: ["\xb7", (0, uU.jsx)(VU.j, {
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L159-L189` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L197-L198) · [Before (L159-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L159-L189)

```diff
-       const aD = function(DD, ED, aD) {
-         return null !== ED || DD.onlyWhereSold && !aD() ? void 0 !== DD.limitLine && ED !== DD.benefit ? {
-           kind: "line",
-           line: DD.limitLine
-         } : {
-           kind: "drop"
-         } : {
-           kind: "open"
-         }
-       }(DD, rD, wD.e);
-       if ("open" !== aD.kind) return void("line" === aD.kind && function(DD) {
-         var ED;
-         KD.d.addMessage({
-           content: [DD]
-         });
-         const aD = null !== (ED = tD.e.get("middleTextLower")) && void 0 !== ED ? ED : "";
- ... (15 more removed lines; see GitHub link above)
+       const aU = xU(UU, YU, fU.e);
+       if ("open" !== aU.kind) return void("line" === aU.kind && zU(aU.line));
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L208` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L217) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L208)

```diff
-   14303: (DD, ED, aD) => {
+   14433: (UU, pU, aU) => {
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L212-L217` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L221-L226) · [Before (L212-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L212-L217)

```diff
-     var cD = aD(2040),
-       mD = aD(1645),
-       kD = aD(1870),
-       TD = aD(5435),
-       vD = aD(5518),
-       nD = aD(5748);
+     var EU = aU(2038),
+       cU = aU(1705),
+       XU = aU(1897),
+       dU = aU(5559),
+       HU = aU(5647),
+       sU = aU(5863);
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L221-L248` → after: `L258-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L258-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/269.js#L258-L314) · [Before (L221-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/269.js#L221-L248)

```diff
-       sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
-         let {
-           productId: ED,
-           logIn: aD,
-           source: ID,
-           doneValue: uD,
-           pointerKey: yD,
-           failedPointerKey: SD,
-           onRefused: CD
-         } = DD;
-         sD = !0;
-         try {
-           const DD = await (0, vD.g)(ED, null, aD, ID);
-           if (!DD) return;
-           const mD = await TD.premiumCurrencyWalletStore.purchase(ED, null, DD, ID);
-           if (null !== mD) return null === CD || void 0 === CD || CD(mD), void kD.NotificationProvider.showAlertPopup({
- ... (12 more removed lines; see GitHub link above)
+       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
+     }
+   },
+   14436: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => sU,
+       f: () => dU,
+       j: () => EU
+     });
+     const EU = "Plugin|RankBenefits|Popup",
+       cU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       XU = 32,
+       dU = 4e3,
+       HU = 200;
+ 
+     function sU(UU) {
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   67006: (DD, ED, aD) => {
+   14424: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L6-L7)

```diff
-       closeLobbyPromoPopup: () => ND,
-       openLobbyPromoPopup: () => PD
+       openRankBenefitPopup: () => SU
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L8) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L9)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L12-L27` → after: `L13-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L13-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L13-L33) · [Before (L12-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L12-L27)

```diff
-       TD = aD(4849),
-       vD = aD(4111),
-       nD = aD(2040),
-       sD = aD(5756),
-       ID = aD(1522),
-       uD = aD(1870),
-       yD = aD(1911),
-       SD = aD(4904),
-       CD = aD(2012),
-       FD = aD(1454),
-       jD = aD(5793),
-       VD = aD(4072),
-       eD = aD(14303),
-       bD = aD(4070),
-       WD = aD(5785),
-       wD = aD(1435);
+       sU = aU(4990),
+       hU = aU(5641),
+       DU = aU(2038),
+       vU = aU(2865),
+       AU = aU(5869),
+       nU = aU(1609),
+       MU = aU(1897),
+       KU = aU(1901),
+       VU = aU(5038),
+       bU = aU(2018),
+       CU = aU(1482),
+       rU = aU(6227),
+       TU = aU(6125),
+       fU = aU(2857),
+       WU = aU(2955),
+       qU = aU(4876),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L33-L34` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L83-L85) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L33-L34)

```diff
-         pack: cD,
-         close: uD
+         popup: EU,
+         placement: DU,
+         closePopup: MU
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L38` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L89) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L38)

```diff
-       } = (0, ID.H)(), {
+       } = (0, nU.J)(), {
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L40-L44` → after: `L91-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L91-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L91-L120) · [Before (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L40-L44)

```diff
-       } = (0, FD.d)(), PD = kD.b[cD], ND = null !== (ED = null === (aD = (0, TD.i)((0, TD.c)(cD))) || void 0 === aD ? void 0 : aD.price) && void 0 !== ED ? ED : null, GD = (0, vD.w)(cD, AD.getOwnedCosmeticPacks()), tD = (0, VD.k)(cD);
-       return (0, wD.jsxs)("div", {
-         className: mD()("LobbyPromo", `LobbyPromo-${PD.tier}`),
-         children: [(0, wD.jsx)(CD.l, {
-           className: "LobbyPromoExit",
+       } = (0, CU.d)(), IU = (0, fU.f)(), ZU = PU.getPlayerRanks().includes(dU.e.rank), xU = (0, XU.useRef)(ZU), [zU, YU] = (0, XU.useState)(vU.subscriptionsSold), GU = IU && (0, vU.subscriptionsSold)() && zU, SU = null !== (pU = EU.noteKey) && void 0 !== pU ? pU : IU ? LU(EU) : n … [truncated]
+ 
+       function JU() {
+         const UU = sU.k.id;
+         (0, RU.e)(MU, {
+           productId: UU,
+           logIn: (UU, pU) => {
+             (0, qU.o)(EU.benefit, QU), (0, AU.g)(UU, pU)
+           },
+           source: QU,
+           doneValue: "self:superRank",
+           pointerKey: "rankBenefitBuy",
+           failedPointerKey: "rankBenefitBuyFailed",
+           onRefused: pU => {
+             pU === hU.h.rankTierNotSold && (0, lU.b)(UU)
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L46-L57` → after: `L122-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L122-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L122-L149) · [Before (L46-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L46-L57)

```diff
-         }), (0, wD.jsxs)("div", {
-           className: "LobbyPromoArt",
-           children: [(0, wD.jsx)("div", {
-             className: "LobbyPromoGlow"
-           }), tD && (0, wD.jsx)("img", {
-             className: "LobbyPromoFigure",
-             src: tD,
-             alt: PD.displayName,
-             draggable: !1
-           })]
-         }), (0, wD.jsxs)("div", {
-           className: "LobbyPromoInfo",
+         },
+         padStartsOn: tU,
+         cancel: IU ? {
+           text: "rankBenefit:notNow",
+           onClick: MU
+         } : void 0,
+         footer: IU && (0, uU.jsx)("button", {
+           type: "button",
+           className: "RankBenefitPopupAllBenefits",
+           onClick: () => {
+             MU(), (0, qU.o)(EU.benefit, QU)
+           },
+           children: FU("rankBenefit:seeAllBenefits")
+         }),
+         children: [(0, uU.jsx)(WU.e, {
+           className: "RankBenefitPopupLogo"
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L59-L76` → after: `L151-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L151-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L151-L171) · [Before (L59-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L59-L76)

```diff
-             tier: PD.tier,
-             className: "LobbyPromoTier"
-           }), (0, wD.jsx)("h2", {
-             className: "LobbyPromoName",
-             children: PD.displayName
-           }), (0, wD.jsx)(jD.e, {
-             pack: cD,
-             className: "LobbyPromoPerks",
-             withAura: !0
-           }), GD ? (0, wD.jsxs)("div", {
-             className: "LobbyPromoOwned",
-             children: [(0, wD.jsx)(yD.e, {
-               name: "check"
-             }), " ", MD("general:owned")]
-           }) : null !== ND && (0, wD.jsx)("div", {
-             className: "LobbyPromoBuy",
- ... (2 more removed lines; see GitHub link above)
+             onOfferedChange: YU,
+             gold: !0,
+             source: QU,
+             inPopup: !0,
+             lapsed: EU.lapsed,
+             prefetch: !0
+           }), jU && (0, uU.jsx)("div", {
+             className: "RankBenefitPopupOneOff",
+             children: (0, uU.jsx)(TU.c, {
+               days: sU.k.product.days,
+               price: sU.k.price,
+               inPopup: !0,
+               onClick: JU
+             })
+           }), iU && !jU && (0, uU.jsx)("div", {
+             className: "StoreCta RankBenefitPopupBuy",
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L78-L95` → after: `L173-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L173-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L173-L181) · [Before (L78-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L78-L95)

```diff
-               onClick: function() {
-                 (0, nD.reportAnalyticsClick)({
-                   id: "lobby_promo.buy",
-                   value: cD
-                 }), (0, eD.e)(uD, {
-                   productId: (0, TD.c)(cD),
-                   logIn: (DD, ED) => {
-                     (0, bD.s)({
-                       mode: "self",
-                       source: "lobbyPromo",
-                       openItem: cD,
-                       highlight: cD
-                     }), (0, sD.h)(DD, ED)
-                   },
-                   source: "lobbyPromo",
-                   doneValue: `self:${cD}`,
- ... (2 more removed lines; see GitHub link above)
+               analyticsClick: {
+                 id: "store.buy",
+                 value: "superRank"
+               },
+               onClick: JU,
+               children: [(0, uU.jsx)("span", {
+                 className: "StoreCtaLabel",
+                 children: FU("store:buyDays", {
+                   days: sU.k.product.days
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L97-L102` → after: `L183-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L183-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L183-L187) · [Before (L97-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L97-L102)

```diff
-               },
-               children: [(0, wD.jsxs)("span", {
-                 className: "LobbyPromoBuyLabel",
-                 children: [MD("general:buy"), " \xb7"]
-               }), (0, wD.jsx)(SD.f, {
-                 amount: ND
+               }), (0, uU.jsxs)("span", {
+                 className: "StoreCtaPrice",
+                 children: ["\xb7", (0, uU.jsx)(VU.j, {
+                   amount: sU.k.price
+                 })]
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L111-L114` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L196-L201) · [Before (L111-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L111-L114)

```diff
-       if (null !== MD) return;
-       (0, nD.reportAnalyticsClick)({
-         id: "lobby_promo.shown",
-         value: DD
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const aU = xU(UU, YU, fU.e);
+       if ("open" !== aU.kind) return void("line" === aU.kind && zU(aU.line));
+       YU = UU.benefit, (0, DU.reportAnalyticsClick)({
+         id: "rank_benefit.shown",
+         value: UU.benefit
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L116` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L203) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L116)

```diff
-       const ED = uD.NotificationProvider.showCustomPopup({
+       MU.NotificationProvider.showCustomPopup({
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L118-L119` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L205-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L205-L207) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L118-L119)

```diff
-           pack: DD,
-           close: ED
+           popup: UU,
+           placement: pU,
+           closePopup: aU
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L121` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L209) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L121)

```diff
-         middleScreenPopupClassName: "LobbyPromoPanel",
+         middleScreenPopupClassName: "RankBenefitPopupPanel",
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L123-L126` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L211-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L211-L213) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L123-L126)

```diff
-         unlockPointerKey: "lobbyPromo"
-       });
-       MD = ED, ED.getResult().finally((() => {
-         MD === ED && (MD = null)
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         YU = null
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L135` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L217) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L135)

```diff
-   14303: (DD, ED, aD) => {
+   14433: (UU, pU, aU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L139-L144` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L221-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L221-L226) · [Before (L139-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L139-L144)

```diff
-     var cD = aD(2040),
-       mD = aD(1645),
-       kD = aD(1870),
-       TD = aD(5435),
-       vD = aD(5518),
-       nD = aD(5748);
+     var EU = aU(2038),
+       cU = aU(1705),
+       XU = aU(1897),
+       dU = aU(5559),
+       HU = aU(5647),
+       sU = aU(5863);
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L148-L175` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/270.js#L258) · [Before (L148-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/270.js#L148-L175)

```diff
-       sD ? DD() : ((0, mD.v)(ED.pointerKey), DD(), async function(DD) {
-         let {
-           productId: ED,
-           logIn: aD,
-           source: ID,
-           doneValue: uD,
-           pointerKey: yD,
-           failedPointerKey: SD,
-           onRefused: CD
-         } = DD;
-         sD = !0;
-         try {
-           const DD = await (0, vD.g)(ED, null, aD, ID);
-           if (!DD) return;
-           const mD = await TD.premiumCurrencyWalletStore.purchase(ED, null, DD, ID);
-           if (null !== mD) return null === CD || void 0 === CD || CD(mD), void kD.NotificationProvider.showAlertPopup({
- ... (12 more removed lines; see GitHub link above)
+       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/271.js#L4-L7) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/271.js#L4-L13)

```diff
-   43089: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => nD,
-       f: () => FD,
-       g: () => ID,
-       i: () => vD,
-       k: () => uD,
-       o: () => CD,
-       r: () => TD,
-       s: () => SD
+   67444: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       closeLobbyPromoPopup: () => RU,
+       openLobbyPromoPopup: () => lU
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L15-L17` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/271.js#L9-L28) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/271.js#L15-L17)

```diff
-     var cD = aD(1618);
-     let mD = !1;
-     const kD = new Set;
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(2116),
+       dU = aU(4990),
+       HU = aU(4186),
+       sU = aU(2038),
+       hU = aU(5869),
+       DU = aU(1609),
+       vU = aU(1897),
+       AU = aU(1932),
+       nU = aU(5038),
+       MU = aU(2018),
+       KU = aU(1482),
+       VU = aU(5908),
+       bU = aU(4129),
+       CU = aU(14433),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L20-L22` → after: `L31-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L31-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/271.js#L31-L171) · [Before (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/271.js#L20-L22)

```diff
-       if (DD !== mD) {
-         mD = DD;
-         for (const DD of kD) DD()
+       var pU, aU;
+       let {
+         pack: EU,
+         close: vU
+       } = UU;
+       const {
+         t: WU
+       } = (0, DU.J)(), {
+         userContext: qU
+       } = (0, KU.d)(), lU = XU.b[EU], RU = null !== (pU = null === (aU = (0, dU.g)((0, dU.b)(EU))) || void 0 === aU ? void 0 : aU.price) && void 0 !== pU ? pU : null, FU = (0, HU.x)(EU, qU.getOwnedCosmeticPacks()), PU = (0, bU.j)(EU);
+       return (0, fU.jsxs)("div", {
+         className: cU()("LobbyPromo", `LobbyPromo-${lU.tier}`),
+         children: [(0, fU.jsx)(MU.f, {
+           className: "LobbyPromoExit",
+           onClick: vU
+         }), (0, fU.jsxs)("div", {
+ ... (125 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L26-L29` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L175-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/271.js#L175-L176) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/271.js#L26-L29)

```diff
-     function vD(DD) {
-       return kD.add(DD), () => {
-         kD.delete(DD)
-       }
+     function vU(UU, pU) {
+       hU ? UU() : ((0, cU.A)(pU.pointerKey), UU(), DU(pU))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   43059: (DD, ED, aD) => {
+   43280: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L6737` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L6-L7) · [Before (L6-L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6-L6737)

```diff
-       d: () => KD
-     });
-     var cD = aD(70),
-       mD = aD(1399),
-       kD = aD.n(mD),
-       TD = aD(3972),
-       vD = aD(28),
-       nD = aD(3320),
-       sD = aD(3386),
-       ID = aD(2816),
-       uD = aD(25),
-       yD = aD(2729),
-       SD = aD(43068),
-       CD = aD(3407),
-       FD = aD(3979),
-       jD = aD(3861),
- ... (6716 more removed lines; see GitHub link above)
+       e: () => cU,
+       g: () => XU
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6739-L6741` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L9) · [Before (L6739-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6739-L6741)

```diff
-     var cD = aD(70),
-       mD = aD(4967),
-       kD = aD(43079);
+     let EU = [];
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6743-L6767` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L11-L12) · [Before (L6743-L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6743-L6767)

```diff
-     function TD() {
-       const DD = (0, mD.l)("lobbyManage"),
-         [ED, aD] = (0, cD.useReducer)((DD => DD + 1), 0),
-         [TD] = (0, cD.useState)((() => new kD.d(aD)));
-       return (0, cD.useEffect)((() => {
-         const DD = TD.nextDeadline();
-         if (null === DD) return;
-         const ED = setTimeout((() => {
-           TD.expire(Date.now()), aD()
-         }), Math.max(0, DD - Date.now()));
-         return () => {
-           clearTimeout(ED)
-         }
-       })), (0, cD.useMemo)((() => null === DD ? null : {
-         state: DD,
-         send: (DD, ED, cD) => {
- ... (9 more removed lines; see GitHub link above)
+     function cU(UU) {
+       EU.push(UU)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6771-L6781` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L16-L19) · [Before (L6771-L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6771-L6781)

```diff
-       const [DD, ED] = (0, cD.useState)(new Map);
-       return {
-         get: ED => DD.get(ED),
-         hold: (0, cD.useCallback)(((DD, aD, cD) => {
-           ED((ED => new Map(ED).set(DD, aD))), cD.then((() => {
-             ED((ED => {
-               const aD = new Map(ED);
-               return aD.delete(DD), aD
-             }))
-           }))
-         }), [])
+       for (let pU = 0; pU < EU.length; pU++) try {
+         EU[pU]()
+       } catch (UU) {
+         console.error("Error in a game reset callback:", UU)
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6785` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L24) · [Before (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6785)

```diff
-   39696: (DD, ED, aD) => {
+   43503: (UU, pU, aU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6788` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L27-L29) · [Before (L6788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6788)

```diff
-       g: () => CD
+       d: () => rU,
+       e: () => bU,
+       i: () => CU
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6790-L6798` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L31-L34) · [Before (L6790-L6798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6790-L6798)

```diff
-     var cD = aD(70),
-       mD = aD(1870),
-       kD = aD(1522),
-       TD = aD(2025),
-       vD = aD(7207),
-       nD = aD(8705),
-       sD = aD(1583),
-       ID = aD(1642),
-       uD = aD(1435);
+     var EU = aU(43507),
+       cU = aU(43509);
+     const XU = "Plugin|SeasonPass|RewardsCredited",
+       dU = 40;
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6801-L6835` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L37-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L37-L58) · [Before (L6801-L6835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6801-L6835)

```diff
-       let {
-         loading: ED,
-         schematics: aD,
-         onSchematicPicked: cD,
-         selectedSchematicIdList: mD = [],
-         disableAutoExport: nD
-       } = DD;
-       const {
-         t: sD
-       } = (0, kD.H)();
-       return (0, uD.jsxs)("div", {
-         className: "SchematicList",
-         children: [ED && (0, uD.jsx)(TD.c, {}), !ED && 0 === aD.length && (0, uD.jsx)("div", {
-           className: "NoSchematicsText",
-           children: sD("worldBuilder:noSavedSchematic")
-         }), !ED && aD.map((DD => (0, uD.jsx)(vD.e, {
- ... (19 more removed lines; see GitHub link above)
+       if (!Array.isArray(UU)) return null;
+       const pU = UU.filter((UU => "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.name) && "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.amount))).slice(0, dU).map((UU => {
+         let {
+           name: pU,
+           amount: aU
+         } = UU;
+         return {
+           name: pU,
+           amount: aU
+         }
+       }));
+       return pU.length > 0 ? pU : null
+     }
+     const sU = "Plugin|CreatorPurchases";
+     var hU = aU(14436),
+       DU = aU(43518),
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6838-L6881` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L61) · [Before (L6838-L6881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6838-L6881)

```diff
-       let {
-         ownedSchematics: ED,
-         currentWorldSchematicId: aD,
-         onClose: mD
-       } = DD;
-       const {
-         t: TD
-       } = (0, kD.H)(), [vD, SD] = (0, cD.useState)(null);
-       return (0, uD.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === vD && (0, uD.jsxs)(uD.Fragment, {
-           children: [(0, uD.jsx)(ID.e, {
-             role: "heading",
-             "aria-level": 1,
-             children: TD("worldBuilder:schematicList")
-           }), (0, uD.jsxs)("div", {
- ... (28 more removed lines; see GitHub link above)
+       VU = UU
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6884-L6899` → after: `L64-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L64-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L64-L154) · [Before (L6884-L6899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6884-L6899)

```diff
-     function CD(DD) {
-       let {
-         ownedSchematics: ED,
-         currentWorldSchematicId: aD,
-         onClose: cD
-       } = DD;
-       mD.NotificationProvider.showCustomPopup({
-         body: DD => (0, uD.jsx)(SD, {
-           ownedSchematics: ED,
-           currentWorldSchematicId: aD,
-           onClose: DD
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: cD,
-         unlockPointerKey: "schematicListPopup"
-       })
+     function CU() {
+       const UU = VU;
+       return VU = null, UU
+     }
+ 
+     function rU(UU) {
+       return "refetchCode" === UU || UU === EU.g || UU === EU.e || "devDownloadJson" === UU || UU.startsWith("Plugin")
+     }
+ 
+     function TU(UU, pU) {
+       if ("refetchCode" !== UU)
+         if (UU !== EU.g)
+           if (UU !== EU.e)
+             if ("Plugin|WorldBuilder|WorldLinked" !== UU)
+               if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
+                 if (UU !== cU.g && UU !== cU.h && UU !== cU.d)
+ ... (75 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6902` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L157) · [Before (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6902)

```diff
-   39822: (DD, ED, aD) => {
+   43509: (UU, pU, aU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6906` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L162) · [Before (L6906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6906)

```diff
-       k: () => AD,
+       i: () => HU,
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6909-L7157` → after: `L165-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L165-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L165-L169) · [Before (L6909-L7157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L6909-L7157)

```diff
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(70),
-       TD = aD(85),
-       vD = aD(1885),
-       nD = aD(2012),
-       sD = aD(1883),
-       ID = aD(1606),
-       uD = aD(1522),
-       yD = aD(39829),
-       SD = aD(1435);
- 
-     function CD(DD) {
-       const [ED, aD] = (0, kD.useState)((() => (0, yD.o)(DD)));
-       return (0, kD.useEffect)((() => (aD((0, yD.o)(DD)), (0, yD.N)((() => {
-         aD((0, yD.o)(DD))
- ... (233 more removed lines; see GitHub link above)
+     var EU = aU(789);
+     const cU = "Plugin|LobbyPromo|Offer",
+       XU = "Plugin|LobbyPromo|Open",
+       dU = "Plugin|LobbyPromo|Close",
+       HU = "lobbyPromoShown";
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7160-L7192` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L172-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L172-L176) · [Before (L7160-L7192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7160-L7192)

```diff
-       const ED = jD(DD),
-         aD = (0, kD.useRef)(null);
-       return eD(DD, ED, aD, null), ED ? (0, TD.createPortal)((0, SD.jsx)("div", {
-         className: "TutorialCentreBackdrop",
-         children: (0, SD.jsx)("div", {
-           ref: aD,
-           className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
-           children: (0, SD.jsx)(bD, {
-             ...DD
-           })
-         })
-       }), (0, sD.k)()) : null
-     }
-   },
-   43269: (DD, ED, aD) => {
-     aD.d(ED, {
- ... (17 more removed lines; see GitHub link above)
+       if (null === UU || "object" !== typeof UU) return null;
+       const pU = UU.pack;
+       return (0, EU.w)(pU) ? {
+         pack: pU
+       } : null
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7195` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L179) · [Before (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7195)

```diff
-   39829: (DD, ED, aD) => {
+   43518: (UU, pU, aU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7203-L7210` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L182-L183) · [Before (L7203-L7210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7203-L7210)

```diff
-       f: () => KD,
-       i: () => vD,
-       k: () => qD,
-       o: () => GD,
-       r: () => MD,
-       s: () => rD,
-       t: () => QD,
-       x: () => ND
+       e: () => EU,
+       g: () => HU
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7212-L7330` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L185-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L185-L187) · [Before (L7212-L7330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7212-L7330)

```diff
-     var cD = aD(44);
-     const mD = {
-         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
-         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
-       },
-       kD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
-       TD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
-       vD = kD.filter((DD => "docsButton" !== DD)),
-       nD = TD.filter((DD => "aiHelperButton" !== DD)),
-       sD = "codeEditorTutorials",
-       ID = {
-         codeBlockIntro: "codeBlockIntroShown",
-         worldCodeIntro: "worldCodeIntroShown"
-       },
-       uD = {
-         welcome: "welcomeComplete",
- ... (103 more removed lines; see GitHub link above)
+     const EU = "Plugin|Achievements",
+       cU = 8,
+       XU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7333-L7349` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L190) · [Before (L7333-L7349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7333-L7349)

```diff
-       jD = {
-         name: DD,
-         stepsDone: new Set
-       }, bD()
-     }
- 
-     function JD() {
-       (jD || 0 !== CD.size || 0 !== FD.size) && (jD = null, CD.clear(), FD.clear(), bD())
-     }
- 
-     function RD(DD, ED) {
-       const aD = ED ? DD : SD === DD ? null : SD;
-       aD !== SD && (SD = aD, bD())
-     }
- 
-     function XD(DD, ED) {
- ... (1 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7353-L7355` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L194) · [Before (L7353-L7355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7353-L7355)

```diff
-       return eD.add(DD), () => {
-         eD.delete(DD)
-       }
+       return dU(UU) && XU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
```

#### 21. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7358` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L197) · [Before (L7358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7358)

```diff
-   42448: (DD, ED, aD) => {
+   14436: (UU, pU, aU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7360-L7366` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L199) · [Before (L7360-L7366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7360-L7366)

```diff
-       A: () => ID,
-       E: () => uD,
-       H: () => bD,
-       I: () => VD,
-       M: () => eD,
-       N: () => wD,
-       e: () => mD,
+       b: () => sU,
```

#### 23. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7368-L7373` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L201) · [Before (L7368-L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7368-L7373)

```diff
-       j: () => TD,
-       l: () => FD,
-       n: () => WD,
-       r: () => yD,
-       u: () => MD,
-       x: () => kD
+       j: () => EU
```

#### 24. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7375-L7391` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L203-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L203-L207) · [Before (L7375-L7391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7375-L7391)

```diff
-     var cD = aD(2722);
-     const mD = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     const EU = "Plugin|RankBenefits|Popup",
+       cU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       XU = 32,
+       dU = 4e3,
+       HU = 200;
```

#### 25. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7394-L7397` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L210) · [Before (L7394-L7397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7394-L7397)

```diff
-       return (0, cD.o)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
-     }
- 
-     function TD(DD, ED) {
+       if ("object" !== typeof UU || null === UU) return null;
```

#### 26. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7399-L7420` → after: `L212-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L212-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L212-L228) · [Before (L7399-L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7399-L7420)

```diff
-         numLines: aD,
-         charsPerLine: cD
-       } = mD[ED];
-       return PD(DD, aD, cD, !1)
-     }
-     const vD = 7 / 8,
-       nD = .25,
-       sD = 8;
- 
-     function ID(DD, ED) {
-       return {
-         width: Math.min(DD, sD) - 2 * nD,
-         height: Math.min(ED, sD) - 2 * nD
-       }
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+         benefit: pU,
+         titleKey: aU,
+         textKey: EU,
+         params: dU,
+         lapsed: sU,
+         textKeyNoPurchase: hU,
+         details: DU,
+         noteKey: vU,
+         onlyWhereSold: AU,
+         limitLine: nU
+       } = UU;
+       if (MU = pU, !cU.includes(MU) || "string" !== typeof aU || "string" !== typeof EU || "boolean" !== typeof sU) return null;
+       var MU;
+       const KU = {};
+       if ("object" === typeof dU && null !== dU)
+         for (const [cU, XU] of Object.entries(dU)) "string" !== typeof XU && "number" !== typeof XU || (KU[cU] = XU);
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7422-L7472` → after: `L230-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L230-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L230-L249) · [Before (L7422-L7472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7422-L7472)

```diff
-         numLines: Math.max(1, Math.floor(kD / vD * cD.height)),
-         charsPerLine: Math.max(1, Math.floor(TD * cD.width))
-       }
-     }
- 
-     function yD(DD, ED, aD, cD) {
-       const {
-         numLines: mD,
-         charsPerLine: kD
-       } = uD(aD, cD, ED);
-       return PD(DD, mD, kD, !1)
-     }
-     const SD = Math.max(...mD.map(((DD, ED) => {
-         const {
-           numLines: aD,
-           charsPerLine: cD
- ... (35 more removed lines; see GitHub link above)
+         benefit: pU,
+         titleKey: aU,
+         textKey: EU,
+         params: KU,
+         lapsed: sU,
+         ..."string" === typeof hU ? {
+           textKeyNoPurchase: hU
+         } : {},
+         ...VU.length > 0 ? {
+           details: VU
+         } : {},
+         ..."string" === typeof vU ? {
+           noteKey: vU
+         } : {},
+         ...!0 === AU ? {
+           onlyWhereSold: AU
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7516-L7604` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L253) · [Before (L7516-L7604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7516-L7604)

```diff
-   43275: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => nD,
-       e: () => vD
-     });
-     const cD = {
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
-       },
-       mD = {
-         files: {
- ... (73 more removed lines; see GitHub link above)
+   43507: (UU, pU, aU) => {
```

#### 29. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7606-L7618` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L255) · [Before (L7606-L7618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7606-L7618)

```diff
-       const ED = [],
-         aD = new Set,
-         cD = DD => {
-           if (aD.has(DD)) return;
-           const mD = vD[DD];
-           if (mD) {
-             aD.add(DD);
-             for (const DD of mD.dependencies) cD(DD);
-             ED.push(DD)
-           }
-         };
-       for (const mD of DD) cD(mD);
-       return ED
+       return "error" === UU || "notStarted" === UU
```

#### 30. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7623-L7624` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L258) · [Before (L7623-L7624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7623-L7624)

```diff
-       c: () => nD,
-       d: () => vD,
+       e: () => sU,
```

#### 31. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7627-L7628` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L261) · [Before (L7627-L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7627-L7628)

```diff
-       l: () => sD,
-       m: () => ID,
+       n: () => dU,
```

#### 32. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7630-L7688` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L263) · [Before (L7630-L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7630-L7688)

```diff
-       t: () => SD,
-       x: () => yD
-     });
-     var cD = aD(727);
-     const mD = ["quickjs", "ses"];
- 
-     function kD(DD) {
-       return mD.includes(DD)
-     }
- 
-     function TD(DD) {
-       return DD === cD.g || DD === cD.j
-     }
- 
-     function vD(DD, ED) {
-       return DD === cD.g && ED === cD.j || DD === cD.j && ED === cD.g
- ... (43 more removed lines; see GitHub link above)
+       u: () => cU
```

#### 33. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L7690-L7703` → after: `L265-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L265-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/272.js#L265-L273) · [Before (L7690-L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/272.js#L7690-L7703)

```diff
-     var cD = aD(4958);
-     const mD = 5,
-       kD = "[SCHEMATIC]",
-       TD = 1024e4;
- 
-     function vD(DD) {
-       return DD.endsWith(".bloxdschem") && (0, cD.q)(DD.slice(0, -11) + ".ts") && DD.length <= 64
-     }
- 
-     function nD(DD) {
-       return Object.fromEntries(Object.keys(DD).map((DD => [DD, kD])))
-     }
-   },
-   43092: () => {}
+     const cU = {
+         logs: "worldCodeLogsInChat",
+         errors: "worldCodeErrorsInChat"
+       },
+       XU = "init";
+     const dU = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
+       HU = "worldCodeCallbackActivity",
+       sU = "codeBlockRun"
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273, 274];
+ export const ids = [273];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L4-L6)

```diff
-   39709: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       logProfilePictureLayerFailure: () => kD
+   43313: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => FU
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L9` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L8-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L8-L29) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L8-L9)

```diff
-     var cD = aD(1665),
-       mD = aD(39712);
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(3977),
+       HU = aU(31),
+       sU = aU(3370),
+       hU = aU(3434),
+       DU = aU(2815),
+       vU = aU(28),
+       AU = aU(2716),
+       nU = aU(43316),
+       MU = aU(3455),
+       KU = aU(3986),
+       VU = aU(3864),
+       bU = aU(3809),
+       CU = aU(3802),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L11-L18` → after: `L31-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L31-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L31-L52) · [Before (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L11-L18)

```diff
-     function kD(DD, ED, aD, kD) {
-       (0, cD.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: DD,
-         src: ED,
-         outcome: aD,
-         failures: String(kD),
-         ...(0, mD.deviceLogFields)()
+     function RU(UU) {
+       for (let aU = UU.length - 1; aU >= 0; aU--) {
+         const EU = "string" === typeof(pU = UU[aU]) ? pU : "str" in pU && "string" === typeof pU.str ? pU.str : "";
+         if ("" !== EU.trim()) return EU
+       }
+       var pU;
+       return ""
+     }
+ 
+     function FU(UU) {
+       let {
+         messages: pU,
+         reportedPlayers: aU,
+         linesLimited: EU = !1
+       } = UU;
+       const cU = (0, qU.h)(pU, EU);
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L22` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L167) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L22)

```diff
-   39712: (DD, ED, aD) => {
+   43497: (UU, pU, aU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L24` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L169) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L24)

```diff
-       deviceLogFields: () => TD
+       CodeEditor: () => Zc
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L26-L27` → after: `L171-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L171-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L171-L555) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L26-L27)

```diff
-     var cD = aD(3295),
-       mD = aD(925);
+     var EU = aU(76),
+       cU = aU(5157),
+       XU = aU(31),
+       dU = aU(2010),
+       HU = aU(2760),
+       sU = aU(43503),
+       hU = aU(43521),
+       DU = aU(2820),
+       vU = aU(4291),
+       AU = aU(1484),
+       nU = aU(1651),
+       MU = aU(7812),
+       KU = aU(5093),
+       VU = aU(2018),
+       bU = aU(106),
+       CU = aU(2728),
+ ... (369 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L30` → after: `L558-L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L558-L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L558-L1179) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L30)

```diff
-       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
+       let {
+         path: pU,
+         name: aU,
+         depth: EU,
+         collapsed: cU,
+         onToggle: XU,
+         canCreate: dU,
+         canRename: HU,
+         onCreate: sU,
+         onRename: hU
+       } = UU;
+       const DU = [];
+       dU && DU.push({
+         icon: "plus",
+         text: "codeEditor:newFile",
+         onPointerDown: () => {
+ ... (606 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L36-L38` → after: `L2338-L2341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2338-L2341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L2338-L2341) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L36-L38)

```diff
-         gpu: null !== (DD = (0, mD.w)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: kD((0, cD.w)()),
-         cores: kD(navigator.hardwareConcurrency)
+         narrow: UU,
+         layout: EU,
+         setLayout: aU,
+         reset: cU
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L41` → after: `L2344-L7794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2344-L7794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/273.js#L2344-L7794) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/273.js#L41)

```diff
-   }
+ 
+     function Ya(UU) {
+       const {
+         layout: pU
+       } = ua();
+       return Ua(pU, UU)
+     }
+ 
+     function Na(UU) {
+       let {
+         panels: pU,
+         worldExpanded: aU,
+         children: cU
+       } = UU;
+       const {
+         t: XU
+ ... (5435 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [274, 275];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/274.js#L4-L22) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   39712: (DD, ED, aD) => {
+   39968: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       logProfilePictureLayerFailure: () => XU
+     });
+     var EU = aU(1718),
+       cU = aU(39972);
+ 
+     function XU(UU, pU, aU, XU) {
+       (0, EU.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: UU,
+         src: pU,
+         outcome: aU,
+         failures: String(XU),
+         ...(0, cU.deviceLogFields)()
+       })
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L9` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/274.js#L26-L27) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/274.js#L8-L9)

```diff
-     var cD = aD(3295),
-       mD = aD(925);
+     var EU = aU(3344),
+       cU = aU(996);
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L18` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/274.js#L36) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/274.js#L18)

```diff
-         gpu: null !== (DD = (0, mD.w)()) && void 0 !== DD ? DD : "unknown",
+         gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [274, 275];
+ export const ids = [275];
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L313` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L4-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/275.js#L4-L313)

```diff
-   55444: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       CharacterPreview: () => MD
-     });
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(70),
-       TD = aD(6387),
-       vD = aD(727),
-       nD = aD(5382),
-       sD = aD(3814),
-       ID = aD(40156),
-       uD = aD(6348),
-       yD = aD(104),
-       SD = aD(42346),
-       CD = aD(3836),
- ... (294 more removed lines; see GitHub link above)
+   39972: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L317-L318` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/275.js#L8-L9) · [Before (L317-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/275.js#L317-L318)

```diff
-     var cD = aD(3295),
-       mD = aD(925);
+     var EU = aU(3344),
+       cU = aU(996);
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L327` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/275.js#L18) · [Before (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/275.js#L327)

```diff
-         gpu: null !== (DD = (0, mD.w)()) && void 0 !== DD ? DD : "unknown",
+         gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [275, 276];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   39723: (DD, ED, aD) => {
+   55623: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/276.js#L6-L7)

```diff
-       getLatestPublishedUpdateLog: () => nD,
-       updateLogsData: () => vD
+       CharacterPreview: () => lU
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L2960` → after: `L8-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/276.js#L8-L328) · [Before (L9-L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/276.js#L9-L2960)

```diff
-     var cD = aD(2145),
-       mD = aD(505),
-       kD = aD(442);
-     const TD = "\xa0\xa0\xa0\xa0",
-       vD = [{
-         date: new Date("2026-12-24T17:00:00Z"),
-         title: "New melee crits \u2694\ufe0f",
-         description: "Hit a player who has jumped, while you haven't, and every hit crits until they land!\n\n\ud83c\udfaf Melee head hits no longer crit\n\ud83e\udddf Melee hits on mobs don't crit, unless the game turns it on\n\ud83d\ude48 No jump crits in Hide and Seek",
-         showPopupOnLoad: !1
-       }, {
-         date: new Date("2026-12-23T14:00:00Z"),
-         title: "Featured Game: Killer Mystery \ud83d\udd0d",
-         description: "One of you is the killer. Can you work out who before it's too late?\n\n\ud83d\udd75\ufe0f Find the clues and catch the killer\n\ud83d\udd2a Or be the killer and don't get caught\n\u2b50 Now in Top Games on the home page",
-         image: "killer_mystery.jpg",
-         showIf: "customGamesAllowed",
-         onClickImage: {
- ... (2936 more removed lines; see GitHub link above)
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(76),
+       dU = aU(6508),
+       HU = aU(789),
+       sU = aU(5509),
+       hU = aU(3828),
+       DU = aU(40427),
+       vU = aU(6456),
+       AU = aU(106),
+       nU = aU(42557),
+       MU = aU(3847),
+       KU = aU(1718),
+       VU = aU(3820),
+       bU = aU(3834),
+       CU = aU(39972),
+ ... (305 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2963-L2966` → after: `L331-L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L331-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/276.js#L331-L566) · [Before (L2963-L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/276.js#L2963-L2966)

```diff
-       const ED = Date.now();
-       let aD = null;
-       for (const cD of vD) cD.date.getTime() > ED || void 0 !== cD.showIf || DD && !DD(cD) || (!aD || cD.date.getTime() > aD.date.getTime()) && (aD = cD);
-       return aD
+       return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? String(UU) : "unknown"
+     }
+ 
+     function dU() {
+       var UU;
+       return {
+         gpu: null !== (UU = (0, cU.A)()) && void 0 !== UU ? UU : "unknown",
+         deviceMemory: XU((0, EU.w)()),
+         cores: XU(navigator.hardwareConcurrency)
+       }
+     }
+   },
+   40435: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => XU,
+       h: () => hU
+ ... (220 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/277.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/277.js#L4-L6)

```diff
-   39729: (DD, ED, aD) => {
-     aD.d(ED, {
-       encode: () => JD
+   39987: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       getLatestPublishedUpdateLog: () => sU,
+       updateLogsData: () => HU
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L8-L319` → after: `L9-L2960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L9-L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/277.js#L9-L2960) · [Before (L8-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/277.js#L8-L319)

```diff
-     var cD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(cD || {});
-     const mD = [1, 0],
-       kD = [2, 3],
-       TD = [3, 2],
-       vD = {
-         L: [0, 1],
-         M: mD,
-         Q: kD,
-         H: TD
-       },
-       nD = /^\d*$/,
-       sD = /^[A-Z0-9 $%*+./:-]*$/,
-       ID = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       uD = 1,
-       yD = 40,
-       SD = [
- ... (296 more removed lines; see GitHub link above)
+     var EU = aU(2141),
+       cU = aU(525),
+       XU = aU(467);
+     const dU = "\xa0\xa0\xa0\xa0",
+       HU = [{
+         date: new Date("2026-12-24T17:00:00Z"),
+         title: "New melee crits \u2694\ufe0f",
+         description: "Hit a player who has jumped, while you haven't, and every hit crits until they land!\n\n\ud83c\udfaf Melee head hits no longer crit\n\ud83e\udddf Melee hits on mobs don't crit, unless the game turns it on\n\ud83d\ude48 No jump crits in Hide and Seek",
+         showPopupOnLoad: !1
+       }, {
+         date: new Date("2026-12-23T14:00:00Z"),
+         title: "Featured Game: Killer Mystery \ud83d\udd0d",
+         description: "One of you is the killer. Can you work out who before it's too late?\n\n\ud83d\udd75\ufe0f Find the clues and catch the killer\n\ud83d\udd2a Or be the killer and don't get caught\n\u2b50 Now in Top Games on the home page",
+         image: "killer_mystery.jpg",
+         showIf: "customGamesAllowed",
+         onClickImage: {
+ ... (2936 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L322-L340` → after: `L2963-L2965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2963-L2965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/277.js#L2963-L2965) · [Before (L322-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/277.js#L322-L340)

```diff
-       if (DD < uD || DD > yD) throw new RangeError("Version number out of range");
-       let ED = (16 * DD + 128) * DD + 64;
-       if (DD >= 2) {
-         const aD = Math.floor(DD / 7) + 2;
-         ED -= (25 * aD - 10) * aD - 55, DD >= 7 && (ED -= 36)
-       }
-       return ED
-     }
- 
-     function rD(DD, ED) {
-       return Math.floor(QD(DD) / 8) - SD[ED[0]][DD] * CD[ED[0]][DD]
-     }
- 
-     function qD(DD, ED) {
-       const aD = ED.map((DD => 0));
-       for (const cD of DD) {
- ... (3 more removed lines; see GitHub link above)
+       const pU = Date.now();
+       let aU = null;
+       for (const EU of HU) EU.date.getTime() > pU || void 0 !== EU.showIf || UU && !UU(EU) || (!aU || EU.date.getTime() > aU.date.getTime()) && (aU = EU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [278];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L165` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/278.js#L4-L165)

```diff
-   40310: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => nD
-     });
-     var cD = aD(5024),
-       mD = aD(1522),
-       kD = aD(5020),
-       TD = aD(2012),
-       vD = aD(1435);
- 
-     function nD(DD) {
-       let {
-         text: ED,
-         shareLabel: aD
-       } = DD;
-       const {
- ... (146 more removed lines; see GitHub link above)
+   39996: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L284-L295` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/278.js#L123) · [Before (L284-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/278.js#L284-L295)

```diff
-           sD = function(DD) {
-             if (DD < 1 || DD > 255) throw new RangeError("Degree out of range");
-             const ED = [];
-             for (let cD = 0; cD < DD - 1; cD++) ED.push(0);
-             ED.push(1);
-             let aD = 1;
-             for (let cD = 0; cD < DD; cD++) {
-               for (let DD = 0; DD < ED.length; DD++) ED[DD] = BD(ED[DD], aD), DD + 1 < ED.length && (ED[DD] ^= ED[DD + 1]);
-               aD = BD(aD, 2)
-             }
-             return ED
-           }(mD);
+           hU = BU(cU);
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L316` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/278.js#L144) · [Before (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/278.js#L316)

```diff
-                 TD = 0 === (aD + 1 & 2) ? this.size - 1 - cD : cD;
+                 dU = 0 === (aU + 1 & 2) ? this.size - 1 - EU : EU;
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L523-L576` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/278.js#L394-L395) · [Before (L523-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/278.js#L523-L576)

```diff
-       const bD = function(DD, ED) {
-           let aD, cD, vD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             nD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             ID = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(uD <= vD && vD <= nD && nD <= yD) || sD < -1 || sD > 7) throw new RangeError("Invalid value");
-           for (aD = vD;; aD++) {
-             const mD = 8 * rD(aD, ED),
-               kD = KD(DD, aD);
-             if (kD <= mD) {
-               cD = kD;
-               break
-             }
-             if (aD >= nD) throw new RangeError("Data too long")
-           }
-           for (const uD of [mD, kD, TD]) ID && cD <= 8 * rD(aD, uD) && (ED = uD);
- ... (38 more removed lines; see GitHub link above)
+       const vU = NU(hU, HU[aU], cU, XU, dU, EU),
+         AU = GU({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279];
+ export const ids = [278, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L11461` → after: `L4-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/279.js#L4-L213) · [Before (L4-L11461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/279.js#L4-L11461)

```diff
-   39732: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(DD, ED, aD) {
-               DD.exports = aD(7588)
-             },
-             5036: function(DD, ED, aD) {
-               aD(1719), aD(5677), aD(6394), aD(5334), aD(6969), aD(2021), aD(8328), aD(2129);
-               var cD = aD(1287);
-               DD.exports = cD.Promise
-             },
-             2582: function(DD, ED, aD) {
-               aD(1646), aD(6394), aD(2004), aD(462), aD(8407), aD(2429), aD(1172), aD(8288), aD(1274), aD(8201), aD(6626), aD(3211), aD(9952), aD(15), aD(9831), aD(7521), aD(2972), aD(6956), aD(5222), aD(2257);
-               var cD = aD(1287);
- ... (11442 more removed lines; see GitHub link above)
+   40578: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => sU
+     });
+     var EU = aU(5157),
+       cU = aU(1609),
+       XU = aU(5155),
+       dU = aU(2018),
+       HU = aU(1455);
+ 
+     function sU(UU) {
+       let {
+         text: pU,
+         shareLabel: aU
+       } = UU;
+       const {
+ ... (194 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L11463-L11508` → after: `L215-L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L215-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/279.js#L215-L307) · [Before (L11463-L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/279.js#L11463-L11508)

```diff
- 
-           function Lk(DD) {
-             for (var ED, aD, cD, mD, kD = DD[0], vD = [], nD = 0; nD < kD.length; nD += 1) vD[nD] = Xk(Qk(DD, kD, nD));
-             var sD = function(DD) {
-                 return (0, TD.etI)(vD[DD], 1, 1, (function() {
-                   vD[DD] = null
-                 }))
-               },
-               ID = null;
-             return kD.length || (ID = rk()), {
-               c: function() {
-                 ED = (0, TD.bGB)("div"), (aD = (0, TD.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', cD = (0, TD.DhX)();
-                 for (var DD = 0; DD < vD.length; DD += 1) vD[DD].c();
-                 ID && ID.c(), (0, TD.Ljt)(aD, "class", "vc-table-row"), (0, TD.Ljt)(ED, "class", "vc-table")
-               },
-               m: function(DD, kD) {
- ... (30 more removed lines; see GitHub link above)
+         }
+         this.mask = EU, this.applyMask(EU), this.drawFormatBits(EU)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(UU, pU) {
+         return UU >= 0 && UU < this.size && pU >= 0 && pU < this.size && this.modules[pU][UU]
+       }
+       drawFunctionPatterns() {
+         for (let aU = 0; aU < this.size; aU++) this.setFunctionModule(6, aU, aU % 2 === 0, EU.Timing), this.setFunctionModule(aU, 6, aU % 2 === 0, EU.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const UU = this.getAlignmentPatternPositions(),
+           pU = UU.length;
+         for (let aU = 0; aU < pU; aU++)
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L11510-L11892` → after: `L309-L591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L309-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/279.js#L309-L591) · [Before (L11510-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/279.js#L11510-L11892)

```diff
-           }
- 
-           function xk(DD, aD, cD) {
-             var mD, kD = this && this.__awaiter || function(DD, ED, aD, cD) {
-                 return new(aD || (aD = Promise))((function(mD, kD) {
-                   function TD(DD) {
-                     try {
-                       nD(cD.next(DD))
-                     } catch (DD) {
-                       kD(DD)
-                     }
-                   }
- 
-                   function vD(DD) {
-                     try {
-                       nD(cD.throw(DD))
- ... (367 more removed lines; see GitHub link above)
+         }
+       }
+       applyMask(UU) {
+         if (UU < 0 || UU > 7) throw new RangeError("Mask value out of range");
+         for (let pU = 0; pU < this.size; pU++)
+           for (let aU = 0; aU < this.size; aU++) {
+             let EU;
+             switch (UU) {
+               case 0:
+                 EU = (aU + pU) % 2 === 0;
+                 break;
+               case 1:
+                 EU = pU % 2 === 0;
+                 break;
+               case 2:
+                 EU = aU % 3 === 0;
+ ... (267 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L123` → after: `L4-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L4-L1014) · [Before (L4-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L4-L123)

```diff
-   42880: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       isMoreOptionsInFooter: () => iD,
-       isOnboardingShort: () => zD,
-       showOnboardingPopup: () => fD
-     });
-     var cD = aD(70),
-       mD = aD(1399),
-       kD = aD.n(mD),
-       TD = aD(1522),
-       vD = aD(1608),
-       nD = aD(1870),
-       sD = aD(2012),
-       ID = aD(1642),
-       uD = aD(1170),
-       yD = aD(7466),
- ... (104 more removed lines; see GitHub link above)
+   40001: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(UU, pU, aU) {
+               UU.exports = aU(7588)
+             },
+             5036: function(UU, pU, aU) {
+               aU(1719), aU(5677), aU(6394), aU(5334), aU(6969), aU(2021), aU(8328), aU(2129);
+               var EU = aU(1287);
+               UU.exports = EU.Promise
+             },
+             2582: function(UU, pU, aU) {
+               aU(1646), aU(6394), aU(2004), aU(462), aU(8407), aU(2429), aU(1172), aU(8288), aU(1274), aU(8201), aU(6626), aU(3211), aU(9952), aU(15), aU(9831), aU(7521), aU(2972), aU(6956), aU(5222), aU(2257);
+               var EU = aU(1287);
+ ... (995 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L126-L200` → after: `L1031-L1362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1031-L1362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L1031-L1362) · [Before (L126-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L126-L200)

```diff
-             }, TD)
-           }))
-         })]
-       })
-     }
- 
-     function BD(DD) {
-       let {
-         moreOptions: ED,
-         onToggleMoreOptions: aD,
-         moreOptionsBelowPresets: mD
-       } = DD;
-       const {
-         t: vD
-       } = (0, TD.H)(), {
-         userContext: nD,
- ... (59 more removed lines; see GitHub link above)
+             },
+             783: function(UU, pU, aU) {
+               var EU = aU(7583);
+               UU.exports = EU.Promise
+             },
+             8640: function(UU, pU, aU) {
+               var EU = aU(4061),
+                 cU = aU(6544);
+               UU.exports = !!Object.getOwnPropertySymbols && !cU((function() {
+                 var UU = Symbol();
+                 return !String(UU) || !(Object(UU) instanceof Symbol) || !Symbol.sham && EU && EU < 41
+               }))
+             },
+             9491: function(UU, pU, aU) {
+               var EU = aU(7583),
+                 cU = aU(9212),
+ ... (316 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L202-L224` → after: `L1364-L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1364-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L1364-L1400) · [Before (L202-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L202-L224)

```diff
-             }(MD, cD);
-             return (0, AD.jsx)("button", {
-               type: "button",
-               className: kD()("OnboardingPreset", {
-                 OnboardingPresetSelected: mD
-               }),
-               "aria-label": vD("homePage:onboardingPreset", {
-                 number: ED + 1
-               }),
-               "aria-pressed": mD,
-               onClick: () => {
-                 (0, yD.j)(`preset.${aD}`);
-                 const {
-                   eyes: DD,
-                   skin: ED
-                 } = uD.current;
- ... (7 more removed lines; see GitHub link above)
+             },
+             3955: function(UU, pU, aU) {
+               var EU = aU(7583).TypeError;
+               UU.exports = function(UU) {
+                 if (null == UU) throw EU("Can't call method on " + UU);
+                 return UU
+               }
+             },
+             460: function(UU, pU, aU) {
+               var EU = aU(7583),
+                 cU = Object.defineProperty;
+               UU.exports = function(UU, pU) {
+                 try {
+                   cU(EU, UU, {
+                     value: pU,
+                     configurable: !0,
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L227-L231` → after: `L1403-L1768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1403-L1768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L1403-L1768) · [Before (L227-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L227-L231)

```diff
-               },
-               children: (0, AD.jsx)("div", {
-                 className: "OnboardingPresetImage",
-                 style: {
-                   backgroundImage: `url(/textures/charSkins/previews/character_${aD}_preview.png)`
+               }
+             },
+             8821: function(UU, pU, aU) {
+               var EU = aU(4615).f,
+                 cU = aU(2870),
+                 XU = aU(3649)("toStringTag");
+               UU.exports = function(UU, pU, aU) {
+                 UU && !aU && (UU = UU.prototype), UU && !cU(UU, XU) && EU(UU, XU, {
+                   configurable: !0,
+                   value: pU
+                 })
+               }
+             },
+             9137: function(UU, pU, aU) {
+               var EU = aU(7836),
+                 cU = aU(8284),
+ ... (350 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L234-L257` → after: `L1771-L1789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1771-L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L1771-L1789) · [Before (L234-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L234-L257)

```diff
-             }, aD)
-           }))
-         }), mD && (0, AD.jsx)(ND, {
-           open: ED,
-           onToggle: aD
-         }), ED && (0, AD.jsxs)("div", {
-           ref: tD,
-           id: PD,
-           className: "OnboardingMore",
-           children: [(0, AD.jsx)("div", {
-             className: "OnboardingMorePreview",
-             children: (0, AD.jsx)(bD.e, {
-               cosmetics: MD
-             })
-           }), (0, AD.jsxs)("div", {
-             className: "OnboardingMoreColours",
- ... (8 more removed lines; see GitHub link above)
+             },
+             5677: function(UU, pU, aU) {
+               var EU = aU(2977),
+                 cU = aU(6288),
+                 XU = aU(339),
+                 dU = aU(2743),
+                 HU = aU(4615).f,
+                 sU = aU(9012),
+                 hU = aU(6268),
+                 DU = aU(8494),
+                 vU = "Array Iterator",
+                 AU = dU.set,
+                 nU = dU.getterFor(vU);
+               UU.exports = sU(Array, "Array", (function(UU, pU) {
+                 AU(this, {
+                   type: vU,
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L259-L266` → after: `L1791-L1948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1791-L1948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L1791-L1948) · [Before (L259-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L259-L266)

```diff
-               }
-             }), (0, AD.jsx)(qD, {
-               label: vD("homePage:onboardingSkinColour"),
-               colours: HD,
-               picked: null === oD || void 0 === oD ? void 0 : oD[1],
-               onPick: DD => {
-                 (0, yD.j)("skin"), uD.current.skin = DD, JD({
-                   skin: rD("skin", "0", DD)
+               }), (function() {
+                 var UU = nU(this),
+                   pU = UU.target,
+                   aU = UU.kind,
+                   EU = UU.index++;
+                 return !pU || EU >= pU.length ? (UU.target = void 0, {
+                   value: void 0,
+                   done: !0
+                 }) : "keys" == aU ? {
+                   value: EU,
+                   done: !1
+                 } : "values" == aU ? {
+                   value: pU[EU],
+                   done: !1
+                 } : {
+                   value: [EU, pU[EU]],
+ ... (142 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L269-L406` → after: `L1951-L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L1951-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L1951-L2055) · [Before (L269-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L269-L406)

```diff
-             })]
-           })]
-         })]
-       })
-     }
-     var JD = aD(1574),
-       RD = aD(25),
-       XD = aD(39746),
-       oD = aD(2025),
-       LD = aD(2361);
- 
-     function xD(DD) {
-       const {
-         t: ED
-       } = (0, TD.H)(), {
-         userContext: aD,
- ... (122 more removed lines; see GitHub link above)
+             },
+             5334: function(UU, pU, aU) {
+               var EU, cU, XU, dU, HU = aU(7263),
+                 sU = aU(6268),
+                 hU = aU(7583),
+                 DU = aU(5897),
+                 vU = aU(8262),
+                 AU = aU(783),
+                 nU = aU(1270),
+                 MU = aU(6893),
+                 KU = aU(7496),
+                 VU = aU(8821),
+                 bU = aU(7730),
+                 CU = aU(8257),
+                 rU = aU(9212),
+                 TU = aU(794),
+ ... (89 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L408-L411` → after: `L2057-L2209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2057-L2209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L2057-L2209) · [Before (L408-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L408-L411)

```diff
-                 })()
-               },
-               children: (0, AD.jsx)(MD.e, {
-                 name: "dice"
+                 },
+                 vp = function(UU) {
+                   return 1 !== UU.rejection && !UU.parent
+                 },
+                 Ap = function(UU) {
+                   vU(FU, hU, (function() {
+                     var pU = UU.facade;
+                     GU ? mU.emit("rejectionHandled", pU) : hp("rejectionhandled", pU, UU.value)
+                   }))
+                 },
+                 np = function(UU, pU, aU) {
+                   return function(EU) {
+                     UU(pU, EU, aU)
+                   }
+                 },
+                 Mp = function(UU, pU, aU) {
+ ... (137 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L413-L710` → after: `L2211-L11904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2211-L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/280.js#L2211-L11904) · [Before (L413-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/280.js#L413-L710)

```diff
-             })]
-           }), "suffixed" === (null === uD || void 0 === uD ? void 0 : uD.kind) && (0, AD.jsx)("div", {
-             className: "OnboardingNameNote",
-             children: ED("homePage:onboardingNameSuffixed", {
-               taken: uD.taken,
-               name: uD.name
-             })
-           }), null !== lD && (0, AD.jsx)("div", {
-             className: "OnboardingNameNote OnboardingNameError",
-             children: lD
-           })]
-         }),
-         submit: () => {
-           if (!jD && null !== tD) {
-             if (null === kD) {
-               if (zD(tD)) return;
- ... (282 more removed lines; see GitHub link above)
+             },
+             2257: function(UU, pU, aU) {
+               var EU = aU(7263),
+                 cU = aU(7583),
+                 XU = aU(8821);
+               EU({
+                 global: !0
+               }, {
+                 Reflect: {}
+               }), XU(cU.Reflect, "Reflect", !0)
+             },
+             2129: function(UU, pU, aU) {
+               var EU = aU(6389).charAt,
+                 cU = aU(8320),
+                 XU = aU(2743),
+                 dU = aU(9012),
+ ... (9678 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   55437: (DD, ED, aD) => {
+   43113: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L6)

```diff
-       CharacterCustomisationUI: () => bE
+       isMoreOptionsInFooter: () => eU,
+       isOnboardingShort: () => QU,
+       showOnboardingPopup: () => JU
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L12` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L10-L11) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L8-L12)

```diff
-     var cD = aD(70),
-       mD = aD(4711),
-       kD = aD(1454),
-       TD = aD(1456),
-       vD = aD(1399),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L14-L129` → after: `L13-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L13-L31) · [Before (L14-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L14-L129)

```diff
-       sD = aD(727),
-       ID = aD(409),
-       uD = aD(398),
-       yD = aD(442),
-       SD = aD(1522),
-       CD = aD(3777),
-       FD = aD(2134),
-       jD = aD(5382),
-       VD = aD(7866),
-       eD = aD(5771),
-       bD = aD(2820),
-       WD = aD(2012),
-       wD = aD(4843),
-       MD = aD(25),
-       AD = aD(55444),
-       PD = aD(2132),
- ... (100 more removed lines; see GitHub link above)
+       dU = aU(1609),
+       HU = aU(1675),
+       sU = aU(1897),
+       hU = aU(2018),
+       DU = aU(1702),
+       vU = aU(1199),
+       AU = aU(7525),
+       nU = aU(2125),
+       MU = aU(153),
+       KU = aU(2116),
+       VU = aU(3791),
+       bU = aU(1484),
+       CU = aU(40021),
+       rU = aU(3787),
+       TU = aU(3212),
+       fU = aU(1482),
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L133-L134` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L35-L36) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L133-L134)

```diff
-         wornOutfit: ED,
-         onApply: aD
+         open: pU,
+         onToggle: aU
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L138-L222` → after: `L40-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L40-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L40-L50) · [Before (L138-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L138-L222)

```diff
-       } = (0, SD.H)(), {
-         accountId: TD,
-         data: vD
-       } = (0, qD.i)(oD, !1), {
-         userContext: sD
-       } = (0, kD.d)();
- 
-       function ID(DD) {
-         var aD;
-         (0, VD.d)(null !== (aD = oD.getState().data) && void 0 !== aD ? aD : [], ED, DD) ? JD.h.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): oD.save(DD, ED)
-       }
-       return (0, cD.useEffect)((() => {
-         oD.ensureLoaded()
-       }), []), null === vD || TD !== sD.whamm ? null : (0, xD.jsxs)("div", {
- ... (69 more removed lines; see GitHub link above)
+       } = (0, dU.J)();
+       return (0, qU.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": pU,
+         "aria-controls": pU ? lU : void 0,
+         onClick: () => {
+           pU || (0, AU.j)("more"), aU()
+         },
+         children: [EU("homePage:onboardingMoreOptions"), (0, qU.jsx)(WU.d, {
+           name: pU ? "caret-up" : "caret-down"
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L226-L236` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L54-L57) · [Before (L226-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L226-L236)

```diff
-     var zD = aD(148),
-       fD = aD(1877),
-       lD = aD(4070);
- 
-     function hD() {
-       (0, lD.s)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
-     }
+     const FU = Object.entries(nU.c).filter((UU => {
+       let [, pU] = UU;
+       return "default" === pU.cosmeticPack
+     }));
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L239-L272` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L60-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L60-L64) · [Before (L239-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L239-L272)

```diff
-       let {
-         La: ED,
-         xa: aD,
-         missingRanks: cD,
-         playerRanks: mD,
-         canBuy: kD,
-         closePopup: TD
-       } = DD;
-       const {
-         t: vD
-       } = (0, SD.H)(), nD = (0, wD.s)(Date.now()), sD = uD.p.find((DD => mD.includes(DD.rank))), yD = vD((void 0 === sD ? nD : (0, wD.m)(sD.id)).nameKey), {
-         title: CD,
-         subtitle: FD,
-         textOpts: jD,
-         soldRankUnlocks: VD
-       } = function(DD, ED, aD, cD) {
- ... (18 more removed lines; see GitHub link above)
+       return KU.b.default.colourGroups[UU].colours.map(((UU, pU) => {
+         let {
+           rbg: aU,
+           order: EU
+         } = UU;
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L274-L283` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L66-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L66-L68) · [Before (L274-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L274-L283)

```diff
-           title: "homePage:creatorCape",
-           subtitle: ED.some(ID.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: kD,
-             subtitle: {
-               ...kD,
-               tierRank: cD
-             }
-           },
-           soldRankUnlocks: !1
+           rbg: aU,
+           order: EU,
+           index: pU
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L285-L318` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L70) · [Before (L285-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L285-L318)

```diff
-       }(cD, mD, nD, yD), eD = kD && VD;
-       return (0, xD.jsx)(fD.k, {
-         className: "RankLockedCosmeticPopup",
-         title: CD,
-         subtitle: FD,
-         textOpts: jD,
-         confirm: eD ? {
-           text: "general:getItNow",
-           onClick: () => {
-             TD(), hD()
-           }
-         } : {
-           text: "general:ok",
-           onClick: TD
-         },
-         cancel: eD ? {
- ... (18 more removed lines; see GitHub link above)
+       })).sort(((UU, pU) => UU.order - pU.order))
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L335-L338` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L77-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L77-L79) · [Before (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L335-L338)

```diff
-       const mD = (0, CD.i)(DD, ED);
-       if (void 0 === (null === mD || void 0 === mD ? void 0 : mD.colourGroup)) return null;
-       const kD = null === (cD = PD.b[mD.cosmeticPack].colourGroups) || void 0 === cD ? void 0 : cD[mD.colourGroup];
-       return !0 !== (null === kD || void 0 === kD ? void 0 : kD.showSwatchSelector) || aD.has(gD(DD, ED)) ? null : kD
+       if (void 0 === pU || "default" !== (null === (aU = (0, VU.k)(UU, pU)) || void 0 === aU ? void 0 : aU.cosmeticPack)) return null;
+       const EU = (0, VU.g)(pU);
+       return EU && [EU[0], Number(EU[1])]
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L341-L342` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L82-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L82-L83) · [Before (L341-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L341-L342)

```diff
-     function dD(DD, ED, aD, cD) {
-       return !(0, pD.w)(DD, ED, aD) || cD && null !== (0, pD.m)(DD, ED, aD)
+     function zU(UU, pU, aU) {
+       return `${UU}_${pU}_${aU}`
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L345-L371` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L86-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L86-L91) · [Before (L345-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L345-L371)

```diff
-     function DE(DD, ED, aD, cD) {
-       const mD = ZD(DD, ED),
-         kD = [],
-         TD = Object.keys(CD.c[DD]).sort(((ED, aD) => {
-           var cD, mD, kD, TD;
-           return (null !== (cD = null === (mD = (0, CD.i)(DD, ED)) || void 0 === mD ? void 0 : mD.clientIdx) && void 0 !== cD ? cD : 0) - (null !== (kD = null === (TD = (0, CD.i)(DD, aD)) || void 0 === TD ? void 0 : TD.clientIdx) && void 0 !== kD ? kD : 0)
-         }));
-       for (const nD of TD) {
-         var vD;
-         if (!dD(DD, nD, ED, aD)) continue;
-         const TD = OD(DD, nD, mD),
-           sD = (0, CD.g)(nD);
-         if (null === TD || !sD) {
-           kD.push({
-             xa: nD,
-             hasColours: !1
- ... (11 more removed lines; see GitHub link above)
+     function BU(UU, pU) {
+       return Object.entries(pU).every((pU => {
+         let [aU, EU] = pU;
+         return "skin" === aU || ("eyes" === aU ? (null === (cU = xU("eyes", UU.eyes)) || void 0 === cU ? void 0 : cU[0]) === (null === (XU = xU("eyes", EU)) || void 0 === XU ? void 0 : XU[0]) : UU[aU] === EU);
+         var cU, XU
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L380-L385` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L96-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L96-L99) · [Before (L380-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L380-L385)

```diff
-         emotes: ED,
-         equippedEmoteIds: aD,
-         ownedPacks: cD,
-         onUpdateLoadout: mD,
-         onEmoteSelected: kD,
-         onEquipPreviewSkin: TD
+         label: pU,
+         colours: aU,
+         picked: EU,
+         onPick: cU
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L389-L402` → after: `L103-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L103-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L103-L108) · [Before (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L389-L402)

```diff
-       } = (0, SD.H)(), ID = new Set(aD), uD = aD.length >= sD.n;
-       return (0, xD.jsxs)(xD.Fragment, {
-         children: [!1, (0, xD.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, xD.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: vD("emotes:equippedCount", {
-               count: aD.length,
-               max: sD.n
-             })
-           }), (0, xD.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: vD("emotes:loadoutHint")
-           })]
+       } = (0, dU.J)();
+       return (0, qU.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, qU.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: pU
```

#### 16. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L404-L406` → after: `L110-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L110-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L110-L113) · [Before (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L404-L406)

```diff
-           className: "CharCustomisationSectionItems",
-           children: ED.map((DD => {
-             var ED, TD;
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": pU,
+           children: aU.map(((UU, pU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L408` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L115-L116) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L408)

```diff
-               xa: sD
+               rbg: aU,
+               index: dU
```

#### 18. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L410-L417` → after: `L118-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L118-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L118-L129) · [Before (L410-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L410-L417)

```diff
-             const yD = sD,
-               SD = aD.indexOf(yD),
-               CD = -1 !== SD,
-               FD = (0, pD.w)("emote", yD, cD),
-               jD = FD || !CD && uD;
-             return (0, xD.jsxs)("div", {
-               className: nD()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
-                 SelectedCharCustomPartWrapper: CD
+             return (0, qU.jsx)("button", {
+               type: "button",
+               className: XU()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: dU === EU
+               }),
+               style: {
+                 backgroundColor: `rgb(${aU.join(",")})`
+               },
+               role: "radio",
+               "aria-checked": dU === EU,
+               "aria-label": HU("homePage:onboardingColour", {
+                 number: pU + 1
```

#### 19. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L422-L466` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L133) · [Before (L422-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L422-L466)

```diff
-               },
-               children: [(0, xD.jsxs)("div", {
-                 className: "CharCustomPart EmoteCustomPart",
-                 children: [(0, xD.jsx)("div", {
-                   className: "EmoteCustomPartIcon",
-                   style: {
-                     backgroundImage: `url(${(0,cE.f)("emote",yD)})`
-                   },
-                   "aria-hidden": !0
-                 }), (0, xD.jsx)("span", {
-                   className: "EmoteCustomPartLabel SmallTextBold",
-                   children: null !== (ED = null === (TD = (0, aE.e)(yD)) || void 0 === TD ? void 0 : TD.displayName) && void 0 !== ED ? ED : yD
-                 })]
-               }), (0, xD.jsxs)("div", {
-                 className: "EmoteCustomPartToggleContainer",
-                 children: [CD && (0, xD.jsx)("span", {
- ... (29 more removed lines; see GitHub link above)
+               }
```

#### 20. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L477-L480` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L142-L144) · [Before (L477-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L477-L480)

```diff
-         La: aD,
-         xa: cD,
-         colourGroup: mD,
-         onPickColour: kD
+         moreOptions: pU,
+         onToggleMoreOptions: aU,
+         moreOptionsBelowPresets: cU
```

#### 21. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L482-L501` → after: `L146-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L146-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L146-L204) · [Before (L482-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L482-L501)

```diff
-       const TD = null === (ED = (0, CD.g)(cD)) || void 0 === ED ? void 0 : ED[1].toString(),
-         vD = mD.colours.map(((DD, ED) => ({
-           colour: DD,
-           index: ED
-         }))).sort(((DD, ED) => DD.colour.order - ED.colour.order));
-       return (0, xD.jsxs)(TE.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "CharCustomisationPiecePanel",
-         children: [(0, xD.jsx)(KD.e, {
-           className: "CharCustomisationPiecePanelIcon",
-           name: yD.P[aD]
-         }), (0, xD.jsx)("div", {
-           className: "CharCustomisationPiecePanelColours",
-           children: vD.map((DD => {
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: HU
+       } = (0, dU.J)(), {
+         userContext: sU,
+         isUserContextUpdating: hU
+       } = (0, fU.d)(), [, DU] = (0, EU.useReducer)((UU => UU + 1), 0), vU = (0, EU.useRef)({}), nU = (0, EU.useRef)(null), KU = (0, EU.useRef)({}), VU = (0, TU.b)(), WU = {
+         ...sU.getPlayerCosmetics(),
+         ...nU.current
+       }, PU = (0, EU.useRef)(null);
+       (0, EU.useEffect)((() => {
+         var UU;
+         pU && (null === (UU = PU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [pU]);
+       const YU = (UU, pU) => {
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L504-L507` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L207-L208) · [Before (L504-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L504-L507)

```diff
-               "data-pad-focusable": !0,
-               "aria-label": `${aD+1}`,
-               className: nD()("CosmeticColorOption", {
-                 CosmeticColorOptionSelected: TD === aD.toString()
+               className: XU()("OnboardingPreset", {
+                 OnboardingPresetSelected: cU
```

#### 23. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L509-L511` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L210-L213) · [Before (L509-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L509-L511)

```diff
-               style: {
-                 backgroundColor: `rgb(${ED.rbg.join(",")})`
-               },
+               "aria-label": HU("homePage:onboardingPreset", {
+                 number: pU + 1
+               }),
+               "aria-pressed": cU,
```

#### 24. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L513-L515` → after: `L215-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L215-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L215-L236) · [Before (L513-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L513-L515)

```diff
-                 kD(aD)
-               }
-             }, ED.rbg.join())
+                 (0, AU.j)(`preset.${aU}`);
+                 const {
+                   eyes: UU,
+                   skin: pU
+                 } = vU.current;
+                 NU({
+                   ...EU,
+                   ...void 0 !== UU && {
+                     eyes: zU("eyes", xU("eyes", EU.eyes)[0], UU)
+                   },
+                   ...void 0 !== pU && {
+                     skin: zU("skin", "0", pU)
+                   }
+                 })
+               },
+               children: (0, qU.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L520-L521` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L276-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L276-L280) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L520-L521)

```diff
-     var nE = aD(46161),
-       sE = aD(7544);
+     var NU = aU(1641),
+       LU = aU(28),
+       GU = aU(40018),
+       SU = aU(2027),
+       iU = aU(2370);
```

#### 26. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L529-L540` → after: `L285-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L285-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L285-L404) · [Before (L529-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L529-L540)

```diff
-       } = (0, SD.H)(), {
-         clientEscMenuOptions: cD
-       } = (0, MD.n)(["clientEscMenuOptions"]), mD = cD.ownCosmeticsInFirstPerson;
-       return (0, xD.jsxs)("label", {
-         className: "CharCustomisationFirstPersonToggle",
-         children: [aD("general:showInFirstPerson"), (0, xD.jsx)(sE.d, {
-           checked: (0, nE.d)(mD, ED),
-           onChange: DD => {
-             MD.d.setClientEscMenuOptions({
-               ownCosmeticsInFirstPerson: {
-                 ...mD,
-                 [ED]: DD.target.checked
+       } = (0, dU.J)(), {
+         userContext: aU,
+         isUserContextUpdating: cU
+       } = (0, fU.d)(), XU = cU ? null : aU.getPlayerName(), HU = (0, EU.useRef)(null), [sU, DU] = (0, EU.useState)((() => null === XU ? (0, NU.d)() : null)), [vU, nU] = (0, EU.useState)(null), [MU, KU] = (0, EU.useState)(!1), [VU, bU] = (0, EU.useState)(!1), CU = (0, EU.useRef)(" … [truncated]
+         HU.current && (HU.current.value = UU), DU(UU)
+       }, xU = (0, EU.useRef)(!1);
+       (0, EU.useEffect)((() => {
+         var UU, pU;
+         !VU && xU.current && (xU.current = !1, null === (UU = HU.current) || void 0 === UU || UU.focus(), null === (pU = HU.current) || void 0 === pU || pU.select())
+       }), [VU]);
+       const zU = (0, EU.useRef)(null);
+       (0, EU.useEffect)((() => {
+         var UU;
+         null !== vU && (null === (UU = zU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (104 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L544-L545` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L436-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L436-L440) · [Before (L544-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L544-L545)

```diff
-         })]
-       })
+         },
+         busy: VU,
+         ready: null !== PU,
+         hadFocus: MU
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L570-L589` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L444) · [Before (L570-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L570-L589)

```diff
-       let {
-         get: {
-           kind: ED,
-           pack: aD
-         }
-       } = DD;
-       const {
-         t: cD
-       } = (0, SD.H)();
-       return (0, xD.jsxs)(WD.O, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, uE.e)(aD, "triedOnGet")
-         },
-         children: [(0, xD.jsx)(KD.e, {
-           name: "store"
- ... (4 more removed lines; see GitHub link above)
+       return UU < 500
```

#### 29. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L594-L600` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L448) · [Before (L594-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L594-L600)

```diff
-       let {
-         locked: ED,
-         children: aD
-       } = DD;
-       return ED ? (0, xD.jsx)(VE, {
-         children: aD
-       }) : aD
+       return UU < 320
```

#### 30. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L604-L615` → after: `L452-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L452-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L452-L475) · [Before (L604-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L604-L615)

```diff
-       var ED;
-       let {
-         children: aD
-       } = DD;
-       const {
-         t: cD
-       } = (0, SD.H)(), {
-         userContext: mD
-       } = (0, kD.d)(), TD = null !== (ED = mD.dailyDrop) && void 0 !== ED && ED.hidden ? cD("dailyDrop:lockedFromHidden") : cD("dailyDrop:lockedFrom");
-       return (0, xD.jsx)(mE.d, {
-         tooltipInner: (0, xD.jsx)(xD.Fragment, {
-           children: TD
+       const [pU, aU] = (0, EU.useState)(!1);
+       return (0, EU.useLayoutEffect)((() => {
+         if (UU) return (0, HU.b)((UU => {
+           let {
+             height: pU
+           } = UU;
+           aU(QU(pU))
+         }))
+       }), [UU]), UU && pU
+     }
+ 
+     function JU() {
+       const UU = {
+           finished: !1
+         },
+         pU = {
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L617` → after: `L477-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L477-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L477-L487) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L617)

```diff
-         children: aD
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
+           var UU;
+           null === (UU = pU.press) || void 0 === UU || UU.call(pU)
+         },
+         onClose: () => {
+           UU.finished || (0, AU.e)()
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L620-L622` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L490-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L490-L491) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L620-L622)

```diff
-     var eE = aD(40050);
-     const bE = (0, cD.memo)((function(DD) {
-       var ED, aD, vD, qD, BD, JD;
+ 
+     function yU(UU) {
```

#### 33. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L624-L626` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L493-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L493-L494) · [Before (L624-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L624-L626)

```diff
-         sections: RD,
-         jump: XD,
-         onSectionShown: oD
+         onFinish: pU,
+         doneRef: aU
```

#### 34. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L630-L1025` → after: `L498-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L498-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L498-L524) · [Before (L630-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L630-L1025)

```diff
-       } = (0, SD.H)(), {
-         userContext: lD,
-         isUserContextUpdating: dD
-       } = (0, kD.d)(), aE = (0, mD.b)(), {
-         gameState: cE
-       } = (0, MD.n)(["gameState"]), mE = (0, eE.m)(lD), [TE, sE] = (0, cD.useState)(null !== (ED = null === mE || void 0 === mE ? void 0 : mE.triedOn) && void 0 !== ED ? ED : {}), [uE, yE] = (0, cD.useState)(null !== (aD = null === mE || void 0 === mE ? void 0 : mE.colourIdx) &&  … [truncated]
-         previewEmote: bE,
-         triggerEmote: WE
-       } = (0, eD.i)(), wE = (0, cD.useRef)(sD.t.reduce(((DD, ED) => (DD[ED] = (0, jD.c)(ED), DD)), {})), ME = (0, cD.useRef)(!1), AE = (0, cD.useRef)(null), {
-         listRef: PE,
-         listProps: NE,
-         isSectionDrawn: GE,
-         sectionRef: tE,
-         scrollTop: KE
-       } = (0, EE.h)(RD, XD, oD, null !== (qD = null === mE || void 0 === mE ? void 0 : mE.scrollTop) && void 0 !== qD ? qD : null);
-       (0, eE.n)(lD, {
- ... (380 more removed lines; see GitHub link above)
+       } = (0, dU.J)(), HU = jU(pU), sU = HU.ready && !HU.busy ? HU.submit : null;
+       (0, EU.useEffect)((() => (aU.press = sU, () => {
+         aU.press = null
+       })));
+       const [nU, MU] = (0, EU.useState)(!1), KU = tU(HU.hadFocus), VU = (0, EU.useRef)(null);
+       (0, EU.useLayoutEffect)((() => {
+         KU && VU.current && (VU.current.scrollTop = 0)
+       }), [KU]);
+       const bU = (0, vU.m)(((UU, pU) => eU(pU))) || KU,
+         CU = () => {
+           MU(!nU)
+         };
+       return (0, EU.useEffect)((() => {
+         (0, AU.m)()
+       }), []), (0, qU.jsxs)("div", {
+         className: XU()("Onboarding", {
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1027` → after: `L526-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L526-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L526-L539) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1027)

```diff
-         })
+         }), (0, qU.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [bU && (0, qU.jsx)(RU, {
+             open: nU,
+             onToggle: CU
+           }), (0, qU.jsx)(hU.j, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             loading: HU.busy,
+             disabled: !HU.ready,
+             onClick: HU.submit,
+             children: cU("homePage:onboardingDone")
+           })]
+         })]
```

#### 36. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1029` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L541) · [Before (L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1029)

```diff
-     }))
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1031` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L543) · [Before (L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1031)

```diff
-   39753: (DD, ED, aD) => {
+   40021: (UU, pU, aU) => {
```

#### 38. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1033-L1034` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L545-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L545-L546) · [Before (L1033-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1033-L1034)

```diff
-       d: () => vD,
-       f: () => TD
+       b: () => HU,
+       c: () => dU
```

#### 39. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1036-L1037` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L548-L549) · [Before (L1036-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1036-L1037)

```diff
-     var cD = aD(2772),
-       mD = aD(2062);
+     var EU = aU(2760),
+       cU = aU(2056);
```

#### 40. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1060-L1061` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L572-L573) · [Before (L1060-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1060-L1061)

```diff
-             La: ED,
-             xa: aD
+             rX: pU,
+             TX: aU
```

#### 41. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1067` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L579) · [Before (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1067)

```diff
-             La: mD
+             rX: cU
```

#### 42. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1072` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L584) · [Before (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1072)

```diff
-                 La: cD
+                 rX: EU
```

#### 43. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1078` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L590) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1078)

```diff
-         const TD = mD.b.updateCosmetics(DD, ED).then((() => (cD(!0), !0)), (DD => (console.error("Failed to update cosmetics", DD), cD(!1), !1))),
+         const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
```

#### 44. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1115-L1116` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L627-L628) · [Before (L1115-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1115-L1116)

```diff
-           La: aD,
-           xa: mD
+           rX: aU,
+           TX: cU
```

#### 45. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1120` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L632) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1120)

```diff
-   40050: (DD, ED, aD) => {
+   40018: (UU, pU, aU) => {
```

#### 46. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1122-L1126` → after: `L634-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L634-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L634-L637) · [Before (L1122-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1122-L1126)

```diff
-       e: () => FD,
-       i: () => uD,
-       k: () => CD,
-       m: () => jD,
-       n: () => VD
+       b: () => CU,
+       d: () => hU,
+       f: () => KU,
+       i: () => MU
```

#### 47. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1128-L1135` → after: `L639-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L639-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L639-L649) · [Before (L1128-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1128-L1135)

```diff
-     var cD = aD(70),
-       mD = aD(442),
-       kD = aD(25),
-       TD = aD(1415),
-       vD = aD(5362),
-       nD = aD(5364),
-       sD = aD(28);
-     let ID = null;
+     var EU = aU(434),
+       cU = aU(1641),
+       XU = aU(1577),
+       dU = aU(1484),
+       HU = aU(2476);
+     const sU = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 48. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1137-L1138` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L651-L652) · [Before (L1137-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1137-L1138)

```diff
-     function uD() {
-       ID = null
+     function hU(UU) {
+       return sU[UU]
```

#### 49. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1142-L1144` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L656) · [Before (L1142-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1142-L1144)

```diff
-       const ED = DD.getOwnedCosmeticPacks(),
-         aD = (0, nD.e)(DD.dailyDrop, ED);
-       return (DD, cD) => (0, vD.w)(DD, cD, ED) || (0, nD.h)(aD, DD, cD)
+       return (0, HU.b)(UU) ? "outdated" : UU instanceof EU.c ? 429 === UU.httpCode ? "busy" : "server" : "offline"
```

#### 50. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1147-L1153` → after: `L659-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L659-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L659-L665) · [Before (L1147-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1147-L1153)

```diff
-     function SD(DD, ED) {
-       const aD = {};
-       for (const cD of Object.keys(DD)) {
-         const mD = DD[cD];
-         void 0 !== mD && ED(cD, mD) && (aD[cD] = mD)
-       }
-       return aD
+     function vU(UU, pU, aU) {
+       return (0, dU.postJsonWithMetricsCookiesAndJsonResponse)(`${XU.clientSideServerUrls.indexUrl}${pU}`, aU, {
+         retries: 3
+       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", pU, UU), {
+         outcome: "failed",
+         failure: DU(UU)
+       })))
```

#### 51. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1156-L1157` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L668-L669) · [Before (L1156-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1156-L1157)

```diff
-     function CD(DD, ED) {
-       return null === ID || (0, TD.y)(DD) !== mD.p.CUSTOMISATION || ID.account !== ED ? null : ID
+     function AU(UU) {
+       return "outcome" in UU && "failed" === UU.outcome
```

#### 52. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1161-L1182` → after: `L673-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L673-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L673-L675) · [Before (L1161-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1161-L1182)

```diff
-       const ED = CD(kD.d.get("menuStack"), DD.whamm);
-       if (null === ED) return null;
-       const aD = function(DD, ED, aD, cD, mD) {
-         const kD = {},
-           TD = {};
-         let vD = !1,
-           nD = !1;
-         for (const ID of Object.keys(DD)) {
-           const sD = DD[ID];
-           if (void 0 === sD || aD[ID] !== cD[ID]) continue;
-           const uD = mD(ID, sD);
-           ED[ID] !== sD || uD ? (kD[ID] = sD, TD[ID] = uD, vD ||= uD) : nD = !0
-         }
-         if (!vD) return {};
-         if (!nD) return kD;
-         const sD = {};
- ... (6 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", UU), {
+         outcome: "refused",
+         message: UU
```

#### 53. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1185-L1191` → after: `L678-L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L678-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L678-L683) · [Before (L1185-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1185-L1191)

```diff
- 
-     function jD(DD) {
-       (0, cD.useEffect)((() => {
-         uD()
-       }), []);
-       const [ED] = (0, cD.useState)((() => FD(DD)));
-       return ED
+     async function MU(UU) {
+       const pU = await vU(UU, "/index/name/random", {});
+       return AU(pU) ? pU : "err" in pU ? nU(pU.err) : (UU.setPlayerName(pU.name), {
+         outcome: "changed",
+         name: pU.name
+       })
```

#### 54. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1193-L1198` → after: `L685-L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L685-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L685-L687) · [Before (L1193-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1193-L1198)

```diff
- 
-     function VD(DD, ED, aD) {
-       const vD = (0, cD.useRef)({
-         userContext: DD,
-         state: ED,
-         scrollTop: aD
+     async function KU(UU, pU) {
+       const aU = await vU(UU, "/index/name/update", {
+         name: pU
```

#### 55. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1200-L1220` → after: `L689-L694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L689-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L689-L694) · [Before (L1200-L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1200-L1220)

```diff
-       vD.current = {
-         userContext: DD,
-         state: ED,
-         scrollTop: aD
-       }, (0, cD.useEffect)((() => () => {
-         const DD = vD.current;
-         ! function(DD, ED) {
-           const aD = (0, TD.g)(DD, mD.p.CUSTOMISATION) && (0, TD.y)(DD) !== mD.p.CUSTOMISATION;
-           ID = aD ? ED : null
-         }(kD.d.get("menuStack"), function(DD, ED, aD, cD) {
-           return {
-             ...ED,
-             account: DD.whamm,
-             scrollTop: aD,
-             worn: {
-               ...DD.getPlayerCosmetics()
- ... (5 more removed lines; see GitHub link above)
+       return AU(aU) ? aU : "err" in aU ? nU(aU.err) : aU.nameExists ? {
+         outcome: "taken"
+       } : (UU.setPlayerName(pU), {
+         outcome: "changed",
+         name: pU
+       })
```

#### 56. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1240-L1282` → after: `L698-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L698-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L698-L710) · [Before (L1240-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1240-L1282)

```diff
-       return 0 !== ED.seq && DD.includes(ED.tab) ? ED.tab : DD[0]
-     }
- 
-     function sD(DD, ED, aD) {
-       let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const ID = (0, cD.useRef)(null),
-         uD = (0, cD.useRef)(null !== sD && void 0 !== sD ? sD : 0),
-         yD = (0, cD.useRef)(sD),
-         SD = (0, cD.useRef)(new Map),
-         CD = (0, cD.useRef)(null),
-         FD = (0, cD.useRef)(null),
-         [jD, VD] = (0, cD.useState)(new Set);
- 
-       function eD() {
-         null !== FD.current && (cancelAnimationFrame(FD.current), FD.current = null)
-       }
- ... (27 more removed lines; see GitHub link above)
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const EU = 1 === pU ? 1 : 10 ** (pU - 1),
+         XU = String(EU + Math.floor(aU() * (10 ** pU - EU)));
+       return `${UU.slice(0,cU.g-pU)}${XU}`
+     }
+     const bU = [1, 2, 3, 4];
+     async function CU(UU, pU) {
+       const aU = await KU(UU, pU);
+       if ("taken" !== aU.outcome) return aU;
+       for (const EU of bU) {
+         const aU = VU(pU, EU),
+           cU = await KU(UU, aU);
+         if ("taken" !== cU.outcome) return cU
```

#### 57. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L1284-L1327` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/281.js#L712-L713) · [Before (L1284-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/281.js#L1284-L1327)

```diff
-       return (0, cD.useEffect)((() => {
-         if (vD) return;
-         const DD = new Map;
-         for (const [aD, cD] of SD.current) DD.set(cD, aD);
-         const ED = new IntersectionObserver((ED => {
-           const aD = ED.filter((DD => DD.isIntersecting));
-           aD.length > 0 && VD((ED => {
-             const cD = new Set(ED);
-             for (const mD of aD) cD.add(DD.get(mD.target));
-             return cD
-           }))
-         }), {
-           root: ID.current,
-           rootMargin: "100% 0px"
-         });
-         for (const aD of DD.keys()) ED.observe(aD);
- ... (28 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L4-L8)

```diff
-   40245: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => WD,
-       e: () => wD,
-       h: () => bD
+   55616: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       CharacterCustomisationUI: () => lp
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L8-L12) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L10)

```diff
-     var cD = aD(1399),
+     var EU = aU(76),
+       cU = aU(4831),
+       XU = aU(1482),
+       dU = aU(1484),
+       HU = aU(1423),
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L12-L25` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L14-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L14-L35) · [Before (L12-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L12-L25)

```diff
-       kD = aD(2138),
-       TD = aD(398),
-       vD = aD(4849),
-       nD = aD(1522),
-       sD = aD(2852),
-       ID = aD(2012),
-       uD = aD(2935),
-       yD = aD(4070),
-       SD = aD(4117),
-       CD = aD(5463),
-       FD = aD(4737),
-       jD = aD(5741),
-       VD = aD(6150),
-       eD = aD(1435);
+       hU = aU(789),
+       DU = aU(428),
+       vU = aU(419),
+       AU = aU(467),
+       nU = aU(1609),
+       MU = aU(3791),
+       KU = aU(2125),
+       VU = aU(5509),
+       bU = aU(7992),
+       CU = aU(5883),
+       rU = aU(2820),
+       TU = aU(2018),
+       fU = aU(4987),
+       WU = aU(28),
+       qU = aU(55623),
+       lU = aU(2116),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L30` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L38-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L38-L42) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L28-L30)

```diff
-       (0, sD.usePurchasesAllowed)(), (0, jD.g)();
-       const aD = ED && (0, kD.d)(TD.f.id, Date.now());
-       return (0, FD.q)() && (!DD || aD)
+       for (const aU of hU.o) {
+         if (!(0, KU.f)(aU)) continue;
+         UU(aU, "skin" === aU ? "skin_preview" : `${aU}_none`, !1)
+       }
+       pU()
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L37` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L141-L142) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L35-L37)

```diff
-         waitingCount: ED,
-         hasHyperRank: aD,
-         accruing: cD
+         wornOutfit: pU,
+         onApply: aU
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L41-L94` → after: `L146-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L146-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L146-L228) · [Before (L41-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L41-L94)

```diff
-       } = (0, nD.H)(), yD = bD(aD, cD), FD = cD && (0, kD.d)(TD.f.id, Date.now()), jD = (0, VD.d)(yD && FD);
-       if (!yD) return null;
-       const WD = () => {
-           (0, CD.b)({
-             productId: vD.k.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         MD = mD()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: jD
-         });
-       return aD ? (0, eD.jsxs)("div", {
-         className: MD,
-         children: [(0, eD.jsxs)(ID.v, {
-           className: "SeasonPassHyperUpsellButton",
- ... (38 more removed lines; see GitHub link above)
+       } = (0, nU.J)(), {
+         accountId: dU,
+         data: HU
+       } = (0, uU.f)(SU, !1), {
+         userContext: hU
+       } = (0, XU.d)();
+ 
+       function DU(UU) {
+         var aU;
+         (0, bU.d)(null !== (aU = SU.getState().data) && void 0 !== aU ? aU : [], pU, UU) ? NU.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): SU.save(UU, pU)
+       }
+       async function vU(UU, pU) {
+         const aU = await iU.NotificationProvider.showPromptPopup({
+             title: "homePage:deleteOutfitConfirm",
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L96-L103` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L230-L231) · [Before (L96-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L96-L103)

```diff
-             }) : (0, eD.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
-               children: [" ", sD("general:gift")]
-             })]
-           }), jD && (0, eD.jsx)(VD.b, {
-             className: "SeasonPassHyperUpsellTierGift",
-             source: "seasonPassTierGift"
-           })]
+             }, EU)
+           }))
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L113` → after: `L239-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L239-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L239-L251) · [Before (L108-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L108-L113)

```diff
-     function wD(DD) {
-       (0, kD.d)(TD.f.id, Date.now()) ? (0, CD.b)({
-         productId: vD.k.id,
-         start: "me",
-         source: DD
-       }) : (0, yD.s)({
+     function yU(UU, pU, aU) {
+       if ("cape" === UU) {
+         const {
+           needsSuperRankPerks: UU,
+           rank: EU
+         } = DU.d[pU];
+         return [...UU && !(0, vU.d)(aU) ? [vU.t.rank] : [], ...void 0 === EU || aU.includes(EU) ? [] : [EU]]
+       }
+       return "nameColour" !== UU || (0, QU.id)(aU, pU) ? [] : [vU.t.rank]
+     }
+ 
+     function kU() {
+       (0, JU.v)({
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L115` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L253) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L115)

```diff
-         source: DD,
+         source: "characterCustomisation",
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L748-L749` → after: `L258-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L258-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L258-L288) · [Before (L748-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L748-L749)

```diff
-     function oD(DD) {
-       return DD > 0 && DD < .001 ? `<${XD.format(.001)}` : XD.format(DD)
+     function oU(UU, pU, aU, EU) {
+       const cU = UU.find((UU => !(0, vU.i)(vU.p, UU)));
+       if (void 0 === cU) return {
+         title: aU.unlockWithKey,
+         soldRankUnlocks: !0
+       };
+       if ("youtuber" === cU) return {
+         title: "homePage:youtuberCape",
+         subtitle: "homePage:youtuberCapeHow",
+         textOpts: {
+           subtitle: {
+             tierRank: EU
+           }
+         },
+         soldRankUnlocks: !1
+       };
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L754-L755` → after: `L293-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L293-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L293-L298) · [Before (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L754-L755)

```diff
-         open: ED,
-         onToggle: aD
+         rX: pU,
+         TX: aU,
+         missingRanks: EU,
+         playerRanks: cU,
+         canBuy: XU,
+         closePopup: dU
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L759-L763` → after: `L302-L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L302-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L302-L332) · [Before (L759-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L759-L763)

```diff
-       } = (0, sD.H)();
-       return (0, RD.jsx)(JD.e, {
-         className: "ItemOddsToggle",
-         onClick: aD,
-         children: cD(ED ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
+       } = (0, nU.J)(), sU = (0, fU.q)(Date.now()), hU = vU.p.find((UU => cU.includes(UU.rank))), DU = HU((void 0 === hU ? sU : (0, fU.k)(hU.id)).nameKey), {
+         title: AU,
+         subtitle: MU,
+         textOpts: KU,
+         soldRankUnlocks: VU
+       } = oU(EU, cU, sU, DU), bU = XU && VU;
+       return (0, jU.jsx)(tU.i, {
+         className: "RankLockedCosmeticPopup",
+         title: AU,
+         subtitle: MU,
+         textOpts: KU,
+         confirm: bU ? {
+           text: "general:getItNow",
+           onClick: () => {
+             dU(), kU()
+           }
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L766` → after: `L335-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L335-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L335-L404) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L766)

```diff
-     const xD = (0, cD.memo)((function(DD) {
+     var mU = aU(40021),
+       wU = aU(5483);
+ 
+     function OU(UU, pU) {
+       const aU = (0, MU.k)(UU, pU);
+       return void 0 === (null === aU || void 0 === aU ? void 0 : aU.colourGroup) ? null : `${aU.cosmeticPack}_${UU}_${aU.colourGroup}`
+     }
+ 
+     function Up(UU, pU) {
+       const aU = new Set,
+         EU = new Set,
+         cU = new Set;
+       for (const XU of Object.keys(MU.e[UU])) {
+         const dU = OU(UU, XU);
+         null !== dU && ((0, wU.u)(UU, XU, pU) ? (EU.add(dU), (0, wU.z)((0, MU.k)(UU, XU).cosmeticPack, pU) || cU.add(dU)) : aU.add(dU))
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L768-L769` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L406-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L406-L411) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L768-L769)

```diff
-         note: ED,
-         groups: aD
+         emotes: pU,
+         equippedEmoteIds: aU,
+         ownedPacks: EU,
+         onUpdateLoadout: cU,
+         onEmoteSelected: XU,
+         onEquipPreviewSkin: dU
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L773-L786` → after: `L415-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L415-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L415-L427) · [Before (L773-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L773-L786)

```diff
-       } = (0, sD.H)(), mD = (0, BD.d)();
-       return (0, RD.jsxs)("div", {
-         className: "ItemOdds",
-         role: "region",
-         "aria-label": cD("itemOdds:title"),
-         tabIndex: 0,
-         children: [(0, RD.jsx)("p", {
-           className: "ItemOddsNote",
-           children: ED
-         }), (mD ? aD : aD.slice(0, 1)).map((DD => (0, RD.jsxs)("section", {
-           children: [(0, RD.jsx)("h3", {
-             className: "ItemOddsRarity",
-             children: (0, RD.jsx)(rD.e, {
-               tier: DD.rarity
+       } = (0, nU.J)(), DU = new Set(aU), vU = aU.length >= hU.j;
+ 
+       function AU(UU) {
+         DU.has(UU) ? cU(aU.filter((pU => pU !== UU))) : vU || cU([...aU, UU])
+       }
+       return (0, jU.jsxs)(jU.Fragment, {
+         children: [!1, (0, jU.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, jU.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+             children: HU("emotes:equippedCount", {
+               count: aU.length,
+               max: hU.j
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L788-L806` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L429-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L429-L431) · [Before (L788-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L788-L806)

```diff
-           }), void 0 !== DD.note && (0, RD.jsx)("p", {
-             className: "ItemOddsNote",
-             children: DD.note
-           }), (0, RD.jsx)("ul", {
-             className: "ItemOddsItems",
-             children: DD.items.map(((DD, ED) => {
-               let {
-                 name: aD,
-                 probability: cD
-               } = DD;
-               return (0, RD.jsxs)("li", {
-                 children: [(0, RD.jsx)("span", {
-                   children: aD
-                 }), (0, RD.jsx)("span", {
-                   className: "ItemOddsChance",
-                   children: oD(cD)
- ... (3 more removed lines; see GitHub link above)
+           }), (0, jU.jsx)("span", {
+             className: "EmoteLoadoutSummaryHint SmallTextLight",
+             children: HU("emotes:loadoutHint")
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L808-L821` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L433-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L433-L434) · [Before (L808-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L808-L821)

```diff
-         }, DD.rarity)))]
-       })
-     }));
- 
-     function iD(DD) {
-       let {
-         tickets: ED,
-         oddsOpen: aD,
-         onToggleOdds: cD
-       } = DD;
-       return (0, RD.jsxs)("div", {
-         className: "SeasonPassLotteryTickets",
-         children: [(0, RD.jsx)("div", {
-           className: "SeasonPassLotteryTicketCounts",
+         }), (0, jU.jsx)("div", {
+           className: "CharCustomisationSectionItems",
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L823-L827` → after: `L436-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L436-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L436-L493) · [Before (L823-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L823-L827)

```diff
-             let [ED, aD] = DD;
-             return (0, RD.jsxs)("span", {
-               className: "SeasonPassLotteryTicketCount SmallTextBold",
-               children: [aD, " ", (0, RD.jsx)(rD.e, {
-                 tier: ED
+             var pU, cU;
+             let {
+               TX: dU
+             } = UU;
+             const hU = dU,
+               DU = aU.indexOf(hU),
+               nU = -1 !== DU,
+               MU = (0, wU.u)("emote", hU, EU),
+               KU = MU || !nU && vU;
+             return (0, jU.jsxs)("div", {
+               className: sU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
+                 SelectedCharCustomPartWrapper: nU
+               }),
+               "data-click-sound": "on",
+               onClick: () => {
+                 XU(hU)
+ ... (42 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L840` → after: `L505-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L505-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L505-L508) · [Before (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L840)

```diff
-         tickets: ED
+         rX: aU,
+         TX: EU,
+         colourGroup: cU,
+         onPickColour: XU
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L842-L872` → after: `L510-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L510-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L510-L525) · [Before (L842-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L842-L872)

```diff
-       const {
-         t: aD
-       } = (0, sD.H)(), mD = (0, cD.useMemo)((() => ED.map((DD => {
-         let [ED] = DD;
-         const cD = function(DD) {
-           const {
-             enchantAtLevel: ED
-           } = HD[DD].find((DD => void 0 !== DD.enchantAtLevel));
-           return (0, AD.h)(ED).flatMap((DD => {
-             let {
-               item: ED,
-               weight: aD
-             } = DD;
-             return aD > 0 ? [{
-               levels: MD[ED],
-               probability: aD
- ... (15 more removed lines; see GitHub link above)
+       const dU = null === (pU = (0, MU.g)(EU)) || void 0 === pU ? void 0 : pU[1].toString(),
+         HU = cU.colours.map(((UU, pU) => ({
+           colour: UU,
+           index: pU
+         }))).sort(((UU, pU) => UU.colour.order - pU.colour.order));
+       return (0, jU.jsxs)(Dp.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "CharCustomisationPiecePanel",
+         children: [(0, jU.jsx)(IU.d, {
+           className: "CharCustomisationPiecePanelIcon",
+           name: AU.Q[aU]
+         }), (0, jU.jsx)("div", {
+           className: "CharCustomisationPiecePanelColours",
+           children: HU.map((UU => {
```

#### 21. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L874-L879` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L527-L528) · [Before (L874-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L874-L879)

```diff
-               loot: {
-                 item: ED,
-                 amount: cD,
-                 enchantAtLevel: mD
-               },
-               probability: kD
+               colour: pU,
+               index: aU
```

#### 22. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L881-L887` → after: `L530-L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L530-L535) · [Before (L881-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L881-L887)

```diff
-             const TD = void 0 === mD ? ED : aD("seasonPassCurrencies:smpLotteryEnchantedItem", {
-               item: ED
-             });
-             return {
-               name: 1 === cD ? TD : aD("seasonPassCurrencies:smpLotteryItemAmount", {
-                 item: TD,
-                 amount: cD
+             return (0, jU.jsx)("button", {
+               type: "button",
+               "data-pad-focusable": !0,
+               "aria-label": `${aU+1}`,
+               className: sU()("CosmeticColorOption", {
+                 CosmeticColorOptionSelected: dU === aU.toString()
```

#### 23. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L889-L890` → after: `L537-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L537-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L537-L543) · [Before (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L889-L890)

```diff
-               probability: kD
-             }
+               style: {
+                 backgroundColor: `rgb(${pU.rbg.join(",")})`
+               },
+               onClick: () => {
+                 XU(aU)
+               }
+             }, pU.rbg.join())
```

#### 24. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L892-L896` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L545) · [Before (L892-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L892-L896)

```diff
-         }
-       }))), [ED, aD]);
-       return (0, RD.jsx)(xD, {
-         note: aD("seasonPassCurrencies:smpLotteryOddsNote"),
-         groups: mD
+         })]
```

#### 25. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L899-L907` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L548-L549) · [Before (L899-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L899-L907)

```diff
-     var fD = aD(6001),
-       lD = aD(2852),
-       hD = aD(2255),
-       YD = aD(4904),
-       UD = aD(2012),
-       pD = aD(7418),
-       gD = aD(39753),
-       ZD = aD(5362),
-       OD = aD(4711);
+     var Ap = aU(46355),
+       np = aU(7609);
```

#### 26. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L911` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L553) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L911)

```diff
-         reward: ED
+         name: pU
```

#### 27. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L915-L935` → after: `L557-L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L557-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L557-L572) · [Before (L915-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L915-L935)

```diff
-       } = (0, sD.H)(), {
-         userContext: cD
-       } = (0, bD.d)(), mD = (0, OD.b)(), kD = cD.getOwnedCosmeticPacks(), TD = (0, uD.y)(ED);
-       if ("cosmetic" !== ED.kind || null === ED.pack || !kD.includes(ED.pack) || null === TD) return null;
-       const vD = function(DD, ED, aD) {
-         if (0 === Object.keys(aD.cosmetics).length) return null === aD.emote ? null : (0, ZD.v)(DD).includes(aD.emote) ? [] : [
-           ["emote", (0, ZD.g)(DD, aD.emote)]
-         ];
-         return (0, ZD.s)(DD, aD.cosmetics, ED)
-       }(cD, kD, TD);
-       if (null === vD) return null;
-       const nD = 0 === vD.length;
-       return (0, RD.jsxs)(UD.h, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: nD,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, nU.J)(), {
+         clientEscMenuOptions: EU
+       } = (0, WU.o)(["clientEscMenuOptions"]), cU = EU.ownCosmeticsInFirstPerson;
+       return (0, jU.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [aU("general:showInFirstPerson"), (0, jU.jsx)(np.b, {
+           checked: (0, Ap.d)(cU, pU),
+           onChange: UU => {
+             WU.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...cU,
+                 [pU]: UU.target.checked
+               }
+             })
+           }
+         })]
```

#### 28. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L938-L940` → after: `L575-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L575-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L575-L595) · [Before (L938-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L938-L940)

```diff
-     var DE = aD(40237),
-       EE = aD(40245),
-       aE = aD(6008);
+     var Kp = aU(5847),
+       Vp = aU(4937);
+     const bp = {
+       skin: "homePage:getTriedOnSkin",
+       hat: "homePage:getTriedOnHat",
+       head: "homePage:getTriedOnHead",
+       eyebrows: "homePage:getTriedOnEyebrows",
+       eyes: "homePage:getTriedOnEyes",
+       back: "homePage:getTriedOnBack",
+       body: "homePage:getTriedOnBody",
+       legs: "homePage:getTriedOnLegs",
+       shoes: "homePage:getTriedOnShoes",
+       cape: "homePage:getTriedOnCape",
+       nameColour: "homePage:getTriedOnNameColour",
+       profileEffect: "homePage:getTriedOnProfileEffect",
+       emote: "homePage:getTriedOnEmote",
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L944-L954` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L599-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L599-L602) · [Before (L944-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L944-L954)

```diff
-         reward: ED,
-         rewardKey: aD,
-         tileState: mD,
-         claiming: kD,
-         hasHyperRank: TD,
-         skipPrice: vD,
-         confirmedSkipPrice: nD,
-         boostChoice: ID,
-         onClaim: uD,
-         closePreview: yD,
-         reopenPreview: SD
+         get: {
+           kind: pU,
+           pack: aU
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L957-L1037` → after: `L605-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L605-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L605-L616) · [Before (L957-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L957-L1037)

```diff
-         t: CD,
-         selectedLanguage: jD
-       } = (0, sD.H)(), VD = (0, lD.usePurchasesAllowed)(), [eD, bD] = (0, cD.useState)(!1), [WD, MD] = (0, cD.useState)(null), AD = (0, cD.useRef)(!1), PD = (0, cD.useRef)(!0), ND = (0, cD.useRef)(aD);
-       ND.current = aD;
-       const {
-         tier: GD
-       } = aD, tD = (0, aE.b)(ED);
-       (0, cD.useEffect)((() => (PD.current = !0, () => {
-         PD.current = !1
-       })), []), (0, cD.useEffect)((() => {
-         null === nD || AD.current || (AD.current = !0, bD(!0), (0, DE.h)(GD, nD).then((DD => {
-           PD.current ? (bD(!1), MD(DD)) : null !== DD && hD.h.showMessage({
-             translationKey: DD
-           })
-         })))
-       }), [nD, GD]);
- ... (65 more removed lines; see GitHub link above)
+         t: EU
+       } = (0, nU.J)();
+       return (0, jU.jsxs)(TU.J, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, Kp.g)(aU, "triedOnGet")
+         },
+         children: [(0, jU.jsx)(IU.d, {
+           name: "store"
+         }), "characters" === pU ? EU("homePage:getPack", {
+           name: (0, Vp.h)(aU)
+         }) : EU(bp[pU])]
```

#### 31. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1040-L1042` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L619) · [Before (L1040-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1040-L1042)

```diff
-     var mE = aD(5351),
-       kE = aD(5707);
-     let TE = null;
+     var rp = aU(5489);
```

#### 32. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1045-L1049` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L622-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L622-L624) · [Before (L1045-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1045-L1049)

```diff
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       nE((0, RD.jsx)(uE, {
-         reward: DD,
-         rewardKey: ED,
-         confirmedSkipPrice: aD
+       return Object.entries(pU).some((pU => {
+         let [aU, EU] = pU;
+         return (0, rp.d)(UU, aU, EU)
```

#### 33. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1054-L1064` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L629-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L629-L635) · [Before (L1054-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1054-L1064)

```diff
-       const ED = ID.NotificationProvider.showCustomPopup({
-         body: DD
-       });
-       TE = ED, ED.getResult().finally((() => {
-         TE === ED && (TE = null)
-       }))
-     }
- 
-     function sE() {
-       var DD;
-       null === (DD = TE) || void 0 === DD || DD.tearDownNotification()
+       let {
+         locked: pU,
+         children: aU
+       } = UU;
+       return pU ? (0, jU.jsx)(Wp, {
+         children: aU
+       }) : aU
```

#### 34. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1077-L1079` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L641) · [Before (L1077-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1077-L1079)

```diff
-         reward: aD,
-         rewardKey: mD,
-         confirmedSkipPrice: vD
+         children: aU
```

#### 35. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1082-L1084` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L644-L645) · [Before (L1082-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1082-L1084)

```diff
-         t: nD,
-         selectedLanguage: ID
-       } = (0, sD.H)(), {
+         t: EU
+       } = (0, nU.J)(), {
```

#### 36. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1086-L1096` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L647-L650) · [Before (L1086-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1086-L1096)

```diff
-       } = (0, bD.d)(), WD = (0, SD.n)("listen"), MD = "loaded" === WD.status ? WD.view : null, AD = (0, uD.F)(aD), PD = (0, cD.useMemo)((() => null === AD ? (0, uD.y)(aD) : null), [aD, AD]), {
-         tier: ND,
-         track: GD
-       } = mD, tD = null !== MD && ND === MD.config.tierCount, KD = null !== (ED = null === MD || void 0 === MD ? void 0 : MD.tileState(mD)) && void 0 !== ED ? ED : null, HD = (0, CD.h)((0, uD.t)(aD)), QD = (0, mE.A)(), rD = (0, cD.useMemo)((() => (0, uD.x)(aD)), [aD]), [qD, BD] = … [truncated]
-         bonuses: oD,
-         loading: LD
-       } = (0, kE.d)(null !== XD), xD = null === XD ? void 0 : oD.get(XD), lD = (null === xD || void 0 === xD ? void 0 : xD.track) === GD ? "held" : KD;
-       return (0, RD.jsxs)("div", {
-         className: kD()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${GD}`, {
-           SeasonPassRewardPreviewFinal: tD,
-           SeasonPassRewardPreviewLottery: null !== rD
+       } = (0, XU.d)(), dU = null !== (pU = cU.dailyDrop) && void 0 !== pU && pU.hidden ? EU("dailyDrop:lockedFromHidden") : EU("dailyDrop:lockedFrom");
+       return (0, jU.jsx)(sp.g, {
+         tooltipInner: (0, jU.jsx)(jU.Fragment, {
+           children: dU
```

#### 37. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1098-L1167` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L652) · [Before (L1098-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1098-L1167)

```diff
-         children: [(0, RD.jsx)(jD.e, {
-           children: (0, uD.q)(aD, nD, ID.code)
-         }), (0, RD.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, RD.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: nD("seasonPass:previewTier", {
-               tier: ND
-             })
-           }), (0, RD.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === GD ? (0, RD.jsx)(wD.e, {}) : (0, RD.jsx)(FD.e, {
-               name: "star"
-             }), nD("hyper" === GD ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), tD && (0, RD.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (54 more removed lines; see GitHub link above)
+         children: aU
```

#### 38. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1170-L1171` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L655-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L655-L657) · [Before (L1170-L1171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1170-L1171)

```diff
- 
-     function yE(DD, ED, aD, cD, mD) {
+     var qp = aU(40312);
+     const lp = (0, EU.memo)((function(UU) {
+       var pU, aU, HU, uU, YU, NU;
```

#### 39. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1173-L1174` → after: `L659-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L659-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L659-L661) · [Before (L1173-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1173-L1174)

```diff
-         tier: kD,
-         track: TD
+         sections: LU,
+         jump: GU,
+         onSectionShown: SU
```

#### 40. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1176-L1191` → after: `L663-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L663-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L663-L692) · [Before (L1176-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1176-L1191)

```diff
-       const vD = "hyper" === TD && !ED.state.hasHyperRank;
-       switch (cD) {
-         case "held":
-           return "superGemBonus" === mD.kind ? DD("superGemBonuses:previewHeld", {
-             bonus: mD.bonusGems.toLocaleString()
-           }) : DD("seasonPass:claimed");
-         case "claimed":
-           return DD("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === mD.kind ? DD("superGemBonuses:previewClaimable") : DD("seasonPass:previewClaimable");
-         case "needsHyper":
-           return DD("seasonPass:previewNeedsHyper");
-         default:
-           return (0, yD.q)(ED) ? DD(vD ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: kD
-           }) : DD("seasonPass:seasonOver")
+       const {
+         t: QU
+       } = (0, nU.J)(), {
+         userContext: tU,
+         isUserContextUpdating: JU
+       } = (0, XU.d)(), oU = (0, cU.e)(), {
+         gameState: Up
+       } = (0, WU.o)(["gameState"]), pp = (0, qp.k)(tU), [Ep, dp] = (0, EU.useState)(null !== (pU = null === pp || void 0 === pp ? void 0 : pp.triedOn) && void 0 !== pU ? pU : {}), [Hp, sp] = (0, EU.useState)(null !== (aU = null === pp || void 0 === pp ? void 0 : pp.colourIdx) &&  … [truncated]
+         previewEmote: Kp,
+         triggerEmote: Vp
+       } = (0, CU.f)(), bp = (0, EU.useRef)(hU.o.reduce(((UU, pU) => (UU[pU] = (0, VU.b)(pU), UU)), {})), Wp = (0, EU.useRef)(!1), lp = (0, EU.useRef)(null), {
+         listRef: Rp,
+         listProps: Fp,
+         isSectionDrawn: Pp,
+         sectionRef: Ip,
+         scrollTop: Zp
+ ... (14 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1195-L1198` → after: `L695-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L695-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L695-L709) · [Before (L1195-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1195-L1198)

```diff
-     function SE(DD) {
-       return void 0 !== DD && !((ED = DD).endsWith("_none") || ED === nD.h);
-       var ED
-     }
+       function Lp(UU, pU, aU) {
+         var EU;
+         bp.current = {
+           ...bp.current,
+           [UU]: pU
+         }, oU(), aU && (0, mU.b)(tU, [
+           [UU, pU]
+         ]);
+         const cU = (0, MU.g)(pU),
+           XU = OU(UU, pU);
+         cU && null !== XU && sp((UU => ({
+           ...UU,
+           [XU]: parseInt(cU[1])
+         }))), null !== (EU = lp.current) && void 0 !== EU && EU.isReady() && lp.current.updateCosmetic(UU, pU)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1200-L1229` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L711-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L711-L713) · [Before (L1200-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1200-L1229)

```diff
-     function CE(DD) {
-       let {
-         outfit: ED,
-         fallback: aD
-       } = DD;
-       const {
-         userContext: mD
-       } = (0, bD.d)(), kD = (0, cD.useRef)(null), {
-         previewEmote: TD,
-         playEmote: nD
-       } = (0, WD.i)(), [sD, ID] = (0, cD.useState)(!1), uD = ED.emote, yD = SE(ED.cosmetics.cape) || SE(ED.cosmetics.back) ? vD.d.showcase.yaw : null;
-       return sD && void 0 !== aD ? aD : (0, RD.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, RD.jsx)(VD.d, {
-           ref: kD,
-           framing: "showcase",
- ... (14 more removed lines; see GitHub link above)
+       function Gp(UU) {
+         (0, bU.e)(UU, Ep) ? dp({}): dp({
+           ...UU
```

#### 43. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1231-L1247` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L715) · [Before (L1231-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1231-L1247)

```diff
-       })
-     }
-   },
-   40237: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => yD,
-       h: () => SD
-     });
-     aD(6159);
-     var cD = aD(70),
-       mD = aD(2040),
-       kD = aD(5435),
-       TD = aD(5972),
-       vD = aD(5288),
-       nD = aD(5518),
-       sD = aD(6001),
- ... (1 more removed lines; see GitHub link above)
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1249-L1257` → after: `L717-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L717-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L717-L724) · [Before (L1249-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1249-L1257)

```diff
-     function uD(DD) {
-       let {
-         cancel: ED
-       } = DD;
-       const aD = null === (0, vD.h)();
-       return (0, cD.useEffect)((() => {
-         aD && ED()
-       }), [aD]), null
-     }
+       function Sp(UU) {
+         dp((pU => {
+           const aU = {
+             ...pU
+           };
+           return delete aU[UU], aU
+         }))
+       }
```

#### 45. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1259-L1264` → after: `L726-L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L726-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L726-L871) · [Before (L1259-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1259-L1264)

```diff
-     function yD(DD, ED, aD, cD, mD) {
-       return (0, nD.j)(DD("seasonPass:skipTitle"), (mD => (0, ID.jsxs)(ID.Fragment, {
-         children: [(0, ID.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, ID.jsx)(sD.c, {
-             reward: aD
+       function ip(UU) {
+         Object.keys(Ep).length > 0 && dp({});
+         const pU = (0, wU.m)(UU, bp.current, jp, Qp);
+         for (const [aU, EU] of pU) Lp(aU, EU, !1);
+         pU.length > 0 && (0, mU.b)(tU, pU)
+       }(0, rU.b)("cosmeticsUpdated", (UU => {
+         let pU = !1;
+         for (const {
+             local: aU,
+             rX: EU,
+             TX: cU
+           }
+           of UU) {
+           if (!aU) return;
+           pU = !0, Wp.current || Lp(EU, cU, !1), oU()
+         }
+ ... (130 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1266-L1275` → after: `L873-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L873-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L873-L1040) · [Before (L1266-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1266-L1275)

```diff
-         }), (0, ID.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, ID.jsx)("b", {
-             children: DD("seasonPass:skipCardTitle", {
-               tier: cD
-             })
-           }), (0, ID.jsx)("span", {
-             children: DD("seasonPass:skipCardDetail", {
-               reward: (0, TD.q)(aD, DD, ED)
-             })
+         }, pU)
+       }
+ 
+       function Ha(UU) {
+         return (0, jU.jsxs)(jU.Fragment, {
+           children: [("cape" === UU || "nameColour" === UU) && !(0, vU.d)(kp) && (0, jU.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, jU.jsx)(fU.h, {}), QU((0, fU.q)(Date.now()).unlockWithKey), Jp && (0, jU.jsx)(TU.j, {
+               onClick: () => {
+                 kU()
+               },
+               children: QU("general:getItNow")
+             })]
+           }), "characters" === UU && (0, jU.jsxs)(jU.Fragment, {
+             children: [!1, (0, jU.jsx)(eU, {
+               wornOutfit: (0, bU.p)(bp.current),
+ ... (152 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1277-L1288` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1042-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1042-L1044) · [Before (L1277-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1277-L1288)

```diff
-         }), (0, ID.jsx)(uD, {
-           cancel: mD
-         })]
-       })), mD, "seasonPassSkip")
-     }
-     async function SD(DD, ED) {
-       const aD = await vD.e.skipToTier(DD, ED);
-       return kD.premiumCurrencyWalletStore.refresh(), null === aD && (0, mD.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${DD}:${ED}`
-       }), aD
-     }
+         })
+       })
+     }))
```

#### 48. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1290` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1046) · [Before (L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1290)

```diff
-   39753: (DD, ED, aD) => {
+   40021: (UU, pU, aU) => {
```

#### 49. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1292-L1293` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1048-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1048-L1049) · [Before (L1292-L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1292-L1293)

```diff
-       d: () => vD,
-       f: () => TD
+       b: () => HU,
+       c: () => dU
```

#### 50. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1295-L1296` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1051-L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1051-L1052) · [Before (L1295-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1295-L1296)

```diff
-     var cD = aD(2772),
-       mD = aD(2062);
+     var EU = aU(2760),
+       cU = aU(2056);
```

#### 51. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1319-L1320` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1075-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1075-L1076) · [Before (L1319-L1320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1319-L1320)

```diff
-             La: ED,
-             xa: aD
+             rX: pU,
+             TX: aU
```

#### 52. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1326` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1082) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1326)

```diff
-             La: mD
+             rX: cU
```

#### 53. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1331` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1087) · [Before (L1331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1331)

```diff
-                 La: cD
+                 rX: EU
```

#### 54. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1337` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1093) · [Before (L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1337)

```diff
-         const TD = mD.b.updateCosmetics(DD, ED).then((() => (cD(!0), !0)), (DD => (console.error("Failed to update cosmetics", DD), cD(!1), !1))),
+         const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
```

#### 55. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1374-L1375` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1130-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1130-L1131) · [Before (L1374-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1374-L1375)

```diff
-           La: aD,
-           xa: mD
+           rX: aU,
+           TX: cU
```

#### 56. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1379` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/282.js#L1135) · [Before (L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/282.js#L1379)

```diff
-   40067: (DD, ED, aD) => {
+   40312: (UU, pU, aU) => {
```
