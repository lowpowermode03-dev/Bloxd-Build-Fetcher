# Changed — Bundle Modifications Report (Part 024 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `24 / 210` (**373** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (1210 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 530. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7345-L7355` → after: `L7517-L7529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7517-L7529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7517-L7529) · [Before (L7345-L7355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7345-L7355)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != WD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != WD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == WD(ED) ? ED : ED + ""
+       var pU = zU(UU, "string");
+       return "symbol" == TU(pU) ? pU : pU + ""
+     }
+ 
+     function zU(UU, pU) {
+       if ("object" != TU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != TU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 531. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7359-L7361` → after: `L7533-L7534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7533-L7534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7533-L7534) · [Before (L7359-L7361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7359-L7361)

```diff
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), MD(this, ED, arguments)
+         return fU(this, pU), UU = this, EU = arguments, aU = FU(aU = pU), qU(UU, RU() ? Reflect.construct(aU, EU || [], FU(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 532. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7363-L7374` → after: `L7536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7536) · [Before (L7363-L7374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7363-L7374)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && ND(DD, ED)
-       }(ED, DD), aD = ED, (cD = [{
+       return PU(pU, UU), aU = pU, (EU = [{
```

#### 533. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7390-L7397` → after: `L7552-L7559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7552-L7559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7552-L7559) · [Before (L7390-L7397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7390-L7397)

```diff
-     var HD = aD(10180),
-       QD = aD(10017),
-       rD = aD(10090),
-       qD = aD(8966),
-       BD = aD(9943),
-       JD = aD(9278),
-       RD = aD(9839),
-       XD = aD(10101),
+     var uU = aU(10273),
+       YU = aU(10120),
+       NU = aU(10188),
+       LU = aU(9051),
+       GU = aU(10046),
+       SU = aU(9336),
+       iU = aU(9958),
+       jU = aU(10207),
```

#### 534. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7412-L7420` → after: `L7574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7574) · [Before (L7412-L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7412-L7420)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = JU(UU, pU);
```

#### 535. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7433` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7597) · [Before (L7433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7433)

```diff
-         option: vD.createElement(RD.d, LD({
+         option: HU.createElement(iU.c, QU({
```

#### 536. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7493-L7502` → after: `L7661-L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7661-L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7661-L7669) · [Before (L7493-L7502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7493-L7502)

```diff
-     function UD(DD, ED, aD) {
-       return ED = gD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === zD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, pD() ? Reflect.construct(ED, aD || [], gD(DD).constructor) : ED.apply(DD, aD))
+     function Up(UU, pU) {
+       if (pU && ("object" === kU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return pp(UU)
+     }
+ 
+     function pp(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 537. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7536-L7546` → after: `L7716-L7728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7716-L7728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7716-L7728) · [Before (L7536-L7546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7536-L7546)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != zD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != zD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == zD(ED) ? ED : ED + ""
+       var pU = sp(UU, "string");
+       return "symbol" == kU(pU) ? pU : pU + ""
+     }
+ 
+     function sp(UU, pU) {
+       if ("object" != kU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != kU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 538. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7550-L7553` → after: `L7732-L7733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7732-L7733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7732-L7733) · [Before (L7550-L7553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7550-L7553)

```diff
-         var DD;
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED);
+         var UU, aU, EU, cU;
+         wU(this, pU);
```

#### 539. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7555` → after: `L7735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7735) · [Before (L7555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7555)

```diff
-         return OD(DD = UD(this, ED, [].concat(cD)), "state", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = Ep(EU), dp(UU = Up(aU, ap() ? Reflect.construct(EU, cU || [], Ep(aU).constructor) : EU.apply(aU, cU)), "state", {
```

#### 540. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7565` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7745) · [Before (L7565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7565)

```diff
-         })), OD(DD, "id", (0, qD.O)("recharts-scatter-")), DD
+         })), dp(UU, "id", (0, LU.G)("recharts-scatter-")), UU
```

#### 541. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7567-L7578` → after: `L7747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7747) · [Before (L7567-L7578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7567-L7578)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && ZD(DD, ED)
-       }(ED, DD), aD = ED, cD = [{
+       return cp(pU, UU), aU = pU, EU = [{
```

#### 542. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7586` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7755) · [Before (L7586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7586)

```diff
-             TD = (0, eD.e)(this.props, !1);
+             dU = (0, CU.c)(this.props, !1);
```

#### 543. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7589` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7758) · [Before (L7589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7589)

```diff
-               sD = nD ? mD : cD,
+               hU = sU ? cU : EU,
```

#### 544. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7591` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7760) · [Before (L7591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7591)

```diff
-             return vD.createElement(jD.b, fD({
+             return HU.createElement(VU.e, oU({
```

#### 545. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7594` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7763) · [Before (L7594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7594)

```diff
-             }, (0, JD.p)(ED.props, DD, aD), {
+             }, (0, SU.r)(pU.props, UU, aU), {
```

#### 546. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7615-L7616` → after: `L7784-L7785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7784-L7785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7784-L7785) · [Before (L7615-L7616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7615-L7616)

```diff
-           return vD.createElement(nD.b, {
-             Fy: mD,
+           return HU.createElement(sU.c, {
+             nA: cU,
```

#### 547. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7634-L7636` → after: `L7803-L7805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7803-L7805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7803-L7805) · [Before (L7634-L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7634-L7636)

```diff
-                   var mD = (0, qD.y)(aD.cx, DD.cx),
-                     kD = (0, qD.y)(aD.cy, DD.cy),
-                     TD = (0, qD.y)(aD.size, DD.size);
+                   var cU = (0, LU.s)(aU.cx, UU.cx),
+                     XU = (0, LU.s)(aU.cy, UU.cy),
+                     dU = (0, LU.s)(aU.size, UU.size);
```

#### 548. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7643` → after: `L7812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7812) · [Before (L7643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7643)

```diff
-                 var vD = (0, qD.y)(0, DD.size);
+                 var HU = (0, LU.s)(0, UU.size);
```

#### 549. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7648` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7817) · [Before (L7648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7648)

```diff
-             return vD.createElement(jD.b, null, DD.renderSymbolsStatically(mD))
+             return HU.createElement(VU.e, null, UU.renderSymbolsStatically(cU))
```

#### 550. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7669` → after: `L7838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7838) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7669)

```diff
-             kD = (0, eD.f)(mD, QD.c);
+             XU = (0, CU.g)(cU, YU.e);
```

#### 551. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7685` → after: `L7854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7854) · [Before (L7685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7685)

```diff
-                   errorVal: (0, BD.X)(DD, ED)
+                   errorVal: (0, GU.jb)(UU, pU)
```

#### 552. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7699-L7700` → after: `L7868-L7869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7868-L7869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7868-L7869) · [Before (L7699-L7700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7699-L7700)

```diff
-             nD = (0, eD.e)(this.props, !1),
-             sD = (0, eD.e)(mD, !1);
+             sU = (0, CU.c)(this.props, !1),
+             hU = (0, CU.c)(cU, !1);
```

#### 553. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7708` → after: `L7877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7877) · [Before (L7708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7708)

```diff
-             var ID = (0, qD.n)(cD),
+             var DU = (0, LU.m)(EU),
```

#### 554. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7732` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7901) · [Before (L7732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7732)

```diff
-           })), vD.createElement(jD.b, {
+           })), HU.createElement(VU.e, {
```

#### 555. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7760` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7929) · [Before (L7760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7760)

```diff
-           return vD.createElement(jD.b, {
+           return HU.createElement(VU.e, {
```

#### 556. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7766-L7770` → after: `L7935-L7939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7935-L7939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7935-L7939) · [Before (L7766-L7770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7766-L7770)

```diff
-             x: WD ? nD : nD - uD / 2,
-             y: wD ? sD : sD - yD / 2,
-             width: WD ? uD : 2 * uD,
-             height: wD ? yD : 2 * yD
-           }))) : null, cD && this.renderLine(), this.renderErrorBar(), vD.createElement(jD.b, {
+             x: TU ? sU : sU - vU / 2,
+             y: fU ? hU : hU - AU / 2,
+             width: TU ? vU : 2 * vU,
+             height: fU ? AU : 2 * AU
+           }))) : null, EU && this.renderLine(), this.renderErrorBar(), HU.createElement(VU.e, {
```

#### 557. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7772` → after: `L7941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7941) · [Before (L7772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7772)

```diff
-           }, this.renderSymbols()), (!CD || eD) && VD.e.renderCallByParent(this.props, aD))
+           }, this.renderSymbols()), (!MU || CU) && bU.b.renderCallByParent(this.props, aU))
```

#### 558. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7800` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7969) · [Before (L7800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7800)

```diff
-       isAnimationActive: !bD.e.isSsr,
+       isAnimationActive: !rU.b.isSsr,
```

#### 559. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7814` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7983) · [Before (L7814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7814)

```diff
-         uD = (0, eD.f)(mD.props.children, rD.e),
+         vU = (0, CU.g)(cU.props.children, NU.c),
```

#### 560. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7823-L7825` → after: `L7992-L7994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R7992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L7992-L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L7992-L7994) · [Before (L7823-L7825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7823-L7825)

```diff
-           var nD = (0, BD.X)(DD, yD),
-             FD = (0, BD.X)(DD, SD),
-             eD = !ID()(CD) && (0, BD.X)(DD, CD) || "-",
+           var sU = (0, GU.jb)(UU, AU),
+             KU = (0, GU.jb)(UU, nU),
+             CU = !DU()(MU) && (0, GU.jb)(UU, MU) || "-",
```

#### 561. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7895-L7898` → after: `L8064-L8067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8064-L8067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8064-L8067) · [Before (L7895-L7898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7895-L7898)

```diff
-     var EE = aD(10193),
-       aE = aD(10209),
-       cE = aD(10046),
-       mE = (0, cD.b)({
+     var Dp = aU(10284),
+       vp = aU(10298),
+       Ap = aU(10160),
+       np = (0, EU.d)({
```

#### 562. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7900` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8069) · [Before (L7900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7900)

```diff
-         GraphicalChild: [TD.d, mD.e, kD.b, DE],
+         GraphicalChild: [dU.d, cU.c, XU.e, hp],
```

#### 563. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7903` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8072) · [Before (L7903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7903)

```diff
-           AxisComp: EE.b
+           AxisComp: Dp.c
```

#### 564. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7906` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8075) · [Before (L7906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7906)

```diff
-           AxisComp: aE.e
+           AxisComp: vp.b
```

#### 565. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7911` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8080) · [Before (L7911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7911)

```diff
-         formatAxisMap: cE.e
+         formatAxisMap: Ap.d
```

#### 566. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7914` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8083) · [Before (L7914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7914)

```diff
-   9289: (DD, ED, aD) => {
+   9344: (UU, pU, aU) => {
```

#### 567. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7916` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8085) · [Before (L7916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7916)

```diff
-       b: () => La
+       d: () => LE
```

#### 568. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7918-L7919` → after: `L8087-L8088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8087-L8088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8087-L8088) · [Before (L7918-L7919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7918-L7919)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 569. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7921` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8090) · [Before (L7921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7921)

```diff
-       TD = aD(9091),
+       dU = aU(9141),
```

#### 570. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7923` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8092) · [Before (L7923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7923)

```diff
-       nD = aD(9293),
+       sU = aU(9348),
```

#### 571. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7925` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8094) · [Before (L7925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7925)

```diff
-       ID = aD(9003),
+       DU = aU(9075),
```

#### 572. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7927` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8096) · [Before (L7927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7927)

```diff
-       yD = aD(9339),
+       AU = aU(9388),
```

#### 573. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7929` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8098) · [Before (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7929)

```diff
-       CD = aD(8872),
+       MU = aU(8969),
```

#### 574. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7931-L7939` → after: `L8100-L8104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8100-L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8100-L8104) · [Before (L7931-L7939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7931-L7939)

```diff
-       jD = aD(8868),
-       VD = aD(9763),
-       eD = aD(9767),
-       bD = aD(9772),
-       WD = aD(9777),
-       wD = aD(9833),
-       MD = aD(9906),
-       AD = aD(9914),
-       PD = aD(9258),
+       VU = aU(8964),
+       bU = aU(9860),
+       CU = aU(9862),
+       rU = aU(9868),
+       TU = aU(9877),
```

#### 575. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7941-L7943` → after: `L8106-L8112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8106-L8112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8106-L8112) · [Before (L7941-L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7941-L7943)

```diff
-       GD = aD(9926),
-       tD = aD(9943),
-       KD = aD(8966);
+       WU = aU(10016),
+       qU = aU(10024),
+       lU = aU(9306),
+       RU = aU(10052),
+       FU = aU(10036),
+       PU = aU(10046),
+       IU = aU(9051);
```

#### 576. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7977-L7989` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8146) · [Before (L7977-L7989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7977-L7989)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != HD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != HD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == HD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = uU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 577. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L7996` → after: `L8153-L8179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8153-L8179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8153-L8179) · [Before (L7996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L7996)

```diff
-     var BD = ["Webkit", "Moz", "O", "ms"];
+ 
+     function uU(UU) {
+       var pU = YU(UU, "string");
+       return "symbol" == ZU(pU) ? pU : pU + ""
+     }
+ 
+     function YU(UU, pU) {
+       if ("object" != ZU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != ZU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ ... (11 more added lines; see GitHub link above)
```

#### 578. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8046-L8055` → after: `L8233-L8241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8233-L8241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8233-L8241) · [Before (L8046-L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8046-L8055)

```diff
-     function xD(DD, ED, aD) {
-       return ED = zD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === JD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, iD() ? Reflect.construct(ED, aD || [], zD(DD).constructor) : ED.apply(DD, aD))
+     function tU(UU, pU) {
+       if (pU && ("object" === GU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return JU(UU)
+     }
+ 
+     function JU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 579. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8089-L8099` → after: `L8288-L8300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8288-L8300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8288-L8300) · [Before (L8089-L8099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8089-L8099)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != JD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != JD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == JD(ED) ? ED : ED + ""
+       var pU = OU(UU, "string");
+       return "symbol" == GU(pU) ? pU : pU + ""
+     }
+ 
+     function OU(UU, pU) {
+       if ("object" != GU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != GU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 580. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8106-L8109` → after: `L8331-L8332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8331-L8332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8331-L8332) · [Before (L8106-L8109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8106-L8109)

```diff
-           var aD;
-           return function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, ED), lD(aD = xD(this, ED, [DD]), "handleDrag", (function(DD) {
+           var aU, EU, cU, XU;
+           return eU(this, pU), EU = this, XU = [UU], cU = kU(cU = pU), mU(aU = tU(EU, yU() ? Reflect.construct(cU, XU || [], kU(EU).constructor) : cU.apply(EU, XU)), "handleDrag", (function(UU) {
```

#### 581. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8149-L8160` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8372) · [Before (L8149-L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8149-L8160)

```diff
-         return function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           DD.prototype = Object.create(ED && ED.prototype, {
-             constructor: {
-               value: DD,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), ED && fD(DD, ED)
-         }(ED, DD), aD = ED, mD = [{
+         return oU(pU, UU), aU = pU, cU = [{
```

#### 582. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8180` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8392) · [Before (L8180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8180)

```diff
-               endIndex: uD === vD ? vD : uD - uD % TD
+               endIndex: vU === HU ? HU : vU - vU % dU
```

#### 583. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8190` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8402) · [Before (L8190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8190)

```diff
-               kD = (0, tD.X)(aD[DD], mD, DD);
+               XU = (0, PU.jb)(aU[UU], cU, UU);
```

#### 584. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8264-L8266` → after: `L8476-L8477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8476-L8477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8476-L8477) · [Before (L8264-L8266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8264-L8266)

```diff
-               eD = jD.endIndex;
-             this.setState(lD(lD({}, cD, TD + FD), "brushMoveStartX", DD.pageX), (function() {
-               uD && function() {
+               CU = VU.endIndex,
+               rU = function() {
```

#### 585. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8269` → after: `L8480-L8482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8480-L8482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8480-L8482) · [Before (L8269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8269)

```diff
-               }() && uD(jD)
+               };
+             this.setState(mU(mU({}, EU, dU + KU), "brushMoveStartX", UU.pageX), (function() {
+               vU && rU() && vU(VU)
```

#### 586. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8350` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8563) · [Before (L8350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8350)

```diff
-               VD = oD(oD({}, (0, PD.e)(this.props, !1)), {}, {
+               bU = jU(jU({}, (0, lU.c)(this.props, !1)), {}, {
```

#### 587. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8357` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8570) · [Before (L8357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8357)

```diff
-             return cD.createElement(bD.b, {
+             return EU.createElement(rU.e, {
```

#### 588. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8430` → after: `L8643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8643) · [Before (L8430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8430)

```diff
-             return cD.createElement(bD.b, {
+             return EU.createElement(rU.e, {
```

#### 589. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8432` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8645) · [Before (L8432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8432)

```diff
-             }, cD.createElement(GD.c, RD({
+             }, EU.createElement(FU.e, SU({
```

#### 590. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8437` → after: `L8650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8650) · [Before (L8437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8437)

```diff
-             }, uD), this.getTextOfTick(ED)), cD.createElement(GD.c, RD({
+             }, vU), this.getTextOfTick(pU)), EU.createElement(FU.e, SU({
```

#### 591. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8463` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8676) · [Before (L8463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8463)

```diff
-             if (!ED || !ED.length || !(0, KD.E)(kD) || !(0, KD.E)(TD) || !(0, KD.E)(vD) || !(0, KD.E)(nD) || vD <= 0 || nD <= 0) return null;
+             if (!pU || !pU.length || !(0, IU.y)(XU) || !(0, IU.y)(dU) || !(0, IU.y)(HU) || !(0, IU.y)(sU) || HU <= 0 || sU <= 0) return null;
```

#### 592. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8466-L8476` → after: `L8679-L8680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8679-L8680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8679-L8680) · [Before (L8466-L8476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8466-L8476)

```diff
-               wD = function(DD, ED) {
-                 if (!DD) return null;
-                 var aD = DD.replace(/(\w)/, (function(DD) {
-                     return DD.toUpperCase()
-                   })),
-                   cD = BD.reduce((function(DD, cD) {
-                     return rD(rD({}, DD), {}, qD({}, cD + aD, ED))
-                   }), {});
-                 return cD[DD] = ED, cD
-               }("userSelect", "none");
-             return cD.createElement(bD.b, {
+               fU = LU("userSelect", "none");
+             return EU.createElement(rU.e, {
```

#### 593. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8536-L8559` → after: `L8740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8740) · [Before (L8536-L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8536-L8559)

```diff
-             }, aD && aD.length ? function(DD) {
-               var ED = DD.data,
-                 aD = DD.startIndex,
-                 cD = DD.endIndex,
-                 mD = DD.x,
-                 kD = DD.width,
-                 TD = DD.travellerWidth;
-               if (!ED || !ED.length) return {};
-               var vD = ED.length,
-                 nD = (0, ND.h)().domain(sD()(0, vD)).range([mD, mD + kD - TD]),
-                 ID = nD.domain().map((function(DD) {
-                   return nD(DD)
-                 }));
-               return {
-                 isTextActive: !1,
-                 isSlideMoving: !1,
- ... (8 more removed lines; see GitHub link above)
+             }, aU && aU.length ? Up({
```

#### 594. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8593` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8774) · [Before (L8593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8593)

```diff
-               DD[mD] > ED ? cD = mD : aD = mD
+               UU[cU] > pU ? EU = cU : aU = cU
```

#### 595. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8595` → after: `L8776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8776) · [Before (L8595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8595)

```diff
-             return ED >= DD[cD] ? cD : aD
+             return pU >= UU[EU] ? EU : aU
```

#### 596. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8617-L8622` → after: `L8798-L8803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8798-L8803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8798-L8803) · [Before (L8617-L8622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8617-L8622)

```diff
-     var pD = aD(9935),
-       gD = aD(10020),
-       ZD = aD(10032),
-       OD = aD(10041),
-       dD = aD(10046),
-       DE = aD(9250);
+     var Ep = aU(10038),
+       cp = aU(10124),
+       Xp = aU(10141),
+       dp = aU(10158),
+       Hp = aU(10160),
+       sp = aU(9297);
```

#### 597. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8672-L8681` → after: `L8857-L8865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8857-L8865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8857-L8865) · [Before (L8672-L8681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8672-L8681)

```diff
-     function TE(DD, ED, aD) {
-       return ED = nE(ED),
-         function(DD, ED) {
-           if (ED && ("object" === aE(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, vE() ? Reflect.construct(ED, aD || [], nE(DD).constructor) : ED.apply(DD, aD))
+     function Kp(UU, pU) {
+       if (pU && ("object" === Dp(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return Vp(UU)
+     }
+ 
+     function Vp(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 598. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8715-L8725` → after: `L8912-L8913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8912-L8913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8912-L8913) · [Before (L8715-L8725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8715-L8725)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != aE(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != aE(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == aE(ED) ? ED : ED + ""
+       var pU = qp(UU, "string");
+       return "symbol" == Dp(pU) ? pU : pU + ""
```

#### 599. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8727-L8731` → after: `L8915-L8922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8915-L8922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8915-L8922) · [Before (L8727-L8731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8727-L8731)

```diff
-     var yE = function(DD) {
-       function ED() {
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), TE(this, ED, arguments)
+ 
+     function qp(UU, pU) {
+       if ("object" != Dp(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Dp(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
```

#### 600. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8733-L8756` → after: `L8924-L8961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8924-L8961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8924-L8961) · [Before (L8733-L8756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8733-L8756)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && sE(DD, ED)
-       }(ED, DD), aD = ED, (mD = [{
-         key: "render",
-         value: function() {
-           var DD = this.props,
-             aD = DD.x,
- ... (8 more removed lines; see GitHub link above)
+       return ("string" === pU ? String : Number)(UU)
+     }
+     var lp = function(UU) {
+         var pU = UU.x,
+           aU = UU.y,
+           EU = UU.xAxis,
+           cU = UU.yAxis,
+           XU = (0, Hp.c)({
+             x: EU.scale,
+             y: cU.scale
+           }),
+           dU = XU.apply({
+             x: pU,
+             y: aU
+           }, {
+             bandAware: !0
+ ... (22 more added lines; see GitHub link above)
```

#### 601. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8759-L8769` → after: `L8964-L8971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8964-L8971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8964-L8971) · [Before (L8759-L8769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8759-L8769)

```diff
-               cD = DD.xAxis,
-               mD = DD.yAxis,
-               kD = (0, dD.d)({
-                 x: cD.scale,
-                 y: mD.scale
-               }),
-               TD = kD.apply({
-                 x: ED,
-                 y: aD
-               }, {
-                 bandAware: !0
+               nU = this.props,
+               MU = nU.shape,
+               KU = nU.className,
+               bU = Ap(Ap({
+                 clipPath: (0, dp.d)(this.props, "hidden") ? "url(#".concat(HU, ")") : void 0
+               }, (0, lU.c)(this.props, !0)), {}, {
+                 cx: vU,
+                 cy: AU
```

#### 602. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8771-L8798` → after: `L8973-L8986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8973-L8986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8973-L8986) · [Before (L8771-L8798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8771-L8798)

```diff
-             return (0, OD.b)(DD, "discard") && !kD.isInRange(TD) ? null : TD
-           }(this.props);
-           if (!ID) return null;
-           var uD = ID.x,
-             yD = ID.y,
-             SD = this.props,
-             CD = SD.shape,
-             FD = SD.className,
-             VD = mE(mE({
-               clipPath: (0, OD.b)(this.props, "hidden") ? "url(#".concat(vD, ")") : void 0
-             }, (0, PD.e)(this.props, !0)), {}, {
-               cx: uD,
-               cy: yD
-             });
-           return cD.createElement(bD.b, {
-             className: (0, jD.d)("recharts-reference-dot", FD)
- ... (12 more removed lines; see GitHub link above)
+             return EU.createElement(rU.e, {
+               className: (0, VU.d)("recharts-reference-dot", KU)
+             }, pU.renderDot(MU, bU), Xp.d.renderCallByParent(this.props, {
+               x: vU - XU,
+               y: AU - XU,
+               width: 2 * XU,
+               height: 2 * XU
+             }))
+           }
+         }]) && Mp(aU.prototype, cU), XU && Mp(aU, XU), Object.defineProperty(aU, "prototype", {
+           writable: !1
+         }), aU;
+         var aU, cU, XU
+       }(EU.Component);
```

#### 603. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8810` → after: `L8998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R8998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L8998) · [Before (L8810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8810)

```diff
-       return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(MD.c, EE({}, ED, {
+       return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, hp({}, pU, {
```

#### 604. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8816` → after: `L9004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9004) · [Before (L8816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8816)

```diff
-     var SE = aD(10128);
+     var Fp = aU(10239);
```

#### 605. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8866-L8875` → after: `L9058-L9066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9058-L9066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9058-L9066) · [Before (L8866-L8875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8866-L8875)

```diff
-     function bE(DD, ED, aD) {
-       return ED = wE(ED),
-         function(DD, ED) {
-           if (ED && ("object" === FE(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, WE() ? Reflect.construct(ED, aD || [], wE(DD).constructor) : ED.apply(DD, aD))
+     function Yp(UU, pU) {
+       if (pU && ("object" === Ip(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return Np(UU)
+     }
+ 
+     function Np(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 606. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8893-L8896` → after: `L9084-L9200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9084-L9200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9084-L9200) · [Before (L8893-L8896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8893-L8896)

```diff
-     function ME(DD, ED) {
-       return ME = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(DD, ED) {
-         return DD.__proto__ = ED, DD
-       }, ME(DD, ED)
+     function Sp(UU, pU) {
+       if ("function" !== typeof pU && null !== pU) throw new TypeError("Super expression must either be null or a function");
+       UU.prototype = Object.create(pU && pU.prototype, {
+         constructor: {
+           value: UU,
+           writable: !0,
+           configurable: !0
+         }
+       }), Object.defineProperty(UU, "prototype", {
+         writable: !1
+       }), pU && ip(UU, pU)
+     }
+ 
+     function ip(UU, pU) {
+       return ip = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(UU, pU) {
+         return UU.__proto__ = pU, UU
+ ... (101 more added lines; see GitHub link above)
```

#### 607. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8899-L8905` → after: `L9203-L9208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9203-L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9203-L9208) · [Before (L8899-L8905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8899-L8905)

```diff
-     function AE(DD, ED, aD) {
-       return (ED = PE(ED)) in DD ? Object.defineProperty(DD, ED, {
-         value: aD,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : DD[ED] = aD, DD
+     function op(UU, pU) {
+       if (UU) {
+         if ("string" === typeof UU) return wp(UU, pU);
+         var aU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? wp(UU, pU) : void 0
+       }
```

#### 608. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L8909-L8919` → after: `L9212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9212) · [Before (L8909-L8919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L8909-L8919)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != FE(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != FE(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == FE(ED) ? ED : ED + ""
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
```

#### 609. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9001-L9014` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9216) · [Before (L9001-L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9001-L9014)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return tE(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
-         if ("string" === typeof DD) return tE(DD, ED);
-         var aD = Object.prototype.toString.call(DD).slice(8, -1);
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return tE(DD, ED)
-       }(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       if (Array.isArray(UU)) return wp(UU)
```

#### 610. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9033` → after: `L9235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9235) · [Before (L9033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9033)

```diff
-       return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(AD.b, CE({}, ED, {
+       return EU.isValidElement(UU) ? EU.cloneElement(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(qU.c, Pp({}, pU, {
```

#### 611. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9038-L9039` → after: `L9240-L9241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9240-L9241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9240-L9241) · [Before (L9038-L9039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9038-L9039)

```diff
-         var kD = (0, PD.f)(DD, SE.e),
-           TD = (0, PD.f)(DD, yE),
+         var XU = (0, lU.g)(UU, Fp.c),
+           dU = (0, lU.g)(UU, Rp),
```

#### 612. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9041` → after: `L9243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9243) · [Before (L9041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9041)

```diff
-           nD = (0, PD.f)(DD, NE),
+           sU = (0, lU.g)(UU, Jp),
```

#### 613. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9046` → after: `L9248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9248) · [Before (L9046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9046)

```diff
-             if (ED.props[sD] === aD && (0, OD.b)(ED.props, "extendDomain") && (0, KD.E)(ED.props[ID])) {
+             if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[DU])) {
```

#### 614. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9055` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9257) · [Before (L9055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9055)

```diff
-             if (ED.props[sD] === aD && (0, OD.b)(ED.props, "extendDomain") && (0, KD.E)(ED.props[yD]) && (0, KD.E)(ED.props[SD])) {
+             if (pU.props[hU] === aU && (0, dp.d)(pU.props, "extendDomain") && (0, IU.y)(pU.props[AU]) && (0, IU.y)(pU.props[nU])) {
```

#### 615. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9064` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9266) · [Before (L9064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9064)

```diff
-           return (0, KD.E)(ED) ? [Math.min(DD[0], ED), Math.max(DD[1], ED)] : DD
+           return (0, IU.y)(pU) ? [Math.min(UU[0], pU), Math.max(UU[1], pU)] : UU
```

#### 616. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9067-L9069` → after: `L9269-L9271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9269-L9271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9269-L9271) · [Before (L9067-L9069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9067-L9069)

```diff
-       HE = aD(10037),
-       QE = aD(9269),
-       rE = aD(35),
+       Ua = aU(10150),
+       pa = aU(9327),
+       aa = aU(37),
```

#### 617. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9072` → after: `L9274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9274) · [Before (L9072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9072)

```diff
-       JE = aD(9278);
+       Xa = aU(9336);
```

#### 618. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9099-L9109` → after: `L9305-L9317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9305-L9317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9305-L9317) · [Before (L9099-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9099-L9109)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != RE(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != RE(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == RE(ED) ? ED : ED + ""
+       var pU = va(UU, "string");
+       return "symbol" == da(pU) ? pU : pU + ""
+     }
+ 
+     function va(UU, pU) {
+       if ("object" != da(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != da(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 619. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9113-L9115` → after: `L9321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9321) · [Before (L9113-L9115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9113-L9115)

```diff
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, DD), oE(this, "activeIndex", 0), oE(this, "coordinateList", []), oE(this, "layout", "horizontal")
+         Ha(this, UU), ha(this, "activeIndex", 0), ha(this, "coordinateList", []), ha(this, "layout", "horizontal")
```

#### 620. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9129` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9335) · [Before (L9129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9129)

```diff
-           this.coordinateList = null !== (ED = null !== cD && void 0 !== cD ? cD : this.coordinateList) && void 0 !== ED ? ED : [], this.container = null !== kD && void 0 !== kD ? kD : this.container, this.layout = null !== vD && void 0 !== vD ? vD : this.layout, this.offset = nu … [truncated]
+           this.coordinateList = null !== (pU = null !== EU && void 0 !== EU ? EU : this.coordinateList) && void 0 !== pU ? pU : [], this.container = null !== XU && void 0 !== XU ? XU : this.container, this.layout = null !== HU && void 0 !== HU ? HU : this.layout, this.offset = nu … [truncated]
```

#### 621. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9179-L9180` → after: `L9385-L9395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9385-L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9385-L9395) · [Before (L9179-L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9179-L9180)

```diff
-     var iE = aD(10101),
-       zE = aD(10180);
+ 
+     function na(UU, pU, aU) {
+       if ("number" === aU && !0 === pU && Array.isArray(UU)) {
+         var EU = null === UU || void 0 === UU ? void 0 : UU[0],
+           cU = null === UU || void 0 === UU ? void 0 : UU[1];
+         if (EU && cU && (0, IU.y)(EU) && (0, IU.y)(cU)) return !0
+       }
+       return !1
+     }
+     var Ma = aU(10207),
+       Ka = aU(10273);
```

#### 622. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9213-L9225` → after: `L9440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9440) · [Before (L9213-L9225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9213-L9225)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != fE(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != fE(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == fE(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = Wa(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 623. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9235-L9243` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9466) · [Before (L9235-L9243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9235-L9243)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = Ra(UU, pU);
```

#### 624. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9267-L9277` → after: `L9500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9500) · [Before (L9267-L9277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9267-L9277)

```diff
-           FD = function(DD) {
-             for (var ED = 1; ED < arguments.length; ED++) {
-               var aD = null != arguments[ED] ? arguments[ED] : {};
-               ED % 2 ? YE(Object(aD), !0).forEach((function(ED) {
-                 UE(DD, ED, aD[ED])
-               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : YE(Object(aD)).forEach((function(ED) {
-                 Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
-               }))
-             }
-             return DD
-           }({
+           KU = Ta({
```

#### 625. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9285` → after: `L9508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9508) · [Before (L9285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9285)

```diff
-         return (0, KD.E)(aD) && (0, KD.E)(kD) && (0, KD.E)(uD) && (0, KD.E)(SD) && (0, KD.E)(vD) && (0, KD.E)(sD) ? cD.createElement("path", hE({}, (0, PD.e)(FD, !0), {
+         return (0, IU.y)(aU) && (0, IU.y)(XU) && (0, IU.y)(vU) && (0, IU.y)(nU) && (0, IU.y)(HU) && (0, IU.y)(hU) ? EU.createElement("path", Ca({}, (0, lU.c)(KU, !0), {
```

#### 626. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9298` → after: `L9533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9533) · [Before (L9298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9298)

```diff
-         points: [(0, HE.f)(ED, aD, cD, mD), (0, HE.f)(ED, aD, cD, kD)],
+         points: [(0, Ua.j)(pU, aU, EU, cU), (0, Ua.j)(pU, aU, EU, XU)],
```

#### 627. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9306` → after: `L9541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9541) · [Before (L9306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9306)

```diff
-     var dE = aD(10123);
+     var xa = aU(10230);
```

#### 628. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9319-L9320` → after: `L9554-L9555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9554-L9555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9554-L9555) · [Before (L9319-L9320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9319-L9320)

```diff
-           yD = (0, HE.f)(vD, nD, sD, uD),
-           SD = (0, HE.f)(vD, nD, ID, uD);
+           AU = (0, Ua.j)(HU, sU, hU, vU),
+           nU = (0, Ua.j)(HU, sU, DU, vU);
```

#### 629. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9364-L9376` → after: `L9599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9599) · [Before (L9364-L9376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9364-L9376)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != Ea(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != Ea(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == Ea(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = La(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 630. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9395` → after: `L9634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9634) · [Before (L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9395)

```diff
-         FD = null !== (ED = kD.props.cursor) && void 0 !== ED ? ED : null === (aD = kD.type.defaultProps) || void 0 === aD ? void 0 : aD.cursor;
+         KU = null !== (pU = XU.props.cursor) && void 0 !== pU ? pU : null === (aU = XU.type.defaultProps) || void 0 === aU ? void 0 : aU.cursor;
```

#### 631. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9399-L9409` → after: `L9638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9638) · [Before (L9399-L9409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9399-L9409)

```diff
-       else if ("BarChart" === CD) mD = function(DD, ED, aD, cD) {
-         var mD = cD / 2;
-         return {
-           stroke: "none",
-           fill: "#ccc",
-           x: "horizontal" === DD ? ED.x - mD : aD.left + .5,
-           y: "horizontal" === DD ? aD.top + .5 : ED.y - mD,
-           width: "horizontal" === DD ? cD : aD.width - 1,
-           height: "horizontal" === DD ? aD.height - 1 : cD
-         }
-       }(SD, nD, ID, yD), VD = AD.b;
+       else if ("BarChart" === MU) cU = Ia(nU, sU, DU, AU), bU = qU.c;
```

#### 632. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9429` → after: `L9658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9658) · [Before (L9429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9429)

```diff
-       }, ID), mD), (0, PD.e)(FD, !1)), {}, {
+       }, DU), cU), (0, lU.c)(KU, !1)), {}, {
```

#### 633. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9436` → after: `L9665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9665) · [Before (L9436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9436)

```diff
-     var Ta = aD(10146),
+     var ia = aU(10254),
```

#### 634. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9459-L9466` → after: `L9688-L9709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9688-L9709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9688-L9709) · [Before (L9459-L9466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9459-L9466)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
+       return oa(UU) || ka(UU, pU) || sE(UU, pU) || ya()
+     }
+ 
+     function ya() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function ka(UU, pU) {
+       var aU = null == UU ? null : "undefined" != typeof Symbol && UU[Symbol.iterator] || UU["@@iterator"];
+       if (null != aU) {
+         var EU, cU, XU, dU, HU = [],
+           sU = !0,
+           hU = !1;
+         try {
+           if (XU = (aU = aU.call(UU)).next, 0 === pU) {
+             if (Object(aU) !== aU) return;
+ ... (6 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9468-L9474` → after: `L9711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9711) · [Before (L9468-L9474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9468-L9474)

```diff
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
+             if (!sU && null != aU.return && (dU = aU.return(), Object(dU) !== dU)) return
```

#### 636. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9476-L9480` → after: `L9713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9713) · [Before (L9476-L9480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9476-L9480)

```diff
-             try {
-               if (!nD && null != aD.return && (TD = aD.return(), Object(TD) !== TD)) return
-             } finally {
-               if (sD) throw mD
-             }
+             if (hU) throw cU
```

#### 637. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9484-L9486` → after: `L9716-L9721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9716-L9721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9716-L9721) · [Before (L9484-L9486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9484-L9486)

```diff
-       }(DD, ED) || ba(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return HU
+       }
+     }
+ 
+     function oa(UU) {
+       if (Array.isArray(UU)) return UU
```

#### 638. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9491-L9499` → after: `L9726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9726) · [Before (L9491-L9499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9491-L9499)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = ma(UU, pU);
```

#### 639. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9514-L9523` → after: `L9755-L9763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9755-L9763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9755-L9763) · [Before (L9514-L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9514-L9523)

```diff
-     function Ca(DD, ED, aD) {
-       return ED = ja(ED),
-         function(DD, ED) {
-           if (ED && ("object" === sa(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, Fa() ? Reflect.construct(ED, aD || [], ja(DD).constructor) : ED.apply(DD, aD))
+     function UE(UU, pU) {
+       if (pU && ("object" === Qa(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return pE(UU)
+     }
+ 
+     function pE(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 640. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9548-L9554` → after: `L9801-L9805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9801-L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9801-L9805) · [Before (L9548-L9554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9548-L9554)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return Wa(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || ba(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return DE(UU) || hE(UU) || sE(UU) || HE()
+     }
+ 
+     function HE() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
```

#### 641. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9604-L9614` → after: `L9863-L9875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9863-L9875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9863-L9875) · [Before (L9604-L9614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9604-L9614)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != sa(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != sa(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == sa(ED) ? ED : ED + ""
+       var pU = VE(UU, "string");
+       return "symbol" == Qa(pU) ? pU : pU + ""
+     }
+ 
+     function VE(UU, pU) {
+       if ("object" != Qa(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Qa(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 642. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9633-L9641` → after: `L9894-L9935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9894-L9935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9894-L9935) · [Before (L9633-L9641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9633-L9641)

```diff
-       var aD = ED.graphicalItems,
-         cD = ED.dataStartIndex,
-         mD = ED.dataEndIndex,
-         kD = (null !== aD && void 0 !== aD ? aD : []).reduce((function(DD, ED) {
-           var aD = ED.props.data;
-           return aD && aD.length ? [].concat(ea(DD), ea(aD)) : DD
-         }), []);
-       return kD.length > 0 ? kD : DD && DD.length && (0, KD.E)(cD) && (0, KD.E)(mD) ? DD.slice(cD, mD + 1) : []
-     };
+         return "horizontal" === pU ? UU.x : "vertical" === pU ? UU.y : "centric" === pU ? UU.angle : UU.radius
+       },
+       WE = function(UU, pU, aU, EU) {
+         var cU = pU.find((function(UU) {
+           return UU && UU.index === aU
+         }));
+         if (cU) {
+           if ("horizontal" === UU) return {
+             x: cU.coordinate,
+             y: EU.y
+           };
+           if ("vertical" === UU) return {
+             x: EU.x,
+             y: cU.coordinate
+           };
+           if ("centric" === UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 643. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9651` → after: `L9945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9945) · [Before (L9651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9651)

```diff
-           var nD, sD, ID = null !== (nD = vD.props.data) && void 0 !== nD ? nD : ED;
+           var sU, hU, DU = null !== (sU = HU.props.data) && void 0 !== sU ? sU : pU;
```

#### 644. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9653-L9654` → after: `L9947-L9948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9947-L9948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9947-L9948) · [Before (L9653-L9654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9653-L9654)

```diff
-             var uD = void 0 === ID ? TD : ID;
-             sD = (0, KD.g)(uD, kD.dataKey, cD)
+             var vU = void 0 === DU ? dU : DU;
+             hU = (0, IU.h)(vU, XU.dataKey, EU)
```

#### 645. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9656` → after: `L9950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9950) · [Before (L9656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9656)

```diff
-           return sD ? [].concat(ea(mD), [(0, tD.U)(vD, sD)]) : mD
+           return hU ? [].concat(dE(cU), [(0, PU.gb)(HU, hU)]) : cU
```

#### 646. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9664-L9666` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9958) · [Before (L9664-L9666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9664-L9666)

```diff
-           kD = function(DD, ED) {
-             return "horizontal" === ED ? DD.x : "vertical" === ED ? DD.y : "centric" === ED ? DD.angle : DD.radius
-           }(mD, aD),
+           XU = fE(cU, aU),
```

#### 647. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9670` → after: `L9962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9962) · [Before (L9670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9670)

```diff
-           sD = (0, tD.f)(kD, TD, nD, vD);
+           hU = (0, PU.g)(XU, dU, sU, HU);
```

#### 648. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9672-L9703` → after: `L9964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9964) · [Before (L9672-L9703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9672-L9703)

```diff
-           var ID = nD[sD] && nD[sD].value,
-             uD = ra(DD, ED, sD, ID),
-             yD = function(DD, ED, aD, cD) {
-               var mD = ED.find((function(DD) {
-                 return DD && DD.index === aD
-               }));
-               if (mD) {
-                 if ("horizontal" === DD) return {
-                   x: mD.coordinate,
-                   y: cD.y
-                 };
-                 if ("vertical" === DD) return {
-                   x: cD.x,
-                   y: mD.coordinate
-                 };
-                 if ("centric" === DD) {
- ... (16 more removed lines; see GitHub link above)
+           var DU = sU[hU] && sU[hU].value;
```

#### 649. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9707-L9708` → after: `L9968-L9969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9968-L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9968-L9969) · [Before (L9707-L9708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9707-L9708)

```diff
-             activePayload: uD,
-             activeCoordinate: yD
+             activePayload: RE(UU, pU, hU, DU),
+             activeCoordinate: WE(aU, dU, hU, cU)
```

#### 650. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9724` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R9985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L9985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L9985) · [Before (L9724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9724)

```diff
-           CD = (0, tD.Y)(uD, mD);
+           MU = (0, PU.kb)(vU, cU);
```

#### 651. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9745-L9752` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10006) · [Before (L9745-L9752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9745-L9752)

```diff
-           (function(DD, ED, aD) {
-             if ("number" === aD && !0 === ED && Array.isArray(DD)) {
-               var cD = null === DD || void 0 === DD ? void 0 : DD[0],
-                 mD = null === DD || void 0 === DD ? void 0 : DD[1];
-               if (cD && mD && (0, KD.E)(cD) && (0, KD.E)(mD)) return !0
-             }
-             return !1
-           })(jD.domain, bD, VD) && (ND = (0, tD.db)(jD.domain, null, bD), !CD || "number" !== VD && "auto" === wD || (HD = (0, tD.H)(QD, eD, "category")));
+           na(VU.domain, rU, bU) && (RU = (0, PU.vb)(VU.domain, null, rU), !MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category")));
```

#### 652. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9755` → after: `L10009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10009) · [Before (L9755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9755)

```diff
-             var BD, JD = null !== (BD = jD.domain) && void 0 !== BD ? BD : qD;
+             var uU, YU = null !== (uU = VU.domain) && void 0 !== uU ? uU : BU;
```

#### 653. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9757-L9760` → after: `L10011-L10014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10011-L10014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10011-L10014) · [Before (L9757-L9760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9757-L9760)

```diff
-               if (ND = (0, tD.H)(QD, eD, VD), "category" === VD && CD) {
-                 var RD = (0, KD.v)(ND);
-                 WD && RD ? (GD = ND, ND = sD()(0, rD)) : WD || (ND = (0, tD.Z)(JD, ND, aD).reduce((function(DD, ED) {
-                   return DD.indexOf(ED) >= 0 ? DD : [].concat(ea(DD), [ED])
+               if (RU = (0, PU.M)(xU, CU, bU), "category" === bU && MU) {
+                 var NU = (0, IU.o)(RU);
+                 TU && NU ? (FU = RU, RU = hU()(0, zU)) : TU || (RU = (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
+                   return UU.indexOf(pU) >= 0 ? UU : [].concat(dE(UU), [pU])
```

#### 654. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9764-L9765` → after: `L10018-L10019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10018-L10019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10018-L10019) · [Before (L9764-L9765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9764-L9765)

```diff
-               })) : (0, tD.Z)(JD, ND, aD).reduce((function(DD, ED) {
-                 return DD.indexOf(ED) >= 0 || "" === ED || kD()(ED) ? DD : [].concat(ea(DD), [ED])
+               })) : (0, PU.ob)(YU, RU, aU).reduce((function(UU, pU) {
+                 return UU.indexOf(pU) >= 0 || "" === pU || XU()(pU) ? UU : [].concat(dE(UU), [pU])
```

#### 655. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9768` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10022) · [Before (L9768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9768)

```diff
-                 var XD = (0, tD.ab)(QD, cD.filter((function(DD) {
+                 var LU = (0, PU.rb)(xU, EU.filter((function(UU) {
```

#### 656. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9774-L9775` → after: `L10028-L10029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10028-L10029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10028-L10029) · [Before (L9774-L9775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9774-L9775)

```diff
-               }!CD || "number" !== VD && "auto" === wD || (HD = (0, tD.H)(QD, eD, "category"))
-             } else ND = CD ? sD()(0, rD) : vD && vD[PD] && vD[PD].hasStack && "number" === VD ? "expand" === SD ? [0, 1] : (0, tD.K)(vD[PD].stackGroups, nD, ID) : (0, tD.J)(QD, cD.filter((function(DD) {
+               }!MU || "number" !== bU && "auto" === fU || (ZU = (0, PU.M)(xU, CU, "category"))
+             } else RU = MU ? hU()(0, zU) : HU && HU[lU] && HU[lU].hasStack && "number" === bU ? "expand" === nU ? [0, 1] : (0, PU.S)(HU[lU].stackGroups, sU, DU) : (0, PU.P)(xU, EU.filter((function(UU) {
```

#### 657. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9780` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10034) · [Before (L9780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9780)

```diff
-             if ("number" === VD) ND = KE(yD, ND, PD, mD, MD), JD && (ND = (0, tD.db)(JD, ND, bD));
+             if ("number" === bU) RU = Op(AU, RU, lU, cU, WU), YU && (RU = (0, PU.vb)(YU, RU, rU));
```

#### 658. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9793` → after: `L10047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10047) · [Before (L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9793)

```diff
-             originalDomain: null !== (FD = jD.domain) && void 0 !== FD ? FD : qD,
+             originalDomain: null !== (KU = VU.domain) && void 0 !== KU ? KU : BU,
```

#### 659. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9809` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10100) · [Before (L9809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9809)

```diff
-           SD = (0, PD.f)(ID, mD),
+           vU = (0, lU.g)(hU, cU),
```

#### 660. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9814-L9855` → after: `L10105-L10110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10105-L10110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10105-L10110) · [Before (L9814-L9855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9814-L9855)

```diff
-           axisType: cD,
-           axisIdKey: yD,
-           stackGroups: TD,
-           dataStartIndex: vD,
-           dataEndIndex: nD
-         }) : kD && kD.length && (CD = function(DD, ED) {
-           var aD = ED.graphicalItems,
-             cD = ED.Axis,
-             mD = ED.axisType,
-             kD = ED.axisIdKey,
-             TD = ED.stackGroups,
-             vD = ED.dataStartIndex,
-             nD = ED.dataEndIndex,
-             ID = DD.layout,
-             yD = DD.children,
-             SD = Ha(DD.data, {
- ... (26 more removed lines; see GitHub link above)
+           axisType: EU,
+           axisIdKey: DU,
+           stackGroups: dU,
+           dataStartIndex: HU,
+           dataEndIndex: sU
+         }) : XU && XU.length && (AU = IE(UU, {
```

#### 661. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9868` → after: `L10135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10135) · [Before (L9868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9868)

```diff
-           cD = (0, PD.g)(ED, UD),
+           EU = (0, lU.i)(pU, ap),
```

#### 662. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9924-L9929` → after: `L10238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10238) · [Before (L9924-L9929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9924-L9929)

```diff
-               bD = function(DD) {
-                 return !(!DD || !DD.length) && DD.some((function(DD) {
-                   var ED = (0, PD.k)(DD && DD.type);
-                   return ED && ED.indexOf("Bar") >= 0
-                 }))
-               }(aD),
+               rU = BE(aU),
```

#### 663. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9947` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10256) · [Before (L9947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9947)

```diff
-                   return Ma(Ma({}, DD), {}, Aa(Aa({}, aD.axisType, kD), "".concat(aD.axisType, "Ticks"), (0, tD.R)(kD)))
+                   return nE(nE({}, UU), {}, ME(ME({}, aU.axisType, XU), "".concat(aU.axisType, "Ticks"), (0, PU.cb)(XU)))
```

#### 664. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9951-L9953` → after: `L10260-L10262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10260-L10262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10260-L10262) · [Before (L9951-L9953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9951-L9953)

```diff
-                 qD = cD && cD[GD] && cD[GD].hasStack && (0, tD.P)(aD, cD[GD].stackGroups),
-                 BD = (0, PD.k)(aD.type).indexOf("Bar") >= 0,
-                 JD = (0, tD.q)(QD, rD),
+                 BU = EU && EU[FU] && EU[FU].hasStack && (0, PU.bb)(aU, EU[FU].stackGroups),
+                 uU = (0, lU.l)(aU.type).indexOf("Bar") >= 0,
+                 YU = (0, PU.r)(xU, zU),
```

#### 665. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9955` → after: `L10264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10264) · [Before (L9955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9955)

```diff
-                 XD = bD && (0, tD.u)({
+                 LU = rU && (0, PU.v)({
```

#### 666. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9961-L9963` → after: `L10270-L10272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10270-L10272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10270-L10272) · [Before (L9961-L9963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9961-L9963)

```diff
-                 var oD, LD, xD = kD()(ND) ? CD : ND,
-                   iD = null !== (oD = null !== (LD = (0, tD.q)(QD, rD, !0)) && void 0 !== LD ? LD : xD) && void 0 !== oD ? oD : 0;
-                 RD = (0, tD.s)({
+                 var GU, SU, iU = XU()(RU) ? MU : RU,
+                   jU = null !== (GU = null !== (SU = (0, PU.r)(xU, zU, !0)) && void 0 !== SU ? SU : iU) && void 0 !== GU ? GU : 0;
+                 NU = (0, PU.t)({
```

#### 667. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9966` → after: `L10275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10275) · [Before (L9966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9966)

```diff
-                   bandSize: iD !== JD ? iD : JD,
+                   bandSize: jU !== YU ? jU : YU,
```

#### 668. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L9994` → after: `L10303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10303) · [Before (L9994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L9994)

```diff
-                 childIndex: (0, PD.r)(aD, DD.children),
+                 childIndex: (0, lU.x)(aU, UU.children),
```

#### 669. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10004` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10313) · [Before (L10004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10004)

```diff
-             if (!(0, PD.x)({
+             if (!(0, lU.B)({
```

#### 670. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10015-L10016` → after: `L10324-L10325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10324-L10325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10324-L10325) · [Before (L10015-L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10015-L10016)

```diff
-               WD = (0, PD.f)(nD, aD),
-               MD = (0, tD.O)(FD, WD, "".concat(eD, "Id"), "".concat(bD, "Id"), yD, jD),
+               CU = (0, lU.g)(sU, aU),
+               rU = (0, PU._)(AU, CU, "".concat(VU, "Id"), "".concat(bU, "Id"), vU, MU),
```

#### 671. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10026-L10066` → after: `L10335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10335) · [Before (L10026-L10066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10026-L10066)

```diff
-               ND = function(DD, ED) {
-                 var aD = DD.props,
-                   cD = DD.graphicalItems,
-                   mD = DD.xAxisMap,
-                   kD = void 0 === mD ? {} : mD,
-                   TD = DD.yAxisMap,
-                   vD = void 0 === TD ? {} : TD,
-                   nD = aD.width,
-                   sD = aD.height,
-                   ID = aD.children,
-                   yD = aD.margin || {},
-                   SD = (0, PD.g)(ID, UD),
-                   CD = (0, PD.g)(ID, wD.c),
-                   FD = Object.keys(vD).reduce((function(DD, ED) {
-                     var aD = vD[ED],
-                       cD = aD.orientation;
- ... (25 more removed lines; see GitHub link above)
+               WU = YE(nE(nE({}, TU), {}, {
```

#### 672. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10073-L10084` → after: `L10342-L10343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10342-L10343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10342-L10343) · [Before (L10073-L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10073-L10084)

```diff
-             var HD = function(DD) {
-                 var ED = (0, KD.j)(DD),
-                   aD = (0, tD.R)(ED, !1, !0);
-                 return {
-                   tooltipTicks: aD,
-                   orderedTooltipTicks: SD()(aD, (function(DD) {
-                     return DD.coordinate
-                   })),
-                   tooltipAxis: ED,
-                   tooltipAxisBandSize: (0, tD.q)(ED, aD)
-                 }
-               }(AD["".concat(bD, "Map")]),
+             var qU = TU["".concat(bU, "Map")],
+               RU = xE(qU),
```

#### 673. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10102-L10105` → after: `L10361-L10362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10361-L10362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10361-L10362) · [Before (L10102-L10105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10102-L10105)

```diff
-               var mD, TD, nD;
-               return function(DD, ED) {
-                 if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-               }(this, aD), Aa(nD = Ca(this, aD, [DD]), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), Aa(nD, "accessibilityManager", new xE), Aa(nD, "handleLegendBBoxUpdate", (function(DD) {
+               var cU, dU, sU, hU, DU, nU;
+               return wa(this, aU), hU = this, nU = [UU], DU = EE(DU = aU), ME(sU = UE(hU, aE() ? Reflect.construct(DU, nU || [], EE(hU).constructor) : DU.apply(hU, nU)), "eventEmitterSymbol", Symbol("rechartsEventEmitter")), ME(sU, "accessibilityManager", new Aa), ME(sU, "handleL … [truncated]
```

#### 674. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10196` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10453) · [Before (L10196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10196)

```diff
-                 var ED, aD = (0, PD.l)(DD),
+                 var pU, aU = (0, lU.m)(UU),
```

#### 675. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10198` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10455) · [Before (L10198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10198)

```diff
-                 aD && vD()(cD) && cD(null !== (ED = /.*touch.*/i.test(aD) ? nD.getMouseInfo(DD.changedTouches[0]) : nD.getMouseInfo(DD)) && void 0 !== ED ? ED : {}, DD)
+                 aU && HU()(EU) && EU(null !== (pU = /.*touch.*/i.test(aU) ? sU.getMouseInfo(UU.changedTouches[0]) : sU.getMouseInfo(UU)) && void 0 !== pU ? pU : {}, UU)
```

#### 676. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10272` → after: `L10529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10529) · [Before (L10272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10272)

```diff
-                       y: "horizontal" === aD ? VD : SD[ID].coordinate
+                       y: "horizontal" === aU ? bU : nU[DU].coordinate
```

#### 677. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10290` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10547) · [Before (L10290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10290)

```diff
-                   SD = null !== (aD = DD.props.active) && void 0 !== aD ? aD : kD,
+                   nU = null !== (aU = UU.props.active) && void 0 !== aU ? aU : XU,
```

#### 678. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10315` → after: `L10572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10572) · [Before (L10315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10315)

```diff
-                   ticks: (0, tD.R)(sD, !0)
+                   ticks: (0, PU.cb)(hU, !0)
```

#### 679. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10325-L10326` → after: `L10582-L10583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10582-L10583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10582-L10583) · [Before (L10325-L10326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10325-L10326)

```diff
-                   ID = (0, KD.j)(vD),
-                   uD = (0, KD.j)(sD),
+                   DU = (0, IU.i)(HU),
+                   vU = (0, IU.i)(hU),
```

#### 680. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10332` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10589) · [Before (L10332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10332)

```diff
-                   polarAngles: Array.isArray(mD) ? mD : (0, tD.R)(uD, !0).map((function(DD) {
+                   polarAngles: Array.isArray(cU) ? cU : (0, PU.cb)(vU, !0).map((function(UU) {
```

#### 681. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10335` → after: `L10592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10592) · [Before (L10335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10335)

```diff
-                   polarRadius: Array.isArray(kD) ? kD : (0, tD.R)(ID, !0).map((function(DD) {
+                   polarRadius: Array.isArray(XU) ? XU : (0, PU.cb)(DU, !0).map((function(UU) {
```

#### 682. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10353` → after: `L10610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10610) · [Before (L10353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10353)

```diff
-                   sD = (0, gD.e)({
+                   hU = (0, cp.b)({
```

#### 683. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10372` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10629) · [Before (L10372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10372)

```diff
-                   kD = (0, PD.g)(aD, WD.e);
+                   XU = (0, lU.i)(aU, TU.c);
```

#### 684. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10380` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10637) · [Before (L10380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10380)

```diff
-                   SD = null !== (DD = kD.props.active) && void 0 !== DD ? DD : vD;
+                   nU = null !== (UU = XU.props.active) && void 0 !== UU ? UU : HU;
```

#### 685. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10388` → after: `L10645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10645) · [Before (L10388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10388)

```diff
-                   payload: SD ? ID : [],
+                   payload: nU ? DU : [],
```

#### 686. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10405-L10407` → after: `L10662-L10664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10662-L10664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10662-L10664) · [Before (L10405-L10407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10405-L10407)

```diff
-                   x: (0, KD.E)(DD.props.x) ? DD.props.x : TD.left,
-                   y: (0, KD.E)(DD.props.y) ? DD.props.y : TD.top + TD.height + TD.brushBottom - (aD.bottom || 0),
-                   width: (0, KD.E)(DD.props.width) ? DD.props.width : TD.width,
+                   x: (0, IU.y)(UU.props.x) ? UU.props.x : dU.left,
+                   y: (0, IU.y)(UU.props.y) ? UU.props.y : dU.top + dU.height + dU.brushBottom - (aU.bottom || 0),
+                   width: (0, IU.y)(UU.props.width) ? UU.props.width : dU.width,
```

#### 687. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10453` → after: `L10710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10710) · [Before (L10453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10453)

```diff
-                     fill: (0, tD.N)(ED.item),
+                     fill: (0, PU.W)(pU.item),
```

#### 688. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10458` → after: `L10715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10715) · [Before (L10458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10458)

```diff
-                   }, (0, PD.e)(ID, !1)), (0, JE.l)(ID));
+                   }, (0, lU.c)(DU, !1)), (0, Xa.o)(DU));
```

#### 689. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10473` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10730) · [Before (L10473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10473)

```diff
-                   CD = (0, PD.g)(SD, WD.e),
+                   MU = (0, lU.i)(nU, TU.c),
```

#### 690. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10494` → after: `L10751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10751) · [Before (L10494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10494)

```diff
-                     var rD, qD = (null !== (rD = nD.getItemByXY(nD.state.activeCoordinate)) && void 0 !== rD ? rD : {
+                     var zU, BU = (null !== (zU = sU.getItemByXY(sU.state.activeCoordinate)) && void 0 !== zU ? zU : {
```

#### 691. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10498` → after: `L10755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10755) · [Before (L10498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10498)

```diff
-                       JD = void 0 === BD ? DD : BD,
+                       YU = void 0 === uU ? UU : uU,
```

#### 692. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10510` → after: `L10767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10767) · [Before (L10510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10510)

```diff
-                     oD = (0, KD.g)(jD, xD, yD), LD = VD && eD && (0, KD.g)(eD, xD, yD)
+                     GU = (0, IU.h)(VU, iU, AU), SU = bU && CU && (0, IU.h)(CU, iU, AU)
```

#### 693. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10596` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10853) · [Before (L10596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10596)

```diff
-               }), nD.clipPathId = "".concat(null !== (mD = DD.id) && void 0 !== mD ? mD : (0, KD.O)("recharts"), "-clip"), nD.throttleTriggeredAfterMouseMove = FD()(nD.triggeredAfterMouseMove, null !== (TD = DD.throttleDelay) && void 0 !== TD ? TD : 1e3 / 60), nD.state = {}, nD
+               }), sU.clipPathId = "".concat(null !== (cU = UU.id) && void 0 !== cU ? cU : (0, IU.G)("recharts"), "-clip"), sU.throttleTriggeredAfterMouseMove = KU()(sU.triggeredAfterMouseMove, null !== (dU = UU.throttleDelay) && void 0 !== dU ? dU : 1e3 / 60), sU.state = {}, sU
```

#### 694. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10598-L10609` → after: `L10855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10855) · [Before (L10598-L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10598-L10609)

```diff
-             return function(DD, ED) {
-               if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-               DD.prototype = Object.create(ED && ED.prototype, {
-                 constructor: {
-                   value: DD,
-                   writable: !0,
-                   configurable: !0
-                 }
-               }), Object.defineProperty(DD, "prototype", {
-                 writable: !1
-               }), ED && Va(DD, ED)
-             }(aD, DD), mD = aD, nD = [{
+             return cE(aU, UU), cU = aU, sU = [{
```

#### 695. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10616-L10617` → after: `L10862-L10863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10862-L10863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10862-L10863) · [Before (L10616-L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10616-L10617)

```diff
-                     left: null !== (DD = this.props.margin.left) && void 0 !== DD ? DD : 0,
-                     top: null !== (ED = this.props.margin.top) && void 0 !== ED ? ED : 0
+                     left: null !== (UU = this.props.margin.left) && void 0 !== UU ? UU : 0,
+                     top: null !== (pU = this.props.margin.top) && void 0 !== pU ? pU : 0
```

#### 696. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10632` → after: `L10878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10878) · [Before (L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10632)

```diff
-                   kD = (0, PD.g)(ED, WD.e);
+                   XU = (0, lU.i)(pU, TU.c);
```

#### 697. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10671-L10672` → after: `L10917-L10918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10917-L10918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10917-L10918) · [Before (L10671-L10672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10671-L10672)

```diff
-                     left: null !== (aD = this.props.margin.left) && void 0 !== aD ? aD : 0,
-                     top: null !== (cD = this.props.margin.top) && void 0 !== cD ? cD : 0
+                     left: null !== (aU = this.props.margin.left) && void 0 !== aU ? aU : 0,
+                     top: null !== (EU = this.props.margin.top) && void 0 !== EU ? EU : 0
```

#### 698. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10680` → after: `L10926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10926) · [Before (L10680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10680)

```diff
-                 (0, PD.q)([(0, PD.g)(DD.children, WD.e)], [(0, PD.g)(this.props.children, WD.e)]) || this.displayDefaultTooltip()
+                 (0, lU.u)([(0, lU.i)(UU.children, TU.c)], [(0, lU.i)(this.props.children, TU.c)]) || this.displayDefaultTooltip()
```

#### 699. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10690` → after: `L10936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10936) · [Before (L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10690)

```diff
-                 var DD = (0, PD.g)(this.props.children, WD.e);
+                 var UU = (0, lU.i)(this.props.children, TU.c);
```

#### 700. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10693` → after: `L10939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10939) · [Before (L10693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10693)

```diff
-                   return sD.indexOf(ED) >= 0 ? ED : TD
+                   return hU.indexOf(pU) >= 0 ? pU : dU
```

#### 701. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10703` → after: `L10949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10949) · [Before (L10703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10703)

```diff
-                   cD = (0, pD.b)(aD),
+                   EU = (0, Ep.e)(aU),
```

#### 702. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10717-L10718` → after: `L10963-L10964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10963-L10964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10963-L10964) · [Before (L10717-L10718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10717-L10718)

```diff
-                   var yD = (0, KD.j)(nD).scale,
-                     SD = (0, KD.j)(sD).scale,
+                   var AU = (0, IU.i)(sU).scale,
+                     nU = (0, IU.i)(hU).scale,
```

#### 703. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10746-L10747` → after: `L10992-L10993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R10992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L10992-L10993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L10992-L10993) · [Before (L10746-L10747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10746-L10747)

```diff
-                   var ID = (0, KD.j)(nD);
-                   return (0, HE.e)({
+                   var DU = (0, IU.i)(sU);
+                   return (0, Ua.f)({
```

#### 704. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10759` → after: `L11005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11005) · [Before (L10759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10759)

```diff
-                   aD = (0, PD.g)(DD, WD.e),
+                   aU = (0, lU.i)(UU, TU.c),
```

#### 705. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10772` → after: `L11018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11018) · [Before (L10772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10772)

```diff
-                 }), Ma(Ma({}, (0, JE.l)(this.props, this.handleOuterEvent)), cD)
+                 }), nE(nE({}, (0, Xa.o)(this.props, this.handleOuterEvent)), EU)
```

#### 706. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10789` → after: `L11035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11035) · [Before (L10789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10789)

```diff
-                   if (TD.item === DD || TD.props.key === DD.key || ED === (0, PD.k)(TD.item.type) && aD === TD.childIndex) return TD
+                   if (dU.item === UU || dU.props.key === UU.key || pU === (0, lU.l)(dU.item.type) && aU === dU.childIndex) return dU
```

#### 707. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10857` → after: `L11103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11103) · [Before (L10857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10857)

```diff
-                       ID = (0, PD.k)(nD.type);
+                       DU = (0, lU.l)(sU.type);
```

#### 708. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10860` → after: `L11106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11106) · [Before (L10860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10860)

```diff
-                         return (0, AD.d)(DD, ED)
+                         return (0, qU.f)(UU, pU)
```

#### 709. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10868` → after: `L11114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11114) · [Before (L10868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10868)

```diff
-                         return (0, HE.e)(DD, ED)
+                         return (0, Ua.f)(UU, pU)
```

#### 710. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10874-L10875` → after: `L11120-L11121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11120-L11121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11120-L11121) · [Before (L10874-L10875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10874-L10875)

```diff
-                     } else if ((0, iE.h)(TD, cD) || (0, iE.l)(TD, cD) || (0, iE.o)(TD, cD)) {
-                       var SD = (0, iE.g)({
+                     } else if ((0, Ma.k)(dU, EU) || (0, Ma.n)(dU, EU) || (0, Ma.p)(dU, EU)) {
+                       var nU = (0, Ma.h)({
```

#### 711. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10880` → after: `L11126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11126) · [Before (L10880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10880)

```diff
-                         CD = void 0 === sD.activeIndex ? SD : sD.activeIndex;
+                         MU = void 0 === hU.activeIndex ? nU : hU.activeIndex;
```

#### 712. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10885` → after: `L11131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11131) · [Before (L10885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10885)

```diff
-                         payload: (0, iE.o)(TD, cD) ? sD.data[SD] : TD.props.data[SD]
+                         payload: (0, Ma.p)(dU, EU) ? hU.data[nU] : dU.props.data[nU]
```

#### 713. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10895` → after: `L11141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11141) · [Before (L10895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10895)

```diff
-                 if (!(0, PD.x)(this)) return null;
+                 if (!(0, lU.B)(this)) return null;
```

#### 714. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10906-L10907` → after: `L11152-L11153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11152-L11153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11152-L11153) · [Before (L10906-L10907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10906-L10907)

```diff
-                   CD = (0, PD.e)(SD, !1);
-                 if (ID) return cD.createElement(Ta.e, {
+                   MU = (0, lU.c)(nU, !1);
+                 if (DU) return EU.createElement(ia.b, {
```

#### 715. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10912` → after: `L11158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11158) · [Before (L10912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10912)

```diff
-                 }, cD.createElement(eD.b, Ia({}, CD, {
+                 }, EU.createElement(CU.d, ta({}, MU, {
```

#### 716. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10917-L10918` → after: `L11163-L11164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11163-L11164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11163-L11164) · [Before (L10917-L10918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10917-L10918)

```diff
-                 }), this.renderClipPath(), (0, PD.u)(kD, this.renderMap)));
-                 this.props.accessibilityLayer && (CD.tabIndex = null !== (ED = this.props.tabIndex) && void 0 !== ED ? ED : 0, CD.role = null !== (aD = this.props.role) && void 0 !== aD ? aD : "application", CD.onKeyDown = function(ED) {
+                 }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)));
+                 this.props.accessibilityLayer && (MU.tabIndex = null !== (pU = this.props.tabIndex) && void 0 !== pU ? pU : 0, MU.role = null !== (aU = this.props.role) && void 0 !== aU ? aU : "application", MU.onKeyDown = function(pU) {
```

#### 717. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10924` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11170) · [Before (L10924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10924)

```diff
-                 return cD.createElement(Ta.e, {
+                 return EU.createElement(ia.b, {
```

#### 718. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10941` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11187) · [Before (L10941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10941)

```diff
-                 }), cD.createElement(eD.b, Ia({}, CD, {
+                 }), EU.createElement(CU.d, ta({}, MU, {
```

#### 719. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L10947` → after: `L11193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11193) · [Before (L10947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L10947)

```diff
-                 }), this.renderClipPath(), (0, PD.u)(kD, this.renderMap)), this.renderLegend(), this.renderTooltip()))
+                 }), this.renderClipPath(), (0, lU.A)(XU, this.renderMap)), this.renderLegend(), this.renderTooltip()))
```

#### 720. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11021-L11024` → after: `L11267-L11270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11267-L11270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11267-L11270) · [Before (L11021-L11024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11021-L11024)

```diff
-           if (!(0, PD.q)(mD, ED.prevChildren)) {
-             var eD, bD, WD, wD, MD = (0, PD.g)(mD, UD),
-               AD = MD && null !== (eD = null === (bD = MD.props) || void 0 === bD ? void 0 : bD.startIndex) && void 0 !== eD ? eD : uD,
-               ND = MD && null !== (WD = null === (wD = MD.props) || void 0 === wD ? void 0 : wD.endIndex) && void 0 !== WD ? WD : yD,
+           if (!(0, lU.u)(cU, pU.prevChildren)) {
+             var CU, rU, TU, fU, WU = (0, lU.i)(cU, ap),
+               qU = WU && null !== (CU = null === (rU = WU.props) || void 0 === rU ? void 0 : rU.startIndex) && void 0 !== CU ? CU : vU,
+               FU = WU && null !== (TU = null === (fU = WU.props) || void 0 === fU ? void 0 : fU.endIndex) && void 0 !== TU ? TU : AU,
```

#### 721. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11044` → after: `L11290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11290) · [Before (L11044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11044)

```diff
-           return mD = (0, cD.isValidElement)(DD) ? (0, cD.cloneElement)(DD, ED) : vD()(DD) ? DD(ED) : cD.createElement(MD.c, ED), cD.createElement(bD.b, {
+           return cU = (0, EU.isValidElement)(UU) ? (0, EU.cloneElement)(UU, pU) : HU()(UU) ? UU(pU) : EU.createElement(WU.e, pU), EU.createElement(rU.e, {
```

#### 722. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11057` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11303) · [Before (L11057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11057)

```diff
-   10090: (DD, ED, aD) => {
+   10188: (UU, pU, aU) => {
```

#### 723. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11059` → after: `L11305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11305) · [Before (L11059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11059)

```diff
-       e: () => cD
+       c: () => EU
```

#### 724. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11066` → after: `L11312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11312) · [Before (L11066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11066)

```diff
-   10032: (DD, ED, aD) => {
+   10141: (UU, pU, aU) => {
```

#### 725. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11068` → after: `L11314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11314) · [Before (L11068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11068)

```diff
-       b: () => HD
+       d: () => LU
```

#### 726. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11070-L11071` → after: `L11316-L11317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11316-L11317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11316-L11317) · [Before (L11070-L11071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11070-L11071)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 727. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11073` → after: `L11319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11319) · [Before (L11073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11073)

```diff
-       TD = aD(9091),
+       dU = aU(9141),
```

#### 728. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11075` → after: `L11321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11321) · [Before (L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11075)

```diff
-       nD = aD(8890),
+       sU = aU(8981),
```

#### 729. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11077-L11081` → after: `L11323-L11327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11323-L11327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11323-L11327) · [Before (L11077-L11081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11077-L11081)

```diff
-       ID = aD(8868),
-       uD = aD(9926),
-       yD = aD(9258),
-       SD = aD(8966),
-       CD = aD(10037);
+       DU = aU(8964),
+       vU = aU(10036),
+       AU = aU(9306),
+       nU = aU(9051),
+       MU = aU(10150);
```

#### 730. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11092-L11098` → after: `L11338-L11343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11338-L11343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11338-L11343) · [Before (L11092-L11098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11092-L11098)

```diff
-     function VD(DD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return eD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
+     function bU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function CU(UU, pU) {
+       if (UU) {
```

#### 731. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11101-L11106` → after: `L11346-L11355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11346-L11355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11346-L11355) · [Before (L11101-L11106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11101-L11106)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return eD(DD, ED)
-       }(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? fU(UU, pU) : void 0
+       }
+     }
+ 
+     function rU(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function TU(UU) {
+       if (Array.isArray(UU)) return fU(UU)
```

#### 732. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11117-L11125` → after: `L11366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11366) · [Before (L11117-L11125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11117-L11125)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = qU(UU, pU);
```

#### 733. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11157-L11169` → after: `L11408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11408) · [Before (L11157-L11169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11157-L11169)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != FD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != FD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == FD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 734. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11189` → after: `L11444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11444) · [Before (L11189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11189)

```diff
-           cD = kD()(DD.children) ? ED : DD.children;
+           EU = XU()(UU.children) ? pU : UU.children;
```

#### 735. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11206-L11208` → after: `L11464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11464) · [Before (L11206-L11208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11206-L11208)

```diff
-           PD = function(DD, ED) {
-             return (0, SD.L)(ED - DD) * Math.min(Math.abs(ED - DD), 360)
-           }(bD, WD),
+           qU = zU(rU, TU),
```

#### 736. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11210-L11212` → after: `L11466-L11468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11466-L11468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11466-L11468) · [Before (L11210-L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11210-L11212)

```diff
-         "insideStart" === vD ? (mD = bD + ND * sD, TD = wD) : "insideEnd" === vD ? (mD = WD - ND * sD, TD = !wD) : "end" === vD && (mD = WD + ND * sD, TD = wD), TD = PD <= 0 ? TD : !TD;
-         var GD = (0, CD.f)(FD, jD, MD, mD),
-           tD = (0, CD.f)(FD, jD, MD, mD + 359 * (TD ? 1 : -1)),
+         "insideStart" === HU ? (cU = rU + lU * hU, dU = fU) : "insideEnd" === HU ? (cU = TU - lU * hU, dU = !fU) : "end" === HU && (cU = TU + lU * hU, dU = fU), dU = qU <= 0 ? dU : !dU;
+         var RU = (0, MU.j)(KU, VU, WU, cU),
+           FU = (0, MU.j)(KU, VU, WU, cU + 359 * (dU ? 1 : -1)),
```

#### 737. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11214` → after: `L11470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11470) · [Before (L11214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11214)

```diff
-           HD = kD()(DD.id) ? (0, SD.O)("recharts-radial-line-") : DD.id;
+           IU = XU()(UU.id) ? (0, nU.G)("recharts-radial-line-") : UU.id;
```

#### 738. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11236` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11492) · [Before (L11236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11236)

```diff
-           var ID = (0, CD.f)(kD, TD, nD + aD, sD),
+           var DU = (0, MU.j)(XU, dU, sU + aU, hU),
```

#### 739. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11264` → after: `L11520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11520) · [Before (L11264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11264)

```diff
-           SD = (0, CD.f)(kD, TD, yD, sD);
+           nU = (0, MU.j)(XU, dU, AU, hU);
```

#### 740. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11376-L11378` → after: `L11632-L11634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11632-L11634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11632-L11634) · [Before (L11376-L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11376-L11378)

```diff
-         }, AD) : sD()(mD) && ((0, SD.E)(mD.x) || (0, SD.I)(mD.x)) && ((0, SD.E)(mD.y) || (0, SD.I)(mD.y)) ? wD({
-           x: TD + (0, SD.r)(mD.x, nD),
-           y: vD + (0, SD.r)(mD.y, ID),
+         }, WU) : hU()(cU) && ((0, nU.y)(cU.x) || (0, nU.B)(cU.x)) && ((0, nU.y)(cU.y) || (0, nU.B)(cU.y)) ? RU({
+           x: dU + (0, nU.n)(cU.x, sU),
+           y: HU + (0, nU.n)(cU.y, DU),
```

#### 741. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11389` → after: `L11645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11645) · [Before (L11389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11389)

```diff
-         return "cx" in DD && (0, SD.E)(DD.cx)
+         return "cx" in UU && (0, nU.y)(UU.cx)
```

#### 742. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11411` → after: `L11667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11667) · [Before (L11411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11411)

```diff
-         MD = (0, yD.e)(mD, !0);
+         TU = (0, AU.c)(cU, !0);
```

#### 743. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11414` → after: `L11670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11670) · [Before (L11414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11414)

```diff
-       return cD.createElement(uD.c, AD({
+       return EU.createElement(vU.e, ZU({
```

#### 744. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11422-L11447` → after: `L11678-L11710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11678-L11710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11678-L11710) · [Before (L11422-L11447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11422-L11447)

```diff
-       var ED = DD.cx,
-         aD = DD.cy,
-         cD = DD.angle,
-         mD = DD.startAngle,
-         kD = DD.endAngle,
-         TD = DD.r,
-         vD = DD.radius,
-         nD = DD.innerRadius,
-         sD = DD.outerRadius,
-         ID = DD.x,
-         uD = DD.y,
-         yD = DD.top,
-         CD = DD.left,
-         FD = DD.width,
-         jD = DD.height,
-         VD = DD.clockWise,
- ... (10 more removed lines; see GitHub link above)
+         var pU = UU.cx,
+           aU = UU.cy,
+           EU = UU.angle,
+           cU = UU.startAngle,
+           XU = UU.endAngle,
+           dU = UU.r,
+           HU = UU.radius,
+           sU = UU.innerRadius,
+           hU = UU.outerRadius,
+           DU = UU.x,
+           vU = UU.y,
+           AU = UU.top,
+           MU = UU.left,
+           KU = UU.width,
+           VU = UU.height,
+           bU = UU.clockWise,
+ ... (17 more added lines; see GitHub link above)
```

#### 745. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11450-L11481` → after: `L11713-L11725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11713-L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11713-L11725) · [Before (L11450-L11481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11450-L11481)

```diff
-           width: FD,
-           height: jD
-         }
-       }
-       return (0, SD.E)(ID) && (0, SD.E)(uD) ? {
-         x: ID,
-         y: uD,
-         width: 0,
-         height: 0
-       } : (0, SD.E)(ED) && (0, SD.E)(aD) ? {
-         cx: ED,
-         cy: aD,
-         startAngle: mD || cD || 0,
-         endAngle: kD || cD || 0,
-         innerRadius: nD || 0,
-         outerRadius: sD || vD || TD || 0,
- ... (16 more removed lines; see GitHub link above)
+           width: 0,
+           height: 0
+         } : (0, nU.y)(pU) && (0, nU.y)(aU) ? {
+           cx: pU,
+           cy: aU,
+           startAngle: cU || EU || 0,
+           endAngle: XU || EU || 0,
+           innerRadius: sU || 0,
+           outerRadius: hU || HU || dU || 0,
+           clockWise: bU
+         } : UU.viewBox ? UU.viewBox : {}
+       },
+       SU = function(UU, pU) {
```

#### 746. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11485` → after: `L11729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11729) · [Before (L11485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11485)

```diff
-         }) : (0, SD.C)(DD) ? cD.createElement(HD, {
+         }) : (0, nU.w)(UU) ? EU.createElement(LU, {
```

#### 747. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11505-L11506` → after: `L11749-L11761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11749-L11761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11749-L11761) · [Before (L11505-L11506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11505-L11506)

```diff
-       }(DD.label, ED || kD);
-       return [nD].concat(VD(TD))
+       };
+     LU.parseViewBox = GU, LU.renderCallByParent = function(UU, pU) {
+       var aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       if (!UU || !UU.children && aU && !UU.label) return null;
+       var cU, XU = UU.children,
+         dU = GU(UU),
+         HU = (0, AU.g)(XU, LU).map((function(UU, aU) {
+           return (0, EU.cloneElement)(UU, {
+             viewBox: pU || dU,
+             key: "label-".concat(aU)
+           })
+         }));
+       return aU ? [SU(UU.label, pU || dU)].concat(TU(cU = HU) || rU(cU) || CU(cU) || bU()) : HU
```

#### 748. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11509` → after: `L11764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11764) · [Before (L11509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11509)

```diff
-   10093: (DD, ED, aD) => {
+   10193: (UU, pU, aU) => {
```

#### 749. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11511` → after: `L11766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11766) · [Before (L11511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11511)

```diff
-       e: () => tD
+       b: () => uU
```

#### 750. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11513-L11514` → after: `L11768-L11769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11768-L11769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11768-L11769) · [Before (L11513-L11514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11513-L11514)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 751. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11516` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11771) · [Before (L11516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11516)

```diff
-       TD = aD(8890),
+       dU = aU(8981),
```

#### 752. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11518` → after: `L11773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11773) · [Before (L11518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11518)

```diff
-       nD = aD(9091),
+       sU = aU(9141),
```

#### 753. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11520` → after: `L11775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11775) · [Before (L11520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11520)

```diff
-       ID = aD(10099),
+       DU = aU(10200),
```

#### 754. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11522-L11525` → after: `L11777-L11780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11777-L11780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11777-L11780) · [Before (L11522-L11525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11522-L11525)

```diff
-       yD = aD(10032),
-       SD = aD(9772),
-       CD = aD(9258),
-       FD = aD(9943);
+       AU = aU(10141),
+       nU = aU(9868),
+       MU = aU(9306),
+       KU = aU(10046);
```

#### 755. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11537-L11543` → after: `L11792-L11797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11792-L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11792-L11797) · [Before (L11537-L11543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11537-L11543)

```diff
-     function bD(DD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return WD(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
+     function rU() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function TU(UU, pU) {
+       if (UU) {
```

#### 756. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11546-L11551` → after: `L11800-L11809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11800-L11809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11800-L11809) · [Before (L11546-L11551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11546-L11551)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return WD(DD, ED)
-       }(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? qU(UU, pU) : void 0
+       }
+     }
+ 
+     function fU(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function WU(UU) {
+       if (Array.isArray(UU)) return qU(UU)
```

#### 757. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11594-L11606` → after: `L11852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11852) · [Before (L11594-L11606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11594-L11606)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != jD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != jD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == jD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = IU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 758. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11616-L11624` → after: `L11878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11878) · [Before (L11616-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11616-L11624)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = zU(UU, pU);
```

#### 759. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11637` → after: `L11901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11901) · [Before (L11637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11637)

```diff
-         aD = void 0 === ED ? GD : ED,
+         aU = void 0 === pU ? BU : pU,
```

#### 760. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11645` → after: `L11909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11909) · [Before (L11645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11645)

```diff
-       return TD && TD.length ? cD.createElement(SD.b, {
+       return dU && dU.length ? EU.createElement(nU.e, {
```

#### 761. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11648` → after: `L11912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11912) · [Before (L11648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11648)

```diff
-         var mD = kD()(vD) ? aD(DD, ED) : (0, FD.X)(DD && DD.payload, vD),
+         var cU = XU()(HU) ? aU(UU, pU) : (0, KU.jb)(UU && UU.payload, HU),
```

#### 762. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11652` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11916) · [Before (L11652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11652)

```diff
-         return cD.createElement(yD.b, wD({}, (0, CD.e)(DD, !0), uD, TD, {
+         return EU.createElement(AU.d, lU({}, (0, MU.c)(UU, !0), vU, dU, {
```

#### 763. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11656` → after: `L11920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11920) · [Before (L11656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11656)

```diff
-           viewBox: yD.b.parseViewBox(kD()(nD) ? DD : AD(AD({}, DD), {}, {
+           viewBox: AU.d.parseViewBox(XU()(sU) ? UU : FU(FU({}, UU), {}, {
```

#### 764. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11667-L11668` → after: `L11946-L11947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11946-L11947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11946-L11947) · [Before (L11667-L11668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11667-L11668)

```diff
-       var mD = DD.children,
-         kD = (0, CD.f)(mD, tD).map((function(DD, aD) {
+       var cU, XU = UU.children,
+         dU = (0, MU.g)(XU, uU).map((function(UU, aU) {
```

#### 765. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11674-L11687` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11953) · [Before (L11674-L11687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11674-L11687)

```diff
-       return aD ? [function(DD, ED) {
-         return DD ? !0 === DD ? cD.createElement(tD, {
-           key: "labelList-implicit",
-           data: ED
-         }) : cD.isValidElement(DD) || sD()(DD) ? cD.createElement(tD, {
-           key: "labelList-implicit",
-           data: ED,
-           content: DD
-         }) : vD()(DD) ? cD.createElement(tD, wD({
-           data: ED
-         }, DD, {
-           key: "labelList-implicit"
-         })) : null : null
-       }(DD.label, ED)].concat(bD(kD)) : kD
+       return aU ? [YU(UU.label, pU)].concat(WU(cU = dU) || fU(cU) || TU(cU) || rU()) : dU
```

#### 766. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11690` → after: `L11956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11956) · [Before (L11690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11690)

```diff
-   9833: (DD, ED, aD) => {
+   9950: (UU, pU, aU) => {
```

#### 767. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11692` → after: `L11958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11958) · [Before (L11692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11692)

```diff
-       c: () => LD
+       b: () => mU
```

#### 768. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11694-L11695` → after: `L11960-L11961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11960-L11961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11960-L11961) · [Before (L11694-L11695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11694-L11695)

```diff
-     var cD = aD(70),
-       mD = aD(9091),
+     var EU = aU(76),
+       cU = aU(9141),
```

#### 769. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11697-L11701` → after: `L11963-L11967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R11963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L11963-L11967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L11963-L11967) · [Before (L11697-L11701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11697-L11701)

```diff
-       TD = aD(8868),
-       vD = aD(9250),
-       nD = aD(9767),
-       sD = aD(9839),
-       ID = aD(9278);
+       dU = aU(8964),
+       HU = aU(9297),
+       sU = aU(9862),
+       hU = aU(9958),
+       DU = aU(9336);
```

#### 770. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11739-L11748` → after: `L12021-L12029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12021-L12029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12021-L12029) · [Before (L11739-L11748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11739-L11748)

```diff
-     function FD(DD, ED, aD) {
-       return ED = VD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === uD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, jD() ? Reflect.construct(ED, aD || [], VD(DD).constructor) : ED.apply(DD, aD))
+     function bU(UU, pU) {
+       if (pU && ("object" === vU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return CU(UU)
+     }
+ 
+     function CU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 771. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11782-L11792` → after: `L12076-L12088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12076-L12088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12076-L12088) · [Before (L11782-L11792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11782-L11792)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != uD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != uD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == uD(ED) ? ED : ED + ""
+       var pU = RU(UU, "string");
+       return "symbol" == vU(pU) ? pU : pU + ""
+     }
+ 
+     function RU(UU, pU) {
+       if ("object" != vU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != vU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 772. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11797-L11799` → after: `L12093-L12094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12093-L12094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12093-L12094) · [Before (L11797-L11799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11797-L11799)

```diff
-           return function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, ED), FD(this, ED, arguments)
+           return KU(this, pU), UU = this, EU = arguments, aU = TU(aU = pU), bU(UU, rU() ? Reflect.construct(aU, EU || [], TU(UU).constructor) : aU.apply(UU, EU));
+           var UU, aU, EU
```

#### 773. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11801-L11812` → after: `L12096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12096) · [Before (L11801-L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11801-L11812)

```diff
-         return function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           DD.prototype = Object.create(ED && ED.prototype, {
-             constructor: {
-               value: DD,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), ED && eD(DD, ED)
-         }(ED, DD), aD = ED, mD = [{
+         return fU(pU, UU), aU = pU, (cU = [{
```

#### 774. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11819` → after: `L12103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12103) · [Before (L11819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11819)

```diff
-               TD = DD.inactive ? ED : DD.color;
+               dU = UU.inactive ? pU : UU.color;
```

#### 775. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11845-L11855` → after: `L12129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12129) · [Before (L11845-L11855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11845-L11855)

```diff
-               var vD = function(DD) {
-                 for (var ED = 1; ED < arguments.length; ED++) {
-                   var aD = null != arguments[ED] ? arguments[ED] : {};
-                   ED % 2 ? SD(Object(aD), !0).forEach((function(ED) {
-                     bD(DD, ED, aD[ED])
-                   })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(aD)) : SD(Object(aD)).forEach((function(ED) {
-                     Object.defineProperty(DD, ED, Object.getOwnPropertyDescriptor(aD, ED))
-                   }))
-                 }
-                 return DD
-               }({}, DD);
+               var HU = MU({}, UU);
```

#### 776. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11858` → after: `L12132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12132) · [Before (L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11858)

```diff
-             return cD.createElement(sD.d, {
+             return EU.createElement(hU.c, {
```

#### 777. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11900` → after: `L12174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12174) · [Before (L11900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11900)

```diff
-               var WD = ED.inactive ? SD : ED.color;
+               var rU = pU.inactive ? nU : pU.color;
```

#### 778. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11905` → after: `L12179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12179) · [Before (L11905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11905)

```diff
-               }, (0, ID.p)(DD.props, ED, aD)), cD.createElement(nD.b, {
+               }, (0, DU.r)(UU.props, pU, aU)), EU.createElement(sU.d, {
```

#### 779. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11929` → after: `L12203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12203) · [Before (L11929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11929)

```diff
-               textAlign: "horizontal" === aD ? mD : "left"
+               textAlign: "horizontal" === aU ? cU : "left"
```

#### 780. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11936` → after: `L12210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12210) · [Before (L11936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11936)

```diff
-         }], mD && CD(aD.prototype, mD), uD && CD(aD, uD), Object.defineProperty(aD, "prototype", {
+         }]) && VU(aU.prototype, cU), vU && VU(aU, vU), Object.defineProperty(aU, "prototype", {
```

#### 781. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11948-L11949` → after: `L12222-L12223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12222-L12223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12222-L12223) · [Before (L11948-L11949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11948-L11949)

```diff
-     var AD = aD(8966),
-       PD = aD(9788);
+     var IU = aU(9051),
+       ZU = aU(9884);
```

#### 782. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L11990-L11999` → after: `L12268-L12276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12268-L12276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12268-L12276) · [Before (L11990-L11999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L11990-L11999)

```diff
-     function QD(DD, ED, aD) {
-       return ED = qD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === ND(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, rD() ? Reflect.construct(ED, aD || [], qD(DD).constructor) : ED.apply(DD, aD))
+     function LU(UU, pU) {
+       if (pU && ("object" === xU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return GU(UU)
+     }
+ 
+     function GU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 783. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12033-L12043` → after: `L12323-L12335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12323-L12335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12323-L12335) · [Before (L12033-L12043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12033-L12043)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != ND(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != ND(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == ND(ED) ? ED : ED + ""
+       var pU = JU(UU, "string");
+       return "symbol" == xU(pU) ? pU : pU + ""
+     }
+ 
+     function JU(UU, pU) {
+       if ("object" != xU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != xU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 784. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12048-L12056` → after: `L12340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12340) · [Before (L12048-L12056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12048-L12056)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = kU(UU, pU);
```

#### 785. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12069-L12072` → after: `L12371-L12372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12371-L12372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12371-L12372) · [Before (L12069-L12072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12069-L12072)

```diff
-         var DD;
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED);
+         var UU, aU, EU, cU;
+         YU(this, pU);
```

#### 786. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12074` → after: `L12374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12374) · [Before (L12074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12074)

```diff
-         return JD(DD = QD(this, ED, [].concat(cD)), "lastBoundingBox", {
+         return aU = this, EU = pU, cU = [].concat(dU), EU = iU(EU), QU(UU = LU(aU, SU() ? Reflect.construct(EU, cU || [], iU(aU).constructor) : EU.apply(aU, cU)), "lastBoundingBox", {
```

#### 787. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12079-L12090` → after: `L12379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12379) · [Before (L12079-L12090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12079-L12090)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && BD(DD, ED)
-       }(ED, DD), aD = ED, kD = [{
+       return jU(pU, UU), aU = pU, XU = [{
```

#### 788. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12094` → after: `L12383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12383) · [Before (L12094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12094)

```diff
-           return "vertical" === aD && (0, AD.E)(DD.props.height) ? {
+           return "vertical" === aU && (0, IU.y)(UU.props.height) ? {
```

#### 789. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12180-L12187` → after: `L12469-L12470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12469-L12470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12469-L12470) · [Before (L12180-L12187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12180-L12187)

```diff
-           }, function(DD, ED) {
-             if (cD.isValidElement(DD)) return cD.cloneElement(DD, ED);
-             if ("function" === typeof DD) return cD.createElement(DD, ED);
-             ED.ref;
-             var aD = XD(ED, GD);
-             return cD.createElement(MD, aD)
-           }(aD, KD(KD({}, this.props), {}, {
-             payload: (0, PD.e)(nD, vD, oD)
+           }, gU(aU, uU(uU({}, this.props), {}, {
+             payload: (0, ZU.c)(sU, HU, oU)
```

#### 790. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12202` → after: `L12485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12485) · [Before (L12202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12202)

```diff
-   8861: (DD, ED, aD) => {
+   8955: (UU, pU, aU) => {
```

#### 791. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12206-L12208` → after: `L12489-L12491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12489-L12491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12489-L12491) · [Before (L12206-L12208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12206-L12208)

```diff
-     var cD = aD(8868),
-       mD = aD(70),
-       kD = aD(8872),
+     var EU = aU(8964),
+       cU = aU(76),
+       XU = aU(8969),
```

#### 792. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12210-L12212` → after: `L12493-L12495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12493-L12495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12493-L12495) · [Before (L12210-L12212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12210-L12212)

```diff
-       vD = aD(8966),
-       nD = aD(9250),
-       sD = aD(9258);
+       HU = aU(9051),
+       sU = aU(9297),
+       hU = aU(9306);
```

#### 793. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12246-L12258` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12529) · [Before (L12246-L12258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12246-L12258)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != ID(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != ID(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == ID(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = MU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 794. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12267-L12293` → after: `L12543-L12558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12543-L12558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12543-L12558) · [Before (L12267-L12293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12267-L12293)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (11 more removed lines; see GitHub link above)
+       if ("object" != DU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != DU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ 
+     function VU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function bU(UU, pU) {
+       if (UU) {
```

#### 795. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12296-L12301` → after: `L12561-L12562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12561-L12562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12561-L12562) · [Before (L12296-L12301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12296-L12301)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return FD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? CU(UU, pU) : void 0
+       }
```

#### 796. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12329` → after: `L12619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12619) · [Before (L12329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12329)

```diff
-         GD = DD.cW,
+         ZU = UU.mV,
```

#### 797. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12342` → after: `L12632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12632) · [Before (L12342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12342)

```diff
-       var rD = CD((0, mD.useState)({
+       var YU, NU, LU = (0, cU.useState)({
```

#### 798. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12345` → after: `L12635-L12636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12635-L12636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12635-L12636) · [Before (L12345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12345)

```diff
-         }), 2),
+         }),
+         GU = (NU = 2, TU(YU = LU) || rU(YU, NU) || bU(YU, NU) || VU()),
```

#### 799. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12352` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12643) · [Before (L12352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12352)

```diff
-             return aD.containerWidth === cD && aD.containerHeight === mD ? aD : {
+             return aU.containerWidth === EU && aU.containerHeight === cU ? aU : {
```

#### 800. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12382-L12386` → after: `L12673-L12677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12673-L12677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12673-L12677) · [Before (L12382-L12386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12382-L12386)

```diff
-         (0, nD.e)((0, vD.I)(SD) || (0, vD.I)(jD), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", SD, jD), (0, nD.e)(!aD || aD > 0, "The aspect(%s) must be greater than zero.", aD);
-         var cD = (0, vD.I)(SD) ? DD : SD,
-           kD = (0, vD.I)(jD) ? ED : jD;
-         aD && aD > 0 && (cD ? kD = cD / aD : kD && (cD = kD * aD), WD && kD > WD && (kD = WD)), (0, nD.e)(cD > 0 || kD > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       … [truncated]
-         var TD = !Array.isArray(wD) && (0, sD.k)(wD.type).endsWith("Chart");
+         (0, sU.e)((0, HU.B)(nU) || (0, HU.B)(KU), "The width(%s) and height(%s) are both fixed numbers,\n       maybe you don't need to use a ResponsiveContainer.", nU, KU), (0, sU.e)(!aU || aU > 0, "The aspect(%s) must be greater than zero.", aU);
+         var EU = (0, HU.B)(nU) ? UU : nU,
+           XU = (0, HU.B)(KU) ? pU : KU;
+         aU && aU > 0 && (EU ? XU = EU / aU : XU && (EU = XU * aU), qU && XU > qU && (XU = qU)), (0, sU.e)(EU > 0 || XU > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       … [truncated]
+         var dU = !Array.isArray(lU) && (0, hU.l)(lU.type).endsWith("Chart");
```

#### 801. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12415` → after: `L12706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12706) · [Before (L12415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12415)

```diff
-   9926: (DD, ED, aD) => {
+   10036: (UU, pU, aU) => {
```

#### 802. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12417` → after: `L12708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12708) · [Before (L12417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12417)

```diff
-       c: () => xD
+       e: () => ap
```

#### 803. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12419-L12420` → after: `L12710-L12711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12710-L12711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12710-L12711) · [Before (L12419-L12420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12419-L12420)

```diff
-     var cD = aD(70),
-       mD = aD(9241),
+     var EU = aU(76),
+       cU = aU(9292),
```

#### 804. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12422-L12426` → after: `L12713-L12717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12713-L12717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12713-L12717) · [Before (L12422-L12426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12422-L12426)

```diff
-       TD = aD(8868),
-       vD = aD(8966),
-       nD = aD(9781),
-       sD = aD(9258),
-       ID = aD(9935);
+       dU = aU(8964),
+       HU = aU(9051),
+       sU = aU(9882),
+       hU = aU(9306),
+       DU = aU(10038);
```

#### 805. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12437-L12463` → after: `L12728-L12736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12728-L12736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12728-L12736) · [Before (L12437-L12463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12437-L12463)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (11 more removed lines; see GitHub link above)
+       return bU(UU) || VU(UU, pU) || MU(UU, pU) || nU()
+     }
+ 
+     function nU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function MU(UU, pU) {
+       if (UU) {
```

#### 806. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12466-L12471` → after: `L12739-L12740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12739-L12740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12739-L12740) · [Before (L12466-L12471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12466-L12471)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? KU(UU, pU) : void 0
+       }
```

#### 807. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12488-L12498` → after: `L12790-L12802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12790-L12802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12790-L12802) · [Before (L12488-L12498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12488-L12498)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != uD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != uD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == uD(ED) ? ED : ED + ""
+       var pU = fU(UU, "string");
+       return "symbol" == vU(pU) ? pU : pU + ""
+     }
+ 
+     function fU(UU, pU) {
+       if ("object" != vU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != vU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 808. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12517-L12521` → after: `L12825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12825) · [Before (L12517-L12521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12517-L12521)

```diff
-         ! function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, DD), this.num = ED, this.unit = aD, this.num = ED, this.unit = aD, Number.isNaN(ED) && (this.unit = ""), "" === aD || eD.test(aD) || (this.num = NaN, this.unit = ""), wD.includes(aD) && (this.num = function(DD, ED) {
-           return DD * WD[ED]
-         }(ED, aD), this.unit = "px")
+         CU(this, UU), this.num = pU, this.unit = aU, this.num = pU, this.unit = aU, Number.isNaN(pU) && (this.unit = ""), "" === aU || lU.test(aU) || (this.num = NaN, this.unit = ""), PU.includes(aU) && (this.num = ZU(pU, aU), this.unit = "px")
```

#### 809. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12526` → after: `L12830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12830) · [Before (L12526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12526)

```diff
-           var aD, cD = yD(null !== (aD = bD.exec(ED)) && void 0 !== aD ? aD : [], 3),
+           var aU, EU = AU(null !== (aU = RU.exec(pU)) && void 0 !== aU ? aU : [], 3),
```

#### 810. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12529` → after: `L12833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12833) · [Before (L12529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12529)

```diff
-           return new DD(parseFloat(mD), null !== kD && void 0 !== kD ? kD : "")
+           return new UU(parseFloat(cU), null !== XU && void 0 !== XU ? XU : "")
```

#### 811. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12570` → after: `L12874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12874) · [Before (L12570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12570)

```diff
-         var aD, cD = yD(null !== (aD = jD.exec(ED)) && void 0 !== aD ? aD : [], 4),
+         var aU, EU = AU(null !== (aU = WU.exec(pU)) && void 0 !== aU ? aU : [], 4),
```

#### 812. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12574-L12575` → after: `L12878-L12879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12878-L12879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12878-L12879) · [Before (L12574-L12575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12574-L12575)

```diff
-           vD = AD.parse(null !== mD && void 0 !== mD ? mD : ""),
-           nD = AD.parse(null !== TD && void 0 !== TD ? TD : ""),
+           HU = xU.parse(null !== cU && void 0 !== cU ? cU : ""),
+           sU = xU.parse(null !== dU && void 0 !== dU ? dU : ""),
```

#### 813. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12581` → after: `L12885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12885) · [Before (L12581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12581)

```diff
-         var ID, uD = yD(null !== (ID = VD.exec(ED)) && void 0 !== ID ? ID : [], 4),
+         var DU, vU = AU(null !== (DU = qU.exec(pU)) && void 0 !== DU ? DU : [], 4),
```

#### 814. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12585-L12586` → after: `L12889-L12890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12889-L12890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12889-L12890) · [Before (L12585-L12586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12585-L12586)

```diff
-           eD = AD.parse(null !== SD && void 0 !== SD ? SD : ""),
-           bD = AD.parse(null !== FD && void 0 !== FD ? FD : ""),
+           VU = xU.parse(null !== nU && void 0 !== nU ? nU : ""),
+           bU = xU.parse(null !== KU && void 0 !== KU ? KU : ""),
```

#### 815. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12597-L12601` → after: `L12909-L12915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12909-L12915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12909-L12915) · [Before (L12597-L12601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12597-L12601)

```diff
-       return ED = function(DD) {
-         for (var ED = DD; ED.includes("(");) {
-           var aD = yD(ND.exec(ED), 2)[1];
-           ED = ED.replace(ND, PD(aD))
-         }
+       return pU = zU(pU = uU(pU))
+     }
+ 
+     function NU(UU) {
+       try {
+         return YU(UU)
+       } catch (pU) {
```

#### 816. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12603` → after: `L12917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12917) · [Before (L12603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12603)

```diff
-       }(ED), ED = PD(ED)
+       }
```

#### 817. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12607-L12613` → after: `L12921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12921) · [Before (L12607-L12613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12607-L12613)

```diff
-       var ED = function(DD) {
-         try {
-           return GD(DD)
-         } catch (ED) {
-           return MD
-         }
-       }(DD.slice(5, -1));
+       var pU = NU(UU.slice(5, -1));
```

#### 818. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12631-L12639` → after: `L12939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12939) · [Before (L12631-L12639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12631-L12639)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = eU(UU, pU);
```

#### 819. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12648-L12674` → after: `L12948-L12966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12948-L12966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12948-L12966) · [Before (L12648-L12674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12648-L12674)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (11 more removed lines; see GitHub link above)
+       if (null == UU) return {};
+       var aU = {};
+       for (var EU in UU)
+         if (Object.prototype.hasOwnProperty.call(UU, EU)) {
+           if (pU.indexOf(EU) >= 0) continue;
+           aU[EU] = UU[EU]
+         } return aU
+     }
+ 
+     function QU(UU, pU) {
+       return oU(UU) || kU(UU, pU) || JU(UU, pU) || tU()
+     }
+ 
+     function tU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 820. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12677-L12682` → after: `L12969-L12970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12969-L12970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L12969-L12970) · [Before (L12677-L12682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12677-L12682)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return BD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? yU(UU, pU) : void 0
+       }
```

#### 821. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12701` → after: `L13018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13018) · [Before (L12701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12701)

```diff
-                 width: (0, ID.d)(DD, cD).width
+                 width: (0, DU.g)(UU, EU).width
```

#### 822. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12704` → after: `L13021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13021) · [Before (L12704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12704)

```diff
-             spaceWidth: aD ? 0 : (0, ID.d)("\xa0", cD).width
+             spaceWidth: aU ? 0 : (0, DU.g)("\xa0", EU).width
```

#### 823. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12722-L12723` → after: `L13092-L13093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13092-L13093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13092-L13093) · [Before (L12722-L12723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12722-L12723)

```diff
-         if ((ED || aD) && !nD.e.isSsr) {
-           var sD = RD({
+         if ((pU || aU) && !sU.b.isSsr) {
+           var HU, hU, DU = mU({
```

#### 824. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12728-L12780` → after: `L13098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13098) · [Before (L12728-L12780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12728-L12780)

```diff
-           return sD ? function(DD, ED, aD, cD, mD) {
-             var kD = DD.maxLines,
-               TD = DD.children,
-               nD = DD.style,
-               sD = DD.breakAll,
-               ID = (0, vD.E)(kD),
-               uD = TD,
-               yD = function() {
-                 return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : []).reduce((function(DD, ED) {
-                   var kD = ED.word,
-                     TD = ED.width,
-                     vD = DD[DD.length - 1];
-                   if (vD && (null == cD || mD || vD.width + TD + aD < Number(cD))) vD.words.push(kD), vD.width += TD + aD;
-                   else {
-                     var nD = {
-                       words: [kD],
- ... (37 more removed lines; see GitHub link above)
+           return DU ? (HU = DU.wordsWithComputedWidth, hU = DU.spaceWidth, wU({
```

#### 825. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12785` → after: `L13103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13103) · [Before (L12785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12785)

```diff
-           }, sD.wordsWithComputedWidth, sD.spaceWidth, ED, aD) : XD(cD)
+           }, HU, hU, pU, aU)) : OU(EU)
```

#### 826. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12806` → after: `L13124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13124) · [Before (L12806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12806)

```diff
-           WD = void 0 === bD ? LD : bD,
+           TU = void 0 === rU ? pp : rU,
```

#### 827. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12824-L12826` → after: `L13142-L13144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13142-L13144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13142-L13144) · [Before (L12824-L12826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12824-L12826)

```diff
-         if (!(0, vD.C)(aD) || !(0, vD.C)(kD)) return null;
-         var JD, RD = aD + ((0, vD.E)(AD) ? AD : 0),
-           XD = kD + ((0, vD.E)(PD) ? PD : 0);
+         if (!(0, HU.w)(aU) || !(0, HU.w)(XU)) return null;
+         var ZU, xU = aU + ((0, HU.y)(qU) ? qU : 0),
+           zU = XU + ((0, HU.y)(lU) ? lU : 0);
```

#### 828. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12841` → after: `L13159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13159) · [Before (L12841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12841)

```diff
-           xD.push("scale(".concat(((0, vD.E)(zD) ? zD / iD : 1) / iD, ")"))
+           BU.push("scale(".concat(((0, HU.y)(YU) ? YU / uU : 1) / uU, ")"))
```

#### 829. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12843` → after: `L13161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13161) · [Before (L12843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12843)

```diff
-         return ND && xD.push("rotate(".concat(ND, ", ").concat(RD, ", ").concat(XD, ")")), xD.length && (BD.transform = xD.join(" ")), cD.createElement("text", QD({}, (0, sD.e)(BD, !0), {
+         return RU && BU.push("rotate(".concat(RU, ", ").concat(xU, ", ").concat(zU, ")")), BU.length && (IU.transform = BU.join(" ")), EU.createElement("text", iU({}, (0, hU.c)(IU, !0), {
```

#### 830. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12848` → after: `L13166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13166) · [Before (L12848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12848)

```diff
-           fill: WD.includes("url") ? LD : WD
+           fill: TU.includes("url") ? pp : TU
```

#### 831. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12853` → after: `L13171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13171) · [Before (L12853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12853)

```diff
-             dy: 0 === ED ? JD : ID,
+             dy: 0 === pU ? ZU : DU,
```

#### 832. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12859` → after: `L13177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13177) · [Before (L12859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12859)

```diff
-   9777: (DD, ED, aD) => {
+   9877: (UU, pU, aU) => {
```

#### 833. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12861` → after: `L13179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13179) · [Before (L12861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12861)

```diff
-       e: () => ZD
+       c: () => Vp
```

#### 834. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12863-L12864` → after: `L13181-L13182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13181-L13182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13181-L13182) · [Before (L12863-L12864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12863-L12864)

```diff
-     var cD = aD(70),
-       mD = aD(9339),
+     var EU = aU(76),
+       cU = aU(9388),
```

#### 835. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12866` → after: `L13184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13184) · [Before (L12866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12866)

```diff
-       TD = aD(9241),
+       dU = aU(9292),
```

#### 836. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12868-L12869` → after: `L13186-L13187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13186-L13187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13186-L13187) · [Before (L12868-L12869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12868-L12869)

```diff
-       nD = aD(8868),
-       sD = aD(8966);
+       sU = aU(8964),
+       hU = aU(9051);
```

#### 837. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12890-L12916` → after: `L13208-L13216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13208-L13216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13208-L13216) · [Before (L12890-L12916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12890-L12916)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         var aD = null == DD ? null : "undefined" != typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
-         if (null != aD) {
-           var cD, mD, kD, TD, vD = [],
-             nD = !0,
-             sD = !1;
-           try {
-             if (kD = (aD = aD.call(DD)).next, 0 === ED) {
-               if (Object(aD) !== aD) return;
-               nD = !1
-             } else
-               for (; !(nD = (cD = kD.call(aD)).done) && (vD.push(cD.value), vD.length !== ED); nD = !0);
-           } catch (DD) {
-             sD = !0, mD = DD
- ... (11 more removed lines; see GitHub link above)
+       return bU(UU) || VU(UU, pU) || MU(UU, pU) || nU()
+     }
+ 
+     function nU() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function MU(UU, pU) {
+       if (UU) {
```

#### 838. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12919-L12924` → after: `L13219-L13220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13219-L13220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13219-L13220) · [Before (L12919-L12924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12919-L12924)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? KU(UU, pU) : void 0
+       }
```

#### 839. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12957-L12969` → after: `L13282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13282) · [Before (L12957-L12969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12957-L12969)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != ID(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != ID(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == ID(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = fU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 840. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L12978` → after: `L13291-L13307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13291-L13307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13291-L13307) · [Before (L12978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L12978)

```diff
-       return Array.isArray(DD) && (0, sD.C)(DD[0]) && (0, sD.C)(DD[1]) ? DD.join(" ~ ") : DD
+       var pU = WU(UU, "string");
+       return "symbol" == DU(pU) ? pU : pU + ""
+     }
+ 
+     function WU(UU, pU) {
+       if ("object" != DU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != DU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ 
+     function qU(UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 841. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13009` → after: `L13338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13338) · [Before (L13009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13009)

```diff
-         QD = HD ? AD : "",
+         xU = ZU ? WU : "",
```

#### 842. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13023` → after: `L13352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13352) · [Before (L13023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13023)

```diff
-       }, cD.isValidElement(QD) ? QD : "".concat(QD)), function() {
+       }, EU.isValidElement(xU) ? xU : "".concat(xU)), function() {
```

#### 843. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13049` → after: `L13378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13378) · [Before (L13049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13049)

```diff
-             }, (0, sD.C)(ID) ? cD.createElement("span", {
+             }, (0, hU.w)(DU) ? EU.createElement("span", {
```

#### 844. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13051` → after: `L13380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13380) · [Before (L13051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13051)

```diff
-             }, ID) : null, (0, sD.C)(ID) ? cD.createElement("span", {
+             }, DU) : null, (0, hU.w)(DU) ? EU.createElement("span", {
```

#### 845. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13080-L13092` → after: `L13409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13409) · [Before (L13080-L13092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13080-L13092)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != bD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != bD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == bD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = PU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 846. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13108` → after: `L13441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13441) · [Before (L13108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13108)

```diff
-       return (0, nD.d)(wD, WD(WD(WD(WD({}, "".concat(wD, "-right"), (0, sD.E)(aD) && ED && (0, sD.E)(ED.x) && aD >= ED.x), "".concat(wD, "-left"), (0, sD.E)(aD) && ED && (0, sD.E)(ED.x) && aD < ED.x), "".concat(wD, "-bottom"), (0, sD.E)(cD) && ED && (0, sD.E)(ED.y) && cD >= ED.y) … [truncated]
+       return (0, sU.d)(ZU, FU(FU(FU(FU({}, "".concat(ZU, "-right"), (0, hU.y)(aU) && pU && (0, hU.y)(pU.x) && aU >= pU.x), "".concat(ZU, "-left"), (0, hU.y)(aU) && pU && (0, hU.y)(pU.x) && aU < pU.x), "".concat(ZU, "-bottom"), (0, hU.y)(EU) && pU && (0, hU.y)(pU.y) && EU >= pU.y) … [truncated]
```

#### 847. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13121` → after: `L13454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13454) · [Before (L13121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13121)

```diff
-       if (kD && (0, sD.E)(kD[cD])) return kD[cD];
+       if (XU && (0, hU.y)(XU[EU])) return XU[EU];
```

#### 848. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13124` → after: `L13457-L13508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13457-L13508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13457-L13508) · [Before (L13124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13124)

```diff
-       return ED[cD] ? TD[cD] ? uD : yD : TD[cD] ? uD < nD[cD] ? Math.max(yD, nD[cD]) : Math.max(uD, nD[cD]) : yD + vD > nD[cD] + ID ? Math.max(uD, nD[cD]) : Math.max(yD, nD[cD])
+       return pU[EU] ? dU[EU] ? vU : AU : dU[EU] ? vU < sU[EU] ? Math.max(AU, sU[EU]) : Math.max(vU, sU[EU]) : AU + HU > sU[EU] + DU ? Math.max(vU, sU[EU]) : Math.max(AU, sU[EU])
+     }
+ 
+     function uU(UU) {
+       var pU = UU.translateX,
+         aU = UU.translateY;
+       return {
+         transform: UU.useTranslate3d ? "translate3d(".concat(pU, "px, ").concat(aU, "px, 0)") : "translate(".concat(pU, "px, ").concat(aU, "px)")
+       }
+     }
+ 
+     function YU(UU) {
+       var pU, aU, EU = UU.allowEscapeViewBox,
+         cU = UU.coordinate,
+         XU = UU.offsetTopLeft,
+         dU = UU.position,
+ ... (36 more added lines; see GitHub link above)
```

#### 849. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13165-L13174` → after: `L13553-L13561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13553-L13561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13553-L13561) · [Before (L13165-L13174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13165-L13174)

```diff
-     function HD(DD, ED, aD) {
-       return ED = rD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === ND(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, QD() ? Reflect.construct(ED, aD || [], rD(DD).constructor) : ED.apply(DD, aD))
+     function jU(UU, pU) {
+       if (pU && ("object" === NU(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return eU(UU)
+     }
+ 
+     function eU(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 850. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13208-L13218` → after: `L13608-L13620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13608-L13620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13608-L13620) · [Before (L13208-L13218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13208-L13218)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != ND(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != ND(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == ND(ED) ? ED : ED + ""
+       var pU = gU(UU, "string");
+       return "symbol" == NU(pU) ? pU : pU + ""
+     }
+ 
+     function gU(UU, pU) {
+       if ("object" != NU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != NU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 851. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13222-L13225` → after: `L13624-L13625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13624-L13625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13624-L13625) · [Before (L13222-L13225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13222-L13225)

```diff
-           var DD;
-           ! function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, ED);
+           var UU, aU, EU, cU;
+           SU(this, pU);
```

#### 852. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13227` → after: `L13627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13627) · [Before (L13227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13227)

```diff
-           return BD(DD = HD(this, ED, [].concat(cD)), "state", {
+           return aU = this, EU = pU, cU = [].concat(dU), EU = tU(EU), kU(UU = jU(aU, QU() ? Reflect.construct(EU, cU || [], tU(aU).constructor) : EU.apply(aU, cU)), "state", {
```

#### 853. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13242-L13243` → after: `L13642-L13643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13642-L13643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13642-L13643) · [Before (L13242-L13243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13242-L13243)

```diff
-                 x: null !== (aD = null === (cD = DD.props.coordinate) || void 0 === cD ? void 0 : cD.x) && void 0 !== aD ? aD : 0,
-                 y: null !== (mD = null === (kD = DD.props.coordinate) || void 0 === kD ? void 0 : kD.y) && void 0 !== mD ? mD : 0
+                 x: null !== (aU = null === (EU = UU.props.coordinate) || void 0 === EU ? void 0 : EU.x) && void 0 !== aU ? aU : 0,
+                 y: null !== (cU = null === (XU = UU.props.coordinate) || void 0 === XU ? void 0 : XU.y) && void 0 !== cU ? cU : 0
```

#### 854. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13248-L13259` → after: `L13648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13648) · [Before (L13248-L13259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13248-L13259)

```diff
-         return function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           DD.prototype = Object.create(ED && ED.prototype, {
-             constructor: {
-               value: DD,
-               writable: !0,
-               configurable: !0
-             }
-           }), Object.defineProperty(DD, "prototype", {
-             writable: !1
-           }), ED && qD(DD, ED)
-         }(ED, DD), aD = ED, (mD = [{
+         return JU(pU, UU), aU = pU, (cU = [{
```

#### 855. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13312-L13359` → after: `L13701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13701) · [Before (L13312-L13359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13312-L13359)

```diff
-               VD = function(DD) {
-                 var ED, aD, cD = DD.allowEscapeViewBox,
-                   mD = DD.coordinate,
-                   kD = DD.offsetTopLeft,
-                   TD = DD.position,
-                   vD = DD.reverseDirection,
-                   nD = DD.tooltipBox,
-                   sD = DD.useTranslate3d,
-                   ID = DD.viewBox;
-                 return {
-                   cssProperties: nD.height > 0 && nD.width > 0 && mD ? function(DD) {
-                     var ED = DD.translateX,
-                       aD = DD.translateY;
-                     return {
-                       transform: DD.useTranslate3d ? "translate3d(".concat(ED, "px, ").concat(aD, "px, 0)") : "translate(".concat(ED, "px, ").concat(aD, "px)")
-                     }
- ... (32 more removed lines; see GitHub link above)
+               bU = YU({
```

#### 856. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13394-L13395` → after: `L13736-L13737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13736-L13737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13736-L13737) · [Before (L13394-L13395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13394-L13395)

```diff
-       XD = aD(9781),
-       oD = aD(9788);
+       wU = aU(9882),
+       OU = aU(9884);
```

#### 857. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13435-L13444` → after: `L13781-L13789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13781-L13789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13781-L13789) · [Before (L13435-L13444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13435-L13444)

```diff
-     function fD(DD, ED, aD) {
-       return ED = hD(ED),
-         function(DD, ED) {
-           if (ED && ("object" === LD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return function(DD) {
-             if (void 0 === DD) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-             return DD
-           }(DD)
-         }(DD, lD() ? Reflect.construct(ED, aD || [], hD(DD).constructor) : ED.apply(DD, aD))
+     function Xp(UU, pU) {
+       if (pU && ("object" === Up(pU) || "function" === typeof pU)) return pU;
+       if (void 0 !== pU) throw new TypeError("Derived constructors may only return object or undefined");
+       return dp(UU)
+     }
+ 
+     function dp(UU) {
+       if (void 0 === UU) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
+       return UU
```

#### 858. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13478-L13488` → after: `L13836-L13848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13836-L13848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13836-L13848) · [Before (L13478-L13488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13478-L13488)

```diff
-       var ED = function(DD, ED) {
-         if ("object" != LD(DD) || !DD) return DD;
-         var aD = DD[Symbol.toPrimitive];
-         if (void 0 !== aD) {
-           var cD = aD.call(DD, ED || "default");
-           if ("object" != LD(cD)) return cD;
-           throw new TypeError("@@toPrimitive must return a primitive value.")
-         }
-         return ("string" === ED ? String : Number)(DD)
-       }(DD, "string");
-       return "symbol" == LD(ED) ? ED : ED + ""
+       var pU = np(UU, "string");
+       return "symbol" == Up(pU) ? pU : pU + ""
+     }
+ 
+     function np(UU, pU) {
+       if ("object" != Up(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != Up(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 859. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13496-L13498` → after: `L13860-L13861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13860-L13861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13860-L13861) · [Before (L13496-L13498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13496-L13498)

```diff
-         return function(DD, ED) {
-           if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-         }(this, ED), fD(this, ED, arguments)
+         return Ep(this, pU), UU = this, EU = arguments, aU = sp(aU = pU), Xp(UU, Hp() ? Reflect.construct(aU, EU || [], sp(UU).constructor) : aU.apply(UU, EU));
+         var UU, aU, EU
```

#### 860. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13500-L13511` → after: `L13863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13863) · [Before (L13500-L13511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13500-L13511)

```diff
-       return function(DD, ED) {
-         if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-         DD.prototype = Object.create(ED && ED.prototype, {
-           constructor: {
-             value: DD,
-             writable: !0,
-             configurable: !0
-           }
-         }), Object.defineProperty(DD, "prototype", {
-           writable: !1
-         }), ED && YD(DD, ED)
-       }(ED, DD), aD = ED, (mD = [{
+       return hp(pU, UU), aU = pU, (cU = [{
```

#### 861. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13532-L13533` → after: `L13884-L13885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13884-L13885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13884-L13885) · [Before (L13532-L13533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13532-L13533)

```diff
-             WD = null !== yD && void 0 !== yD ? yD : [];
-           sD && WD.length && (WD = (0, oD.e)(yD.filter((function(ED) {
+             rU = null !== AU && void 0 !== AU ? AU : [];
+           hU && rU.length && (rU = (0, OU.c)(AU.filter((function(pU) {
```

#### 862. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13551-L13553` → after: `L13903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13903) · [Before (L13551-L13553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13551-L13553)

```diff
-           }, function(DD, ED) {
-             return cD.isValidElement(DD) ? cD.cloneElement(DD, ED) : "function" === typeof DD ? cD.createElement(DD, ED) : cD.createElement(eD, ED)
-           }(vD, iD(iD({}, this.props), {}, {
+           }, Kp(HU, ap(ap({}, this.props), {}, {
```

#### 863. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13578` → after: `L13928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13928) · [Before (L13578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13578)

```diff
-       isAnimationActive: !XD.e.isSsr,
+       isAnimationActive: !wU.b.isSsr,
```

#### 864. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13598` → after: `L13948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13948) · [Before (L13598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13598)

```diff
-   9772: (DD, ED, aD) => {
+   9868: (UU, pU, aU) => {
```

#### 865. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13600` → after: `L13950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13950) · [Before (L13600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13600)

```diff
-       b: () => sD
+       e: () => DU
```

#### 866. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13602-L13604` → after: `L13952-L13954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13952-L13954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13952-L13954) · [Before (L13602-L13604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13602-L13604)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(9258),
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(9306),
```

#### 867. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13619-L13627` → after: `L13969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13969) · [Before (L13619-L13627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13619-L13627)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = hU(UU, pU);
```

#### 868. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13641` → after: `L13993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13993) · [Before (L13641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13641)

```diff
-       }, (0, kD.e)(ID, !0), {
+       }, (0, XU.c)(DU, !0), {
```

#### 869. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13646` → after: `L13998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R13998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L13998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L13998) · [Before (L13646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13646)

```diff
-   9767: (DD, ED, aD) => {
+   9862: (UU, pU, aU) => {
```

#### 870. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13648` → after: `L14000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14000) · [Before (L13648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13648)

```diff
-       b: () => sD
+       d: () => DU
```

#### 871. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13650-L13652` → after: `L14002-L14004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14002-L14004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14002-L14004) · [Before (L13650-L13652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13650-L13652)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(9258),
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(9306),
```

#### 872. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13667-L13675` → after: `L14019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14019) · [Before (L13667-L13675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13667-L13675)

```diff
-       var aD, cD, mD = function(DD, ED) {
-         if (null == DD) return {};
-         var aD = {};
-         for (var cD in DD)
-           if (Object.prototype.hasOwnProperty.call(DD, cD)) {
-             if (ED.indexOf(cD) >= 0) continue;
-             aD[cD] = DD[cD]
-           } return aD
-       }(DD, ED);
+       var aU, EU, cU = hU(UU, pU);
```

#### 873. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13700` → after: `L14054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14054) · [Before (L13700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13700)

```diff
-       return cD.createElement("svg", vD({}, (0, kD.e)(FD, !0, "svg"), {
+       return EU.createElement("svg", HU({}, (0, XU.c)(KU, !0, "svg"), {
```

#### 874. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13709` → after: `L14063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14063) · [Before (L13709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13709)

```diff
-   10146: (DD, ED, aD) => {
+   10254: (UU, pU, aU) => {
```

#### 875. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13711` → after: `L14065-L14066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14065-L14066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14065-L14066) · [Before (L13711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13711)

```diff
-       e: () => bD,
+       b: () => rU,
+       f: () => WU,
```

#### 876. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13713-L13714` → after: `L14068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14068) · [Before (L13713-L13714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13713-L13714)

```diff
-       l: () => KD,
-       o: () => tD,
+       m: () => PU,
```

#### 877. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13716` → after: `L14070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14070) · [Before (L13716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13716)

```diff
-       r: () => GD,
+       q: () => FU,
```

#### 878. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13718-L13720` → after: `L14072-L14074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14072-L14074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14072-L14074) · [Before (L13718-L13720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13718-L13720)

```diff
-       w: () => wD,
-       y: () => PD,
-       B: () => AD
+       v: () => fU,
+       x: () => lU,
+       A: () => qU
```

#### 879. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13722-L13724` → after: `L14076-L14078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14076-L14078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14076-L14078) · [Before (L13722-L13724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13722-L13724)

```diff
-     var cD = aD(70),
-       mD = aD(9763),
-       kD = aD(10154),
+     var EU = aU(76),
+       cU = aU(9860),
+       XU = aU(10256),
```

#### 880. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13726` → after: `L14080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14080) · [Before (L13726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13726)

```diff
-       vD = aD(10067),
+       HU = aU(10172),
```

#### 881. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13728` → after: `L14082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14082) · [Before (L13728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13728)

```diff
-       sD = aD(9039),
+       hU = aU(9103),
```

#### 882. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13739` → after: `L14093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14093) · [Before (L13739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13739)

```diff
-       uD = aD(8966);
+       vU = aU(9051);
```

#### 883. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13784` → after: `L14138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14138) · [Before (L13784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13784)

```diff
-         return (0, uD.j)(DD)
+         return (0, vU.i)(UU)
```

#### 884. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13790` → after: `L14144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14144) · [Before (L13790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13790)

```diff
-         })) || (0, uD.j)(DD)
+         })) || (0, vU.i)(UU)
```

#### 885. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13811` → after: `L14165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14165) · [Before (L13811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13811)

```diff
-   10180: (DD, ED, aD) => {
+   10273: (UU, pU, aU) => {
```

#### 886. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L13815` → after: `L14169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14169) · [Before (L13815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L13815)

```diff
-     var cD = aD(70);
+     var EU = aU(76);
```

#### 887. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14178-L14180` → after: `L14532-L14534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14532-L14534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14532-L14534) · [Before (L14178-L14180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14178-L14180)

```diff
-     var AD = aD(10025),
-       PD = aD(9898),
-       ND = aD(9902);
+     var qU = aU(10133),
+       lU = aU(10005),
+       RU = aU(10012);
```

#### 888. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14191` → after: `L14545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14545) · [Before (L14191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14191)

```diff
-       var aD = (0, PD.e)(!0),
+       var aU = (0, lU.b)(!0),
```

#### 889. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14198` → after: `L14552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14552) · [Before (L14198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14198)

```diff
-         var nD, sD, ID, uD = (vD = (0, AD.b)(vD)).length,
+         var sU, hU, DU, vU = (HU = (0, qU.d)(HU)).length,
```

#### 890. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14203-L14204` → after: `L14557-L14558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14557-L14558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14557-L14558) · [Before (L14203-L14204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14203-L14204)

```diff
-       return DD = "function" === typeof DD ? DD : void 0 === DD ? GD : (0, PD.e)(DD), ED = "function" === typeof ED ? ED : void 0 === ED ? tD : (0, PD.e)(ED), vD.x = function(ED) {
-         return arguments.length ? (DD = "function" === typeof ED ? ED : (0, PD.e)(+ED), vD) : DD
+       return UU = "function" === typeof UU ? UU : void 0 === UU ? FU : (0, lU.b)(UU), pU = "function" === typeof pU ? pU : void 0 === pU ? PU : (0, lU.b)(pU), HU.x = function(pU) {
+         return arguments.length ? (UU = "function" === typeof pU ? pU : (0, lU.b)(+pU), HU) : UU
```

#### 891. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14206` → after: `L14560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14560) · [Before (L14206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14206)

```diff
-         return arguments.length ? (ED = "function" === typeof DD ? DD : (0, PD.e)(+DD), vD) : ED
+         return arguments.length ? (pU = "function" === typeof UU ? UU : (0, lU.b)(+UU), HU) : pU
```

#### 892. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14208` → after: `L14562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14562) · [Before (L14208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14208)

```diff
-         return arguments.length ? (aD = "function" === typeof DD ? DD : (0, PD.e)(!!DD), vD) : aD
+         return arguments.length ? (aU = "function" === typeof UU ? UU : (0, lU.b)(!!UU), HU) : aU
```

#### 893. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14218` → after: `L14572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14572) · [Before (L14218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14218)

```diff
-         mD = (0, PD.e)(!0),
+         cU = (0, lU.b)(!0),
```

#### 894. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14225` → after: `L14579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14579) · [Before (L14225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14225)

```diff
-         var ID, uD, yD, SD, CD, FD = (sD = (0, AD.b)(sD)).length,
+         var DU, vU, AU, nU, MU, KU = (hU = (0, qU.d)(hU)).length,
```

#### 895. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14243-L14244` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14597-L14598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14597-L14598) · [Before (L14243-L14244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14243-L14244)

```diff
-       return DD = "function" === typeof DD ? DD : void 0 === DD ? GD : (0, PD.e)(+DD), ED = "function" === typeof ED ? ED : void 0 === ED ? (0, PD.e)(0) : (0, PD.e)(+ED), aD = "function" === typeof aD ? aD : void 0 === aD ? tD : (0, PD.e)(+aD), sD.x = function(ED) {
-         return arguments.length ? (DD = "function" === typeof ED ? ED : (0, PD.e)(+ED), cD = null, sD) : DD
+       return UU = "function" === typeof UU ? UU : void 0 === UU ? FU : (0, lU.b)(+UU), pU = "function" === typeof pU ? pU : void 0 === pU ? (0, lU.b)(0) : (0, lU.b)(+pU), aU = "function" === typeof aU ? aU : void 0 === aU ? PU : (0, lU.b)(+aU), hU.x = function(pU) {
+         return arguments.length ? (UU = "function" === typeof pU ? pU : (0, lU.b)(+pU), EU = null, hU) : UU
```

#### 896. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14246` → after: `L14600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14600) · [Before (L14246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14246)

```diff
-         return arguments.length ? (DD = "function" === typeof ED ? ED : (0, PD.e)(+ED), sD) : DD
+         return arguments.length ? (UU = "function" === typeof pU ? pU : (0, lU.b)(+pU), hU) : UU
```

#### 897. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14248` → after: `L14602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14602) · [Before (L14248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14248)

```diff
-         return arguments.length ? (cD = null == DD ? null : "function" === typeof DD ? DD : (0, PD.e)(+DD), sD) : cD
+         return arguments.length ? (EU = null == UU ? null : "function" === typeof UU ? UU : (0, lU.b)(+UU), hU) : EU
```

#### 898. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14250` → after: `L14604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14604) · [Before (L14250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14250)

```diff
-         return arguments.length ? (ED = "function" === typeof DD ? DD : (0, PD.e)(+DD), aD = null, sD) : ED
+         return arguments.length ? (pU = "function" === typeof UU ? UU : (0, lU.b)(+UU), aU = null, hU) : pU
```

#### 899. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14252` → after: `L14606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14606) · [Before (L14252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14252)

```diff
-         return arguments.length ? (ED = "function" === typeof DD ? DD : (0, PD.e)(+DD), sD) : ED
+         return arguments.length ? (pU = "function" === typeof UU ? UU : (0, lU.b)(+UU), hU) : pU
```

#### 900. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14254` → after: `L14608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14608) · [Before (L14254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14254)

```diff
-         return arguments.length ? (aD = null == DD ? null : "function" === typeof DD ? DD : (0, PD.e)(+DD), sD) : aD
+         return arguments.length ? (aU = null == UU ? null : "function" === typeof UU ? UU : (0, lU.b)(+UU), hU) : aU
```

#### 901. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14262` → after: `L14616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14616) · [Before (L14262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14262)

```diff
-         return arguments.length ? (mD = "function" === typeof DD ? DD : (0, PD.e)(!!DD), sD) : mD
+         return arguments.length ? (cU = "function" === typeof UU ? UU : (0, lU.b)(!!UU), hU) : cU
```

#### 902. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14269` → after: `L14623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14623) · [Before (L14269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14269)

```diff
-     var QD = aD(9844),
+     var xU = aU(9963),
```
