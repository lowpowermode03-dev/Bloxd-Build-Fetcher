# Changed — Bundle Modifications Report (Part 025 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `25 / 210` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (1210 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 903. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14271` → after: `L14625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14625) · [Before (L14271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14271)

```diff
-       qD = aD(9091),
+       BU = aU(9141),
```

#### 904. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14273-L14276` → after: `L14627-L14630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14627-L14630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14627-L14630) · [Before (L14273-L14276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14273-L14276)

```diff
-       JD = aD(8868),
-       RD = aD(9278),
-       XD = aD(9258),
-       oD = aD(8966);
+       YU = aU(8964),
+       NU = aU(9336),
+       LU = aU(9306),
+       GU = aU(9051);
```

#### 905. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14320-L14332` → after: `L14674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14674) · [Before (L14320-L14332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14320-L14332)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != LD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != LD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == LD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = tU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 906. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14396-L14400` → after: `L14759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14759) · [Before (L14396-L14400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14396-L14400)

```diff
-           ID = function(DD, ED) {
-             if (BD()(DD)) return DD;
-             var aD = "curve".concat(rD()(DD));
-             return "curveMonotone" !== aD && "curveBump" !== aD || !ED ? lD[aD] || yD : lD["".concat(aD).concat("vertical" === ED ? "Y" : "X")]
-           }(cD, vD),
+           DU = mU(EU, HU),
```

#### 907. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14419` → after: `L14778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14778) · [Before (L14419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14419)

```diff
-         return (ED = "vertical" === vD && (0, oD.E)(TD) ? HD().y(UD).x1(YD).x0(TD) : (0, oD.E)(TD) ? HD().x(YD).y1(UD).y0(TD) : KD().x(YD).y(UD)).defined(hD).curve(ID), ED(uD)
+         return (pU = "vertical" === HU && (0, GU.y)(dU) ? ZU().y(gU).x1(oU).x0(dU) : (0, GU.y)(dU) ? ZU().x(oU).y1(gU).y0(dU) : IU().x(oU).y(gU)).defined(kU).curve(DU), pU(vU)
```

#### 908. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14428` → after: `L14787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14787) · [Before (L14428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14428)

```diff
-         return cD.createElement("path", xD({}, (0, XD.e)(DD, !1), (0, RD.l)(DD), {
+         return EU.createElement("path", iU({}, (0, LU.c)(UU, !1), (0, NU.o)(UU), {
```

#### 909. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14435` → after: `L14794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14794) · [Before (L14435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14435)

```diff
-   9906: (DD, ED, aD) => {
+   10016: (UU, pU, aU) => {
```

#### 910. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14437` → after: `L14796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14796) · [Before (L14437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14437)

```diff
-       c: () => nD
+       e: () => sU
```

#### 911. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14439-L14442` → after: `L14798-L14801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14798-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14798-L14801) · [Before (L14439-L14442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14439-L14442)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(9278),
-       TD = aD(9258);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(9336),
+       dU = aU(9306);
```

#### 912. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14459` → after: `L14818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14818) · [Before (L14459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14459)

```diff
-       return ED === +ED && aD === +aD && nD === +nD ? cD.createElement("circle", vD({}, (0, TD.e)(DD, !1), (0, kD.l)(DD), {
+       return pU === +pU && aU === +aU && sU === +sU ? EU.createElement("circle", HU({}, (0, dU.c)(UU, !1), (0, XU.o)(UU), {
```

#### 913. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14467` → after: `L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14826) · [Before (L14467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14467)

```diff
-   9914: (DD, ED, aD) => {
+   10024: (UU, pU, aU) => {
```

#### 914. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14469-L14470` → after: `L14828-L14829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14828-L14829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14828-L14829) · [Before (L14469-L14470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14469-L14470)

```diff
-       b: () => VD,
-       d: () => FD
+       c: () => WU,
+       f: () => TU
```

#### 915. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14472-L14475` → after: `L14831-L14834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14831-L14834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14831-L14834) · [Before (L14472-L14475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14472-L14475)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(9922),
-       TD = aD(9258);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(10032),
+       dU = aU(9306);
```

#### 916. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14496-L14522` → after: `L14859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14859) · [Before (L14496-L14522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14496-L14522)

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
+       if (UU) {
```

#### 917. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14525-L14530` → after: `L14862-L14863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14862-L14863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14862-L14863) · [Before (L14525-L14530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14525-L14530)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return ID(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? vU(UU, pU) : void 0
+       }
```

#### 918. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14563-L14575` → after: `L14925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14925) · [Before (L14563-L14575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14563-L14575)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != vD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != vD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == vD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = bU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 919. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14588` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14954) · [Before (L14588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14588)

```diff
-           for (var ID = [0, 0, 0, 0], uD = 0; uD < 4; uD++) ID[uD] = mD[uD] > TD ? TD : mD[uD];
+           for (var DU = [0, 0, 0, 0], vU = 0; vU < 4; vU++) DU[vU] = cU[vU] > dU ? dU : cU[vU];
```

#### 920. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14626` → after: `L14992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14992) · [Before (L14626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14626)

```diff
-         var ED = yD(yD({}, jD), DD),
+         var pU, aU, HU = KU(KU({}, fU), UU),
```

#### 921. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14628` → after: `L14994-L14995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R14994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L14994-L14995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L14994-L14995) · [Before (L14628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14628)

```diff
-           vD = sD((0, cD.useState)(-1), 2),
+           MU = (0, EU.useState)(-1),
+           VU = (aU = 2, nU(pU = MU) || AU(pU, aU) || DU(pU, aU) || hU()),
```

#### 922. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14650` → after: `L15017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15017) · [Before (L14650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14650)

```diff
-         return ND ? cD.createElement(kD.b, {
+         return zU ? EU.createElement(XU.c, {
```

#### 923. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14672` → after: `L15039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15039) · [Before (L14672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14672)

```diff
-           return cD.createElement(kD.b, {
+           return EU.createElement(XU.c, {
```

#### 924. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14677` → after: `L15044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15044) · [Before (L14677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14677)

```diff
-             Fy: AD,
+             nA: ZU,
```

#### 925. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14681` → after: `L15048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15048) · [Before (L14681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14681)

```diff
-           }, cD.createElement("path", nD({}, (0, TD.e)(ED, !0), {
+           }, EU.createElement("path", sU({}, (0, dU.c)(HU, !0), {
```

#### 926. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14686` → after: `L15053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15053) · [Before (L14686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14686)

```diff
-         })) : cD.createElement("path", nD({}, (0, TD.e)(ED, !0), {
+         })) : EU.createElement("path", sU({}, (0, dU.c)(HU, !0), {
```

#### 927. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14692` → after: `L15059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15059) · [Before (L14692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14692)

```diff
-   10123: (DD, ED, aD) => {
+   10230: (UU, pU, aU) => {
```

#### 928. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14696-L14700` → after: `L15063-L15067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15063-L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15063-L15067) · [Before (L14696-L14700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14696-L14700)

```diff
-     var cD = aD(70),
-       mD = aD(8868),
-       kD = aD(9258),
-       TD = aD(10037),
-       vD = aD(8966);
+     var EU = aU(76),
+       cU = aU(8964),
+       XU = aU(9306),
+       dU = aU(10150),
+       HU = aU(9051);
```

#### 929. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14744-L14756` → after: `L15111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15111) · [Before (L14744-L14756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14744-L14756)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != nD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != nD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == nD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = nU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 930. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14763` → after: `L15118-L15137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15118-L15137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15118-L15137) · [Before (L14763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14763)

```diff
-     var SD = function(DD) {
+ 
+     function nU(UU) {
+       var pU = MU(UU, "string");
+       return "symbol" == sU(pU) ? pU : pU + ""
+     }
+ 
+     function MU(UU, pU) {
+       if ("object" != sU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != sU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 931. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14774-L14775` → after: `L15148-L15149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15148-L15149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15148-L15149) · [Before (L14774-L14775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14774-L14775)

```diff
-           yD = sD ? mD : mD + kD * uD,
-           SD = sD ? mD - kD * uD : mD;
+           AU = hU ? cU : cU + XU * vU,
+           nU = hU ? cU - XU * vU : cU;
```

#### 932. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14777-L14780` → after: `L15151-L15154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15151-L15154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15151-L15154) · [Before (L14777-L14780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14777-L14780)

```diff
-           center: (0, TD.f)(ED, aD, ID, yD),
-           circleTangency: (0, TD.f)(ED, aD, cD, yD),
-           lineTangency: (0, TD.f)(ED, aD, ID * Math.cos(uD * TD.c), SD),
-           my: uD
+           center: (0, dU.j)(pU, aU, DU, AU),
+           circleTangency: (0, dU.j)(pU, aU, EU, AU),
+           lineTangency: (0, dU.j)(pU, aU, DU * Math.cos(vU * dU.c), nU),
+           EA: vU
```

#### 933. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14789-L14791` → after: `L15163-L15164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15163-L15164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15163-L15164) · [Before (L14789-L14791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14789-L14791)

```diff
-           nD = function(DD, ED) {
-             return (0, vD.L)(ED - DD) * Math.min(Math.abs(ED - DD), 359.999)
-           }(kD, DD.endAngle),
+           HU = UU.endAngle,
+           sU = KU(XU, HU),
```

#### 934. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14793-L14794` → after: `L15166-L15167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15166-L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15166-L15167) · [Before (L14793-L14794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14793-L14794)

```diff
-           ID = (0, TD.f)(ED, aD, mD, kD),
-           uD = (0, TD.f)(ED, aD, mD, sD),
+           DU = (0, dU.j)(pU, aU, cU, XU),
+           vU = (0, dU.j)(pU, aU, cU, hU),
```

#### 935. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14797-L14798` → after: `L15170-L15171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15170-L15171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15170-L15171) · [Before (L14797-L14798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14797-L14798)

```diff
-           var SD = (0, TD.f)(ED, aD, cD, kD),
-             CD = (0, TD.f)(ED, aD, cD, sD);
+           var nU = (0, dU.j)(pU, aU, EU, XU),
+             MU = (0, dU.j)(pU, aU, EU, hU);
```

#### 936. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14815-L14816` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15177) · [Before (L14815-L14816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14815-L14816)

```diff
-         var ED = uD(uD({}, FD), DD),
-           aD = ED.cx,
+         var pU = UU.cx,
```

#### 937. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14825-L14841` → after: `L15186-L15222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15186-L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15186-L15222) · [Before (L14825-L14841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14825-L14841)

```diff
-           WD = ED.className;
-         if (ID < nD || eD === bD) return null;
-         var wD, MD = (0, mD.d)("recharts-sector", WD),
-           AD = ID - nD,
-           PD = (0, vD.r)(yD, AD, 0, !0);
-         return wD = PD > 0 && Math.abs(eD - bD) < 360 ? function(DD) {
-           var ED = DD.cx,
-             aD = DD.cy,
-             cD = DD.innerRadius,
-             mD = DD.outerRadius,
-             kD = DD.cornerRadius,
-             TD = DD.forceCornerRadius,
-             nD = DD.cornerIsExternal,
-             sD = DD.startAngle,
-             ID = DD.endAngle,
-             uD = (0, vD.L)(ID - sD),
- ... (1 more removed lines; see GitHub link above)
+           vU = (0, HU.D)(DU - hU),
+           AU = VU({
+             cx: pU,
+             cy: aU,
+             radius: cU,
+             angle: hU,
+             sign: vU,
+             cornerRadius: XU,
+             cornerIsExternal: sU
+           }),
+           nU = AU.circleTangency,
+           MU = AU.lineTangency,
+           KU = AU.EA,
+           CU = VU({
+             cx: pU,
+             cy: aU,
+ ... (21 more added lines; see GitHub link above)
```

#### 938. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14852` → after: `L15234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15234) · [Before (L14852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14852)

```diff
-             VD = yD.my,
+             PU = lU.EA,
```

#### 939. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14864` → after: `L15247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15247) · [Before (L14864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14864)

```diff
-             wD = eD.my,
+             zU = IU.EA,
```

#### 940. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14866-L14907` → after: `L15249-L15281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15249-L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15249-L15281) · [Before (L14866-L14907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14866-L14907)

```diff
-           if (MD < 0) return TD ? "M ".concat(jD.x, ",").concat(jD.y, "\n        a").concat(kD, ",").concat(kD, ",0,0,1,").concat(2 * kD, ",0\n        a").concat(kD, ",").concat(kD, ",0,0,1,").concat(2 * -kD, ",0\n      ") : CD({
-             cx: ED,
-             cy: aD,
-             innerRadius: cD,
-             outerRadius: mD,
-             startAngle: sD,
-             endAngle: ID
-           });
-           var AD = "M ".concat(jD.x, ",").concat(jD.y, "\n    A").concat(kD, ",").concat(kD, ",0,0,").concat(+(uD < 0), ",").concat(FD.x, ",").concat(FD.y, "\n    A").concat(mD, ",").concat(mD, ",0,").concat(+(MD > 180), ",").concat(+(uD < 0), ",").concat(bD.x, ",").concat(bD.y,  … [truncated]
-           if (cD > 0) {
-             var PD = SD({
-                 cx: ED,
-                 cy: aD,
-                 radius: cD,
-                 angle: sD,
-                 sign: uD,
- ... (26 more removed lines; see GitHub link above)
+           if (BU < 0 && 0 === XU) return "".concat(qU, "L").concat(pU, ",").concat(aU, "Z");
+           qU += "L".concat(xU.x, ",").concat(xU.y, "\n      A").concat(XU, ",").concat(XU, ",0,0,").concat(+(vU < 0), ",").concat(ZU.x, ",").concat(ZU.y, "\n      A").concat(EU, ",").concat(EU, ",0,").concat(+(BU > 180), ",").concat(+(vU > 0), ",").concat(RU.x, ",").concat(RU.y,  … [truncated]
+         } else qU += "L".concat(pU, ",").concat(aU, "Z");
+         return qU
+       },
+       rU = {
+         cx: 0,
+         cy: 0,
+         innerRadius: 0,
+         outerRadius: 0,
+         startAngle: 0,
+         endAngle: 0,
+         cornerRadius: 0,
+         forceCornerRadius: !1,
+         cornerIsExternal: !1
+       },
+ ... (17 more added lines; see GitHub link above)
```

#### 941. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14924` → after: `L15298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15298) · [Before (L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14924)

```diff
-         }), cD.createElement("path", sD({}, (0, kD.e)(ED, !0), {
+         }), EU.createElement("path", hU({}, (0, XU.c)(pU, !0), {
```

#### 942. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14931` → after: `L15305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15305) · [Before (L14931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14931)

```diff
-   9839: (DD, ED, aD) => {
+   9958: (UU, pU, aU) => {
```

#### 943. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14933` → after: `L15307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15307) · [Before (L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14933)

```diff
-       d: () => zD
+       c: () => oU
```

#### 944. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L14935-L14936` → after: `L15309-L15310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15309-L15310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15309-L15310) · [Before (L14935-L14936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L14935-L14936)

```diff
-     var cD = aD(70),
-       mD = aD(9844),
+     var EU = aU(76),
+       cU = aU(9963),
```

#### 945. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15013-L15014` → after: `L15387-L15388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15387-L15388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15387-L15388) · [Before (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15013-L15014)

```diff
-     var KD = aD(9898),
-       HD = aD(9902);
+     var IU = aU(10005),
+       ZU = aU(10012);
```

#### 946. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15016-L15017` → after: `L15390-L15408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15390-L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15390-L15408) · [Before (L15016-L15017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15016-L15017)

```diff
-     var QD = aD(8868),
-       rD = aD(9258);
+ 
+     function xU(UU, pU) {
+       let aU = null,
+         EU = (0, ZU.b)(cU);
+ 
+       function cU() {
+         let cU;
+         if (aU || (aU = cU = EU()), UU.apply(this, arguments).draw(aU, +pU.apply(this, arguments)), cU) return aU = null, cU + "" || null
+       }
+       return UU = "function" === typeof UU ? UU : (0, IU.b)(UU || vU), pU = "function" === typeof pU ? pU : (0, IU.b)(void 0 === pU ? 64 : +pU), cU.type = function(pU) {
+         return arguments.length ? (UU = "function" === typeof pU ? pU : (0, IU.b)(pU), cU) : UU
+       }, cU.size = function(UU) {
+         return arguments.length ? (pU = "function" === typeof UU ? UU : (0, IU.b)(+UU), cU) : pU
+       }, cU.context = function(UU) {
+         return arguments.length ? (aU = null == UU ? null : UU, cU) : aU
+       }, cU
+ ... (3 more added lines; see GitHub link above)
```

#### 947. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15062-L15074` → after: `L15453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15453) · [Before (L15062-L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15062-L15074)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != qD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != qD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == qD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = iU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 948. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15084-L15092` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15479) · [Before (L15084-L15092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15084-L15092)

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
+       var aU, EU, cU = QU(UU, pU);
```

#### 949. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15124` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15545) · [Before (L15124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15124)

```diff
-           CD = (0, rD.e)(sD, !0);
+           AU = (0, BU.c)(sU, !0);
```

#### 950. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15129-L15168` → after: `L15550-L15551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15550-L15551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15550-L15551) · [Before (L15129-L15168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15129-L15168)

```diff
-             var DD = function(DD) {
-                 var ED = "symbol".concat(kD()(DD));
-                 return xD[ED] || uD
-               }(aD),
-               ED = function(DD, ED) {
-                 let aD = null,
-                   cD = (0, HD.b)(mD);
- 
-                 function mD() {
-                   let mD;
-                   if (aD || (aD = mD = cD()), DD.apply(this, arguments).draw(aD, +ED.apply(this, arguments)), mD) return aD = null, mD + "" || null
-                 }
-                 return DD = "function" === typeof DD ? DD : (0, KD.e)(DD || uD), ED = "function" === typeof ED ? ED : (0, KD.e)(void 0 === ED ? 64 : +ED), mD.type = function(ED) {
-                   return arguments.length ? (DD = "function" === typeof ED ? ED : (0, KD.e)(ED), mD) : DD
-                 }, mD.size = function(DD) {
-                   return arguments.length ? (ED = "function" === typeof DD ? DD : (0, KD.e)(+DD), mD) : ED
- ... (24 more removed lines; see GitHub link above)
+             var UU = yU(aU);
+             return xU().type(UU).size(kU(XU, HU, aU))()
```

#### 951. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15176` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15559) · [Before (L15176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15176)

```diff
-   10101: (DD, ED, aD) => {
+   10207: (UU, pU, aU) => {
```

#### 952. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15181-L15182` → after: `L15563-L15565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15563-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15563-L15565) · [Before (L15181-L15182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15181-L15182)

```diff
-       l: () => xD,
-       o: () => iD
+       k: () => gU,
+       n: () => mU,
+       p: () => wU
```

#### 953. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15184-L15185` → after: `L15567-L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15567-L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15567-L15568) · [Before (L15184-L15185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15184-L15185)

```diff
-     var cD = aD(70),
-       mD = aD(9091),
+     var EU = aU(76),
+       cU = aU(9141),
```

#### 954. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15187` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15570) · [Before (L15187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15187)

```diff
-       TD = aD(10110),
+       dU = aU(10211),
```

#### 955. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15189` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15572) · [Before (L15189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15189)

```diff
-       nD = aD(10115),
+       sU = aU(10223),
```

#### 956. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15191` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15574) · [Before (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15191)

```diff
-       ID = aD(10003),
+       DU = aU(10111),
```

#### 957. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15193-L15196` → after: `L15576-L15579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15576-L15579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15576-L15579) · [Before (L15193-L15196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15193-L15196)

```diff
-       yD = aD(9914),
-       SD = aD(8868),
-       CD = aD(9922),
-       FD = aD(9258);
+       AU = aU(10024),
+       nU = aU(8964),
+       MU = aU(10032),
+       KU = aU(9306);
```

#### 958. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15217-L15243` → after: `L15604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15604) · [Before (L15217-L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15217-L15243)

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
+       if (UU) {
```

#### 959. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15246-L15251` → after: `L15607-L15608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15607-L15608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15607-L15608) · [Before (L15246-L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15246-L15251)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return bD(DD, ED)
-       }(DD, ED) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? TU(UU, pU) : void 0
+       }
```

#### 960. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15284-L15296` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15670) · [Before (L15284-L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15284-L15296)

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
+       return (pU = FU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 961. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15319` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15709) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15319)

```diff
-         var ED = wD(wD({}, PD), DD),
+         var pU, aU, cU = lU(lU({}, ZU), UU),
```

#### 962. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15321` → after: `L15711-L15712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15711-L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15711-L15712) · [Before (L15321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15321)

```diff
-           mD = eD((0, cD.useState)(-1), 2),
+           dU = (0, EU.useState)(-1),
+           HU = (aU = 2, WU(pU = dU) || fU(pU, aU) || rU(pU, aU) || CU()),
```

#### 963. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15342` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15733) · [Before (L15342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15342)

```diff
-         return MD ? cD.createElement(CD.b, {
+         return xU ? EU.createElement(MU.c, {
```

#### 964. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15367` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15758) · [Before (L15367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15367)

```diff
-           return cD.createElement(CD.b, {
+           return EU.createElement(MU.c, {
```

#### 965. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15372` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15763) · [Before (L15372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15372)

```diff
-             Fy: WD,
+             nA: PU,
```

#### 966. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15375` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15766) · [Before (L15375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15375)

```diff
-           }, cD.createElement("path", VD({}, (0, FD.e)(ED, !0), {
+           }, EU.createElement("path", bU({}, (0, KU.c)(cU, !0), {
```

#### 967. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15380` → after: `L15771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15771) · [Before (L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15380)

```diff
-         })) : cD.createElement("g", null, cD.createElement("path", VD({}, (0, FD.e)(ED, !0), {
+         })) : EU.createElement("g", null, EU.createElement("path", bU({}, (0, KU.c)(cU, !0), {
```

#### 968. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15385-L15387` → after: `L15776-L15778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15776-L15778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15776-L15778) · [Before (L15385-L15387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15385-L15387)

```diff
-       GD = aD(10123),
-       tD = aD(9772),
-       KD = aD(9839),
+       zU = aU(10230),
+       BU = aU(9868),
+       uU = aU(9958),
```

#### 969. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15400-L15408` → after: `L15791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15791) · [Before (L15400-L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15400-L15408)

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
+       var aU, EU, cU = GU(UU, pU);
```

#### 970. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15440-L15452` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15833) · [Before (L15440-L15452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15440-L15452)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != QD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != QD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == QD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = eU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 971. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15469` → after: `L15870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15870) · [Before (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15469)

```diff
-           return cD.createElement(yD.b, aD);
+           return EU.createElement(AU.c, aU);
```

#### 972. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15475-L15477` → after: `L15876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15876) · [Before (L15475-L15477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15475-L15477)

```diff
-           if (function(DD) {
-               return "symbols" === DD
-             }(ED)) return cD.createElement(KD.d, aD);
+           if (JU(pU)) return EU.createElement(uU.c, aU);
```

#### 973. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15488` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15891) · [Before (L15488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15488)

```diff
-         nD = void 0 === TD ? RD : TD,
+         sU = void 0 === dU ? tU : dU,
```

#### 974. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15493-L15495` → after: `L15896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15896) · [Before (L15493-L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15493-L15495)

```diff
-       if ((0, cD.isValidElement)(aD)) ED = (0, cD.cloneElement)(aD, BD(BD({}, SD), function(DD) {
-         return (0, cD.isValidElement)(DD) ? DD.props : DD
-       }(aD)));
+       if ((0, EU.isValidElement)(aU)) pU = (0, EU.cloneElement)(aU, iU(iU({}, nU), kU(aU)));
```

#### 975. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15510` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15911) · [Before (L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15510)

```diff
-       return yD ? cD.createElement(tD.b, {
+       return AU ? EU.createElement(BU.e, {
```

#### 976. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15550-L15557` → after: `L15966-L15967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15966-L15967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15966-L15967) · [Before (L15550-L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15550-L15557)

```diff
-         mD = function(DD, ED) {
-           var aD;
-           return LD(DD, ED) ? aD = "trapezoids" : xD(DD, ED) ? aD = "sectors" : iD(DD, ED) && (aD = "points"), aD
-         }(aD, ED),
-         kD = function(DD, ED) {
-           var aD, cD;
-           return LD(DD, ED) ? null === (aD = ED.tooltipPayload) || void 0 === aD || null === (aD = aD[0]) || void 0 === aD || null === (aD = aD.payload) || void 0 === aD ? void 0 : aD.payload : xD(DD, ED) ? null === (cD = ED.tooltipPayload) || void 0 === cD || null === (cD = cD[0 … [truncated]
-         }(aD, ED),
+         cU = Ep(aU, pU),
+         XU = cp(aU, pU),
```

#### 977. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15561-L15565` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15971) · [Before (L15561-L15565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15561-L15565)

```diff
-               var cD = function(DD, ED) {
-                 var aD;
-                 return LD(DD, ED) ? aD = zD : xD(DD, ED) ? aD = fD : iD(DD, ED) && (aD = lD), aD
-               }(aD, ED);
-               return cD(DD, ED)
+               return ap(aU, pU)(UU, pU)
```

#### 978. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15573` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15979) · [Before (L15573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15573)

```diff
-   10046: (DD, ED, aD) => {
+   10160: (UU, pU, aU) => {
```

#### 979. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15581` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15987) · [Before (L15581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15581)

```diff
-     var cD = aD(10053),
+     var EU = aU(10162),
```

#### 980. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15583` → after: `L15989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15989) · [Before (L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15583)

```diff
-       kD = aD(10067),
+       XU = aU(10172),
```

#### 981. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15585-L15588` → after: `L15991-L15994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R15991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L15991-L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L15991-L15994) · [Before (L15585-L15588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15585-L15588)

```diff
-       vD = aD(9943),
-       nD = aD(9258),
-       sD = aD(8966),
-       ID = aD(10087);
+       HU = aU(10046),
+       sU = aU(9306),
+       hU = aU(9051),
+       DU = aU(10186);
```

#### 982. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15638-L15648` → after: `L16048-L16060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16048-L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16048-L16060) · [Before (L15638-L15648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15638-L15648)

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
+       var pU = CU(UU, "string");
+       return "symbol" == vU(pU) ? pU : pU + ""
+     }
+ 
+     function CU(UU, pU) {
+       if ("object" != vU(UU) || !UU) return UU;
+       var aU = UU[Symbol.toPrimitive];
+       if (void 0 !== aU) {
+         var EU = aU.call(UU, pU || "default");
+         if ("object" != vU(EU)) return EU;
+         throw new TypeError("@@toPrimitive must return a primitive value.")
+       }
+       return ("string" === pU ? String : Number)(UU)
```

#### 983. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15666` → after: `L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16078) · [Before (L15666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15666)

```diff
-           VD = !!(0, nD.g)(yD, ID.b);
+           bU = !!(0, sU.i)(AU, DU.e);
```

#### 984. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15679` → after: `L16091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16091) · [Before (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15679)

```diff
-               HD = bD.categoricalDomain.sort(sD.d);
+               ZU = rU.categoricalDomain.sort(hU.e);
```

#### 985. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15686` → after: `L16098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16098) · [Before (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15686)

```diff
-                 var qD = (0, sD.r)(DD.barCategoryGap, QD * rD),
+                 var BU = (0, hU.n)(UU.barCategoryGap, xU * zU),
```

#### 986. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15693` → after: `L16105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16105) · [Before (L15693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15693)

```diff
-           var JD = (0, vD.bb)(bD, mD, VD),
+           var YU = (0, HU.ub)(rU, cU, bU),
```

#### 987. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15696-L15697` → after: `L16108-L16109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16108-L16109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16108-L16109) · [Before (L15696-L15697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15696-L15697)

```diff
-           RD.domain(wD).range(ID), (0, vD.j)(RD);
-           var oD = (0, vD.T)(RD, CD(CD({}, bD), {}, {
+           NU.domain(fU).range(DU), (0, HU.i)(NU);
+           var GU = (0, HU.eb)(NU, KU(KU({}, rU), {}, {
```

#### 988. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15709` → after: `L16121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16121) · [Before (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15709)

```diff
-           return LD.bandSize = (0, vD.q)(LD, oD), bD.hide || "xAxis" !== cD ? bD.hide || (jD[GD] += (eD ? -1 : 1) * LD.width) : jD[GD] += (eD ? -1 : 1) * LD.height, CD(CD({}, kD), {}, FD({}, TD, LD))
+           return SU.bandSize = (0, HU.r)(SU, GU), rU.hide || "xAxis" !== EU ? rU.hide || (MU[FU] += (CU ? -1 : 1) * SU.width) : MU[FU] += (CU ? -1 : 1) * SU.height, KU(KU({}, XU), {}, VU({}, dU, SU))
```

#### 989. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15739-L15741` → after: `L16151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16151) · [Before (L15739-L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15739-L15741)

```diff
-           ! function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, DD), this.scale = ED
+           AU(this, UU), this.scale = pU
```

#### 990. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15799` → after: `L16209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16209) · [Before (L15799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15799)

```diff
-             return aD <= cD ? DD >= aD && DD <= cD : DD >= cD && DD <= aD
+             return aU <= EU ? UU >= aU && UU <= EU : UU >= EU && UU <= aU
```

#### 991. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15838-L15841` → after: `L16252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16252) · [Before (L15838-L15841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15838-L15841)

```diff
-         cD = function(DD) {
-           return (DD % 180 + 180) % 180
-         }(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0),
-         mD = cD * Math.PI / 180,
+         EU = lU(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0) * Math.PI / 180,
```

#### 992. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15847` → after: `L16258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16258) · [Before (L15847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15847)

```diff
-   9943: (DD, ED, aD) => {
+   10046: (UU, pU, aU) => {
```

#### 993. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15850-L15851` → after: `L16261-L16262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16261-L16262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16261-L16262) · [Before (L15850-L15851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15850-L15851)

```diff
-       f: () => HT,
-       j: () => hT,
+       g: () => hH,
+       i: () => RH,
```

#### 994. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15853-L15858` → after: `L16264-L16269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16264-L16269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16264-L16269) · [Before (L15853-L15858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15853-L15858)

```diff
-       o: () => YT,
-       q: () => vv,
-       s: () => qT,
-       u: () => rT,
-       w: () => Ev,
-       A: () => Dv,
+       p: () => FH,
+       r: () => jH,
+       t: () => AH,
+       v: () => vH,
+       y: () => YH,
+       C: () => uH,
```

#### 995. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15860-L15865` → after: `L16271-L16272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16271-L16272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16271-L16272) · [Before (L15860-L15865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15860-L15865)

```diff
-       F: () => LT,
-       H: () => KT,
-       J: () => XT,
-       K: () => cv,
-       N: () => QT,
-       O: () => ZT,
+       I: () => rH,
+       M: () => sH,
```

#### 996. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15867-L15873` → after: `L16274-L16276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16274-L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16274-L16276) · [Before (L15867-L15873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15867-L15873)

```diff
-       R: () => xT,
-       T: () => OT,
-       U: () => sv,
-       X: () => tT,
-       Y: () => oT,
-       Z: () => nv,
-       ab: () => RT,
+       S: () => LH,
+       W: () => DH,
+       _: () => xH,
```

#### 997. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15875-L15876` → after: `L16278-L16287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16278-L16287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16278-L16287) · [Before (L15875-L15876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15875-L15876)

```diff
-       db: () => Tv,
-       gb: () => UT
+       cb: () => TH,
+       eb: () => zH,
+       gb: () => QH,
+       jb: () => HH,
+       kb: () => CH,
+       ob: () => eH,
+       rb: () => VH,
+       ub: () => qH,
+       vb: () => iH,
+       wb: () => PH
```

#### 998. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15887` → after: `L16298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16298) · [Before (L15887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15887)

```diff
-       scaleImplicit: () => sa.g,
+       scaleImplicit: () => Wa.f,
```

#### 999. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15890-L15891` → after: `L16301-L16302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16301-L16302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16301-L16302) · [Before (L15890-L15891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15890-L15891)

```diff
-       scaleOrdinal: () => sa.c,
-       scalePoint: () => mD.h,
+       scaleOrdinal: () => Wa.d,
+       scalePoint: () => cU.g,
```

#### 1000. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15909` → after: `L16320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16320) · [Before (L15909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15909)

```diff
-     var mD = aD(9950);
+     var cU = aU(10052);
```

#### 1001. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15951` → after: `L16362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16362) · [Before (L15951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15951)

```diff
-       return (cD ? -1 : 1) * (mD < 0 ? 1 / -mD : mD)
+       return (EU ? -1 : 1) * (cU < 0 ? 1 / -cU : cU)
```

#### 1002. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L15977` → after: `L16388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16388) · [Before (L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L15977)

```diff
-       return 2 !== DD.length ? (ED = yD, aD = (ED, aD) => yD(DD(ED), aD), cD = (ED, aD) => DD(ED) - aD) : (ED = DD === yD || DD === SD ? DD : FD, aD = DD, cD = DD), {
+       return 2 !== UU.length ? (pU = AU, aU = (pU, aU) => AU(UU(pU), aU), EU = (pU, aU) => UU(pU) - aU) : (pU = UU === AU || UU === nU ? UU : KU, aU = UU, EU = UU), {
```

#### 1003. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16027-L16032` → after: `L16447-L16452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16447-L16452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16447-L16452) · [Before (L16027-L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16027-L16032)

```diff
-       HD = new RegExp(`^rgb\\(${ND},${ND},${ND}\\)$`),
-       QD = new RegExp(`^rgb\\(${tD},${tD},${tD}\\)$`),
-       rD = new RegExp(`^rgba\\(${ND},${ND},${ND},${GD}\\)$`),
-       qD = new RegExp(`^rgba\\(${tD},${tD},${tD},${GD}\\)$`),
-       BD = new RegExp(`^hsl\\(${GD},${tD},${tD}\\)$`),
-       JD = new RegExp(`^hsla\\(${GD},${tD},${tD},${GD}\\)$`),
+       xU = new RegExp(`^rgb\\(${FU},${FU},${FU}\\)$`),
+       zU = new RegExp(`^rgb\\(${IU},${IU},${IU}\\)$`),
+       BU = new RegExp(`^rgba\\(${FU},${FU},${FU},${PU}\\)$`),
+       uU = new RegExp(`^rgba\\(${IU},${IU},${IU},${PU}\\)$`),
+       YU = new RegExp(`^hsl\\(${PU},${IU},${IU}\\)$`),
+       NU = new RegExp(`^hsla\\(${PU},${IU},${IU},${PU}\\)$`),
```

#### 1004. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16215` → after: `L16635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16635) · [Before (L16215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16215)

```diff
-       return `#${pD(this.r)}${pD(this.g)}${pD(this.b)}`
+       return `#${gU(this.r)}${gU(this.g)}${gU(this.b)}`
```

#### 1005. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16220` → after: `L16640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16640) · [Before (L16220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16220)

```diff
-       return `${1===DD?"rgb(":"rgba("}${UD(this.r)}, ${UD(this.g)}, ${UD(this.b)}${1===DD?")":`, ${DD})`}`
+       return `${1===UU?"rgb(":"rgba("}${oU(this.r)}, ${oU(this.g)}, ${oU(this.b)}${1===UU?")":`, ${UU})`}`
```

#### 1006. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16251` → after: `L16671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16671) · [Before (L16251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16251)

```diff
-       return vD ? (TD = ED === kD ? (aD - cD) / vD + 6 * (aD < cD) : aD === kD ? (cD - ED) / vD + 2 : (ED - aD) / vD + 4, vD /= nD < .5 ? kD + mD : 2 - kD - mD, TD *= 60) : vD = nD > 0 && nD < 1 ? 0 : TD, new OD(TD, vD, nD, DD.opacity)
+       return HU ? (dU = pU === XU ? (aU - EU) / HU + 6 * (aU < EU) : aU === XU ? (EU - pU) / HU + 2 : (pU - aU) / HU + 4, HU /= sU < .5 ? XU + cU : 2 - XU - cU, dU *= 60) : HU = sU > 0 && sU < 1 ? 0 : dU, new OU(dU, HU, sU, UU.opacity)
```

#### 1007. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16267` → after: `L16687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16687) · [Before (L16267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16267)

```diff
-       return 255 * (DD < 60 ? ED + (aD - ED) * DD / 60 : DD < 180 ? aD : DD < 240 ? ED + (aD - ED) * (240 - DD) / 60 : ED)
+       return 255 * (UU < 60 ? pU + (aU - pU) * UU / 60 : UU < 180 ? aU : UU < 240 ? pU + (aU - pU) * (240 - UU) / 60 : pU)
```

#### 1008. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16294` → after: `L16714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16714) · [Before (L16294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16294)

```diff
-         return DD = null == DD ? PD : Math.pow(PD, DD), new fD(this.r * DD, this.g * DD, this.b * DD, this.opacity)
+         return UU = null == UU ? RU : Math.pow(RU, UU), new tU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 1009. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16297` → after: `L16717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16717) · [Before (L16297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16297)

```diff
-         return DD = null == DD ? AD : Math.pow(AD, DD), new fD(this.r * DD, this.g * DD, this.b * DD, this.opacity)
+         return UU = null == UU ? lU : Math.pow(lU, UU), new tU(this.r * UU, this.g * UU, this.b * UU, this.opacity)
```

#### 1010. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16311` → after: `L16731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16731) · [Before (L16311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16311)

```diff
-         return `#${pD(this.r)}${pD(this.g)}${pD(this.b)}${pD(255*(isNaN(this.opacity)?1:this.opacity))}`
+         return `#${gU(this.r)}${gU(this.g)}${gU(this.b)}${gU(255*(isNaN(this.opacity)?1:this.opacity))}`
```

#### 1011. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16319` → after: `L16739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16739) · [Before (L16319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16319)

```diff
-         return DD = null == DD ? PD : Math.pow(PD, DD), new OD(this.h, this.s, this.l * DD, this.opacity)
+         return UU = null == UU ? RU : Math.pow(RU, UU), new OU(this.h, this.s, this.l * UU, this.opacity)
```

#### 1012. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16322` → after: `L16742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16742) · [Before (L16322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16322)

```diff
-         return DD = null == DD ? AD : Math.pow(AD, DD), new OD(this.h, this.s, this.l * DD, this.opacity)
+         return UU = null == UU ? lU : Math.pow(lU, UU), new OU(this.h, this.s, this.l * UU, this.opacity)
```

#### 1013. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16328` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16748) · [Before (L16328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16328)

```diff
-           cD = aD + (aD < .5 ? aD : 1 - aD) * ED,
+           EU = aU + (aU < .5 ? aU : 1 - aU) * pU,
```

#### 1014. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16340` → after: `L16760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16760) · [Before (L16340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16340)

```diff
-         return `${1===DD?"hsl(":"hsla("}${dD(this.h)}, ${100*DE(this.s)}%, ${100*DE(this.l)}%${1===DD?")":`, ${DD})`}`
+         return `${1===UU?"hsl(":"hsla("}${Up(this.h)}, ${100*pp(this.s)}%, ${100*pp(this.l)}%${1===UU?")":`, ${UU})`}`
```

#### 1015. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16352-L16358` → after: `L16779-L16780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16779-L16780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16779-L16780) · [Before (L16352-L16358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16352-L16358)

```diff
-       return 1 === (DD = +DD) ? TE : function(ED, aD) {
-         return aD - ED ? function(DD, ED, aD) {
-           return DD = Math.pow(DD, aD), ED = Math.pow(ED, aD) - DD, aD = 1 / aD,
-             function(cD) {
-               return Math.pow(DD + cD * ED, aD)
-             }
-         }(ED, aD, DD) : cE(isNaN(ED) ? aD : ED)
+       return 1 === (UU = +UU) ? sp : function(pU, aU) {
+         return aU - pU ? dp(pU, aU, UU) : cp(isNaN(pU) ? aU : pU)
```

#### 1016. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16364` → after: `L16786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16786) · [Before (L16364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16364)

```diff
-       return aD ? mE(DD, aD) : cE(isNaN(DD) ? ED : DD)
+       return aU ? Xp(UU, aU) : cp(isNaN(UU) ? pU : UU)
```

#### 1017. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16407` → after: `L16829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16829) · [Before (L16407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16407)

```diff
-         var cD = Math.floor(((aD %= 1) < 0 ? ++aD : aD) * ED),
+         var EU = Math.floor(((aU %= 1) < 0 ? ++aU : aU) * pU),
```

#### 1018. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16462` → after: `L16896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16896) · [Before (L16462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16462)

```diff
-         (aD = SE.exec(DD)) && (cD = CE.exec(ED));)(mD = cD.index) > kD && (mD = ED.slice(kD, mD), vD[TD] ? vD[TD] += mD : vD[++TD] = mD), (aD = aD[0]) === (cD = cD[0]) ? vD[TD] ? vD[TD] += cD : vD[++TD] = cD : (vD[++TD] = null, nD.push({
+         (aU = Kp.exec(UU)) && (EU = Vp.exec(pU));)(cU = EU.index) > XU && (cU = pU.slice(XU, cU), HU[dU] ? HU[dU] += cU : HU[++dU] = cU), (aU = aU[0]) === (EU = EU[0]) ? HU[dU] ? HU[dU] += EU : HU[++dU] = EU : (HU[++dU] = null, sU.push({
```

#### 1019. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16466-L16474` → after: `L16900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16900) · [Before (L16466-L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16466-L16474)

```diff
-       return kD < ED.length && (mD = ED.slice(kD), vD[TD] ? vD[TD] += mD : vD[++TD] = mD), vD.length < 2 ? nD[0] ? function(DD) {
-         return function(ED) {
-           return DD(ED) + ""
-         }
-       }(nD[0].x) : function(DD) {
-         return function() {
-           return DD
-         }
-       }(ED) : (ED = nD.length, function(DD) {
+       return XU < pU.length && (cU = pU.slice(XU), HU[dU] ? HU[dU] += cU : HU[++dU] = cU), HU.length < 2 ? sU[0] ? Cp(sU[0].x) : bp(pU) : (pU = sU.length, function(UU) {
```

#### 1020. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16492` → after: `L16918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16918) · [Before (L16492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16492)

```diff
-       return null == ED || "boolean" === mD ? cE(ED) : ("number" === mD ? uE : "string" === mD ? (aD = LD(ED)) ? (ED = aD, vE) : FE : ED instanceof LD ? vE : ED instanceof Date ? IE : (cD = ED, !ArrayBuffer.isView(cD) || cD instanceof DataView ? Array.isArray(ED) ? sE : "function … [truncated]
+       return null == pU || "boolean" === cU ? cp(pU) : ("number" === cU ? np : "string" === cU ? (aU = iU(pU)) ? (pU = aU, hp) : rp : pU instanceof iU ? hp : pU instanceof Date ? Ap : (EU = pU, !ArrayBuffer.isView(EU) || EU instanceof DataView ? Array.isArray(pU) ? vp : "function … [truncated]
```

#### 1021. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16555-L16561` → after: `L16989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16989) · [Before (L16555-L16561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16555-L16561)

```diff
-         return sD !== wE && (sD = function(DD, ED) {
-           var aD;
-           return DD > ED && (aD = DD, DD = ED, ED = aD),
-             function(aD) {
-               return Math.max(DD, Math.min(ED, aD))
-             }
-         }(TD[0], TD[DD - 1])), cD = DD > 2 ? PE : AE, mD = kD = null, uD
+         return hU !== Rp && (hU = Pp(dU[0], dU[UU - 1])), EU = UU > 2 ? Zp : Ip, cU = XU = null, vU
```

#### 1022. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16565` → after: `L16993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R16993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L16993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L16993) · [Before (L16565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16565)

```diff
-         return null == ED || isNaN(ED = +ED) ? aD : (mD || (mD = cD(TD.map(DD), vD, nD)))(DD(sD(ED)))
+         return null == pU || isNaN(pU = +pU) ? aU : (cU || (cU = EU(dU.map(UU), HU, sU)))(UU(hU(pU)))
```

#### 1023. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16590` → after: `L17018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17018) · [Before (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16590)

```diff
-     var KE, HE = aD(9959),
+     var Yp, Np = aU(10061),
```

#### 1024. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16630` → after: `L17085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17085) · [Before (L16630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16630)

```diff
-       return mD < 0 ? "0." + new Array(-mD).join("0") + cD : cD.length > mD + 1 ? cD.slice(0, mD + 1) + "." + cD.slice(mD + 1) : cD + new Array(mD - cD.length + 2).join("0")
+       return cU < 0 ? "0." + new Array(-cU).join("0") + EU : EU.length > cU + 1 ? EU.slice(0, cU + 1) + "." + EU.slice(cU + 1) : EU + new Array(cU - EU.length + 2).join("0")
```

#### 1025. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16655` → after: `L17110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17110) · [Before (L16655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16655)

```diff
-         return kD === TD ? cD : kD > TD ? cD + new Array(kD - TD + 1).join("0") : kD > 0 ? cD.slice(0, kD) + "." + cD.slice(kD) : "0." + new Array(1 - kD).join("0") + BE(DD, Math.max(0, ED + kD - 1))[0]
+         return XU === dU ? EU : XU > dU ? EU + new Array(XU - dU + 1).join("0") : XU > 0 ? EU.slice(0, XU) + "." + EU.slice(XU) : "0." + new Array(1 - XU).join("0") + ip(UU, Math.max(0, pU + XU - 1))[0]
```

#### 1026. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16668` → after: `L17123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17123) · [Before (L16668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16668)

```diff
-       var ED, aD, cD = void 0 === DD.grouping || void 0 === DD.thousands ? oE : (ED = zE.call(DD.grouping, Number), aD = DD.thousands + "", function(DD, cD) {
+       var pU, aU, EU = void 0 === UU.grouping || void 0 === UU.thousands ? kp : (pU = wp.call(UU.grouping, Number), aU = UU.thousands + "", function(UU, EU) {
```

#### 1027. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16675-L16681` → after: `L17130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17130) · [Before (L16675-L16681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16675-L16681)

```diff
-         vD = void 0 === DD.numerals ? oE : function(DD) {
-           return function(ED) {
-             return ED.replace(/[0-9]/g, (function(ED) {
-               return DD[+ED]
-             }))
-           }
-         }(zE.call(DD.numerals, String)),
+         HU = void 0 === UU.numerals ? kp : Qp(wp.call(UU.numerals, String)),
```

#### 1028. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16698-L16699` → after: `L17147-L17148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17147-L17148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17147-L17148) · [Before (L16698-L16699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16698-L16699)

```diff
-         var WD = (ED && void 0 !== ED.prefix ? ED.prefix : "") + ("$" === SD ? mD : "#" === SD && /[boxX]/.test(bD) ? "0" + bD.toLowerCase() : ""),
-           wD = ("$" === SD ? kD : /[%p]/.test(bD) ? nD : "") + (ED && void 0 !== ED.suffix ? ED.suffix : ""),
+         var TU = (pU && void 0 !== pU.prefix ? pU.prefix : "") + ("$" === nU ? cU : "#" === nU && /[boxX]/.test(rU) ? "0" + rU.toLowerCase() : ""),
+           fU = ("$" === nU ? XU : /[%p]/.test(rU) ? sU : "") + (pU && void 0 !== pU.suffix ? pU.suffix : ""),
```

#### 1029. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16709-L16722` → after: `L17158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17158) · [Before (L16709-L16722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16709-L16722)

```diff
-             if (DD = isNaN(DD) ? ID : MD(Math.abs(DD), VD), eD && (DD = function(DD) {
-                 DD: for (var ED, aD = DD.length, cD = 1, mD = -1; cD < aD; ++cD) switch (DD[cD]) {
-                   case ".":
-                     mD = ED = cD;
-                     break;
-                   case "0":
-                     0 === mD && (mD = cD), ED = cD;
-                     break;
-                   default:
-                     if (!+DD[cD]) break DD;
-                     mD > 0 && (mD = 0)
-                 }
-                 return mD > 0 ? DD.slice(0, mD) + DD.slice(ED + 1) : DD
-               }(DD)), PD && 0 === +DD && "+" !== yD && (PD = !1), nD = (PD ? "(" === yD ? yD : sD : "-" === yD || "(" === yD ? "" : yD) + nD, SD = ("s" !== bD || isNaN(DD) || void 0 === KE ? "" : fE[8 + KE / 3]) + SD + (PD && "(" === yD ? ")" : ""), AD)
+             if (UU = isNaN(UU) ? DU : WU(Math.abs(UU), bU), CU && (UU = tp(UU)), lU && 0 === +UU && "+" !== AU && (lU = !1), sU = (lU ? "(" === AU ? AU : hU : "-" === AU || "(" === AU ? "" : AU) + sU, nU = ("s" !== rU || isNaN(UU) || void 0 === Yp ? "" : Op[8 + Yp / 3]) + nU + (l … [truncated]
```

#### 1030. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16771-L16773` → after: `L17215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17215) · [Before (L16771-L16773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16771-L16773)

```diff
-           return null != cD.precision || isNaN(mD = function(DD, ED) {
-             return Math.max(0, 3 * Math.max(-8, Math.min(8, Math.floor(JE(ED) / 3))) - JE(Math.abs(DD)))
-           }(kD, TD)) || (cD.precision = mD), iE(cD, TD);
+           return null != EU.precision || isNaN(cU = ep(XU, dU)) || (EU.precision = cU), mp(EU, dU);
```

#### 1031. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16779-L16781` → after: `L17221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17221) · [Before (L16779-L16781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16779-L16781)

```diff
-           null != cD.precision || isNaN(mD = function(DD, ED) {
-             return DD = Math.abs(DD), ED = Math.abs(ED) - DD, Math.max(0, JE(ED) - JE(DD)) + 1
-           }(kD, Math.max(Math.abs(DD), Math.abs(ED)))) || (cD.precision = mD - ("e" === cD.type));
+           null != EU.precision || isNaN(cU = pa(XU, Math.max(Math.abs(UU), Math.abs(pU)))) || (EU.precision = cU - ("e" === EU.type));
```

#### 1032. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16785-L16787` → after: `L17225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17225) · [Before (L16785-L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16785-L16787)

```diff
-           null != cD.precision || isNaN(mD = function(DD) {
-             return Math.max(0, -JE(Math.abs(DD)))
-           }(kD)) || (cD.precision = mD - 2 * ("%" === cD.type))
+           null != EU.precision || isNaN(cU = aa(XU)) || (EU.precision = cU - 2 * ("%" === EU.type))
```

#### 1033. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16832` → after: `L17270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17270) · [Before (L16832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16832)

```diff
-         return null == DD || isNaN(DD = +DD) ? ED : DD
+         return null == UU || isNaN(UU = +UU) ? pU : UU
```

#### 1034. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16881-L16885` → after: `L17327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17327) · [Before (L16881-L16885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16881-L16885)

```diff
-         return cD = function(DD) {
-           return DD === Math.E ? Math.log : 10 === DD && Math.log10 || 2 === DD && Math.log2 || (DD = Math.log(DD), ED => Math.log(ED) / DD)
-         }(kD), mD = function(DD) {
-           return 10 === DD ? Ea : DD === Math.E ? Math.exp : ED => Math.pow(DD, ED)
-         }(kD), aD()[0] < 0 ? (cD = aa(cD), mD = aa(mD), DD(dE, Da)) : DD(ZE, OE), ED
+         return EU = Ma(XU), cU = na(XU), aU()[0] < 0 ? (EU = Ka(EU), cU = Ka(cU), UU(Da, va)) : UU(sa, ha), pU
```

#### 1035. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16967` → after: `L17409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17409) · [Before (L16967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16967)

```diff
-     var sa = aD(9965);
+     var Wa = aU(10066);
```

#### 1036. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16980` → after: `L17422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17422) · [Before (L16980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L16980)

```diff
-       return DD < 0 ? -DD * DD : DD * DD
+       return UU < 0 ? -UU * UU : UU * UU
```

#### 1037. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17012-L17015` → after: `L17458-L17459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17458-L17459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17458-L17459) · [Before (L17012-L17015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17012-L17015)

```diff
-         var mD = function(DD) {
-           return Math.sign(DD) * Math.sqrt(Math.abs(DD))
-         }(ED(aD));
-         return isNaN(mD) ? DD : cD ? Math.round(mD) : mD
+         var cU = xa(pU(aU));
+         return isNaN(cU) ? UU : EU ? Math.round(cU) : cU
```

#### 1038. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17064` → after: `L17508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17508) · [Before (L17064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17064)

```diff
-         return cD || 0 === cD ? cD : (0 === DD(aD, aD)) - (0 === DD(ED, ED))
+         return EU || 0 === EU ? EU : (0 === UU(aU, aU)) - (0 === UU(pU, pU))
```

#### 1039. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17077` → after: `L17521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17521) · [Before (L17077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17077)

```diff
-       for (mD = void 0 === mD ? wa : Wa(mD); cD > aD;) {
+       for (cU = void 0 === cU ? Na : Ya(cU); EU > aU;) {
```

#### 1040. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17104-L17111` → after: `L17548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17548) · [Before (L17104-L17111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17104-L17111)

```diff
-       if (DD = Float64Array.from(function*(DD, ED) {
-           if (void 0 === ED)
-             for (let aD of DD) null != aD && (aD = +aD) >= aD && (yield aD);
-           else {
-             let aD = -1;
-             for (let cD of DD) null != (cD = ED(cD, ++aD, DD)) && (cD = +cD) >= cD && (yield cD)
-           }
-         }(DD, aD)), (cD = DD.length) && !isNaN(ED = +ED)) {
+       if ((EU = (UU = Float64Array.from(bU(UU, aU))).length) && !isNaN(pU = +pU)) {
```

#### 1041. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17146` → after: `L17583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17583) · [Before (L17146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17146)

```diff
-         return null == ED || isNaN(ED = +ED) ? DD : aD[bD(cD, ED)]
+         return null == pU || isNaN(pU = +pU) ? UU : aU[TU(EU, pU)]
```

#### 1042. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17237` → after: `L17674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17674) · [Before (L17237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17237)

```diff
-         return DD - ED < aD - DD ? ED : aD
+         return UU - pU < aU - UU ? pU : aU
```

#### 1043. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17257` → after: `L17694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17694) · [Before (L17257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17257)

```diff
-       })), aD && (mD.count = (ED, cD) => (Xa.setTime(+ED), oa.setTime(+cD), DD(Xa), DD(oa), Math.floor(aD(Xa, oa))), mD.every = DD => (DD = Math.floor(DD), isFinite(DD) && DD > 0 ? DD > 1 ? mD.filter(cD ? ED => cD(ED) % DD === 0 : ED => mD.count(0, ED) % DD === 0) : mD : null)),  … [truncated]
+       })), aU && (cU.count = (pU, EU) => (wa.setTime(+pU), Oa.setTime(+EU), UU(wa), UU(Oa), Math.floor(aU(wa, Oa))), cU.every = UU => (UU = Math.floor(UU), isFinite(UU) && UU > 0 ? UU > 1 ? cU.filter(EU ? pU => EU(pU) % UU === 0 : pU => cU.count(0, pU) % UU === 0) : cU : null)),  … [truncated]
```

#### 1044. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17266` → after: `L17703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17703) · [Before (L17266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17266)

```diff
-     }), ((ED, aD) => (aD - ED) / DD)) : xa : null);
+     }), ((pU, aU) => (aU - pU) / UU)) : pE : null);
```

#### 1045. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17405` → after: `L17842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L17842) · [Before (L17405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17405)

```diff
-         const mD = aD && "function" === typeof aD.range ? aD : vD(DD, ED, aD),
+         const cU = aU && "function" === typeof aU.range ? aU : HU(UU, pU, aU),
```

#### 1046. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17450` → after: `L18116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18116) · [Before (L17450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17450)

```diff
-         mD = (cD ? -DD : DD) + "",
+         cU = (EU ? -UU : UU) + "",
```

#### 1047. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17452` → after: `L18118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18118) · [Before (L17452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17452)

```diff
-       return cD + (kD < aD ? new Array(aD - kD + 1).join(ED) + mD : mD)
+       return EU + (XU < aU ? new Array(aU - XU + 1).join(pU) + cU : cU)
```

#### 1048. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17751` → after: `L18417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18417) · [Before (L17751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17751)

```diff
-       return DD instanceof Date ? +DD : +new Date(+DD)
+       return UU instanceof Date ? +UU : +new Date(+UU)
```

#### 1049. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17768` → after: `L18434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18434) · [Before (L17768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17768)

```diff
-         return (nD(DD) < DD ? SD : vD(DD) < DD ? CD : TD(DD) < DD ? FD : kD(DD) < DD ? jD : cD(DD) < DD ? mD(DD) < DD ? VD : eD : aD(DD) < DD ? bD : WD)(DD)
+         return (sU(UU) < UU ? nU : HU(UU) < UU ? MU : dU(UU) < UU ? KU : XU(UU) < UU ? VU : EU(UU) < UU ? cU(UU) < UU ? bU : CU : aU(UU) < UU ? rU : TU)(UU)
```

#### 1050. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17778` → after: `L18444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18444) · [Before (L17778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17778)

```diff
-         return null == ED ? wD : sD(ED)
+         return null == pU ? fU : hU(pU)
```

#### 1051. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17802` → after: `L18468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18468) · [Before (L17802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17802)

```diff
-         return null == ED || isNaN(ED = +ED) ? mD : vD(0 === aD ? .5 : (ED = (cD(ED) - DD) * aD, nD ? Math.max(0, Math.min(1, ED)) : ED))
+         return null == pU || isNaN(pU = +pU) ? cU : HU(0 === aU ? .5 : (pU = (EU(pU) - UU) * aU, sU ? Math.max(0, Math.min(1, pU)) : pU))
```

#### 1052. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17895` → after: `L18570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18570) · [Before (L17895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17895)

```diff
-         return isNaN(DD = +DD) ? TD : (DD = .5 + ((DD = +kD(DD)) - ED) * (ID * DD < ID * ED ? cD : mD), uD(yD ? Math.max(0, Math.min(1, DD)) : DD))
+         return isNaN(UU = +UU) ? dU : (UU = .5 + ((UU = +XU(UU)) - pU) * (DU * UU < DU * pU ? EU : cU), vU(AU ? Math.max(0, Math.min(1, UU)) : UU))
```

#### 1053. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17901-L17908` → after: `L18576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18576) · [Before (L17901-L17908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17901-L17908)

```diff
-           return arguments.length ? ([aD, cD, mD] = ED, uD = function(DD, ED) {
-             void 0 === ED && (ED = DD, DD = VE);
-             for (var aD = 0, cD = ED.length - 1, mD = ED[0], kD = new Array(cD < 0 ? 0 : cD); aD < cD;) kD[aD] = DD(mD, mD = ED[++aD]);
-             return function(DD) {
-               var ED = Math.max(0, Math.min(cD - 1, Math.floor(DD *= cD)));
-               return kD[ED](DD - ED)
-             }
-           }(DD, [aD, cD, mD]), SD) : [uD(0), uD(.5), uD(1)]
+           return arguments.length ? ([aU, EU, cU] = pU, vU = WX(UU, [aU, EU, cU]), nU) : [vU(0), vU(.5), vU(1)]
```

#### 1054. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L17958-L18189` → after: `L18626-L18630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18626-L18630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18626-L18630) · [Before (L17958-L18189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L17958-L18189)

```diff
-       if ((mD = DD.length) > 1)
-         for (var aD, cD, mD, kD = 1, TD = DD[ED[0]], vD = TD.length; kD < mD; ++kD)
-           for (cD = TD, TD = DD[ED[kD]], aD = 0; aD < vD; ++aD) TD[aD][1] += TD[aD][0] = isNaN(cD[aD][1]) ? cD[aD][0] : cD[aD][1]
-     }! function(DD) {
-       Pc = function(DD) {
-         var ED = DD.dateTime,
-           aD = DD.date,
-           cD = DD.time,
-           mD = DD.periods,
-           kD = DD.days,
-           TD = DD.shortDays,
-           vD = DD.months,
-           nD = DD.shortMonths,
-           sD = Bc(mD),
-           ID = Jc(mD),
-           uD = Bc(kD),
- ... (216 more removed lines; see GitHub link above)
+       if ((cU = UU.length) > 1)
+         for (var aU, EU, cU, XU = 1, dU = UU[pU[0]], HU = dU.length; XU < cU; ++XU)
+           for (EU = dU, dU = UU[pU[XU]], aU = 0; aU < HU; ++aU) dU[aU][1] += dU[aU][0] = isNaN(EU[aU][1]) ? EU[aU][0] : EU[aU][1]
+     }! function(UU) {
+       iE = SE(UU), jE = iE.format, iE.parse, eE = iE.utcFormat, iE.utcParse
```

#### 1055. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18200-L18201` → after: `L18641-L18642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18641-L18642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18641-L18642) · [Before (L18200-L18201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18200-L18201)

```diff
-     var Fk = aD(10025),
-       jk = aD(9898);
+     var xX = aU(10133),
+       zX = aU(10005);
```

#### 1056. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18216` → after: `L18657-L18683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18657-L18683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18657-L18683) · [Before (L18216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18216)

```diff
-     var Wk = aD(9967),
+ 
+     function NX() {
+       var UU = (0, zX.b)([]),
+         pU = BX,
+         aU = ZX,
+         EU = uX;
+ 
+       function cU(cU) {
+         var XU, dU, HU = Array.from(UU.apply(this, arguments), YX),
+           sU = HU.length,
+           hU = -1;
+         for (const UU of cU)
+           for (XU = 0, ++hU; XU < sU; ++XU)(HU[XU][hU] = [0, +EU(UU, HU[XU].key, hU, cU)]).data = UU;
+         for (XU = 0, dU = (0, xX.d)(pU(HU)); XU < sU; ++XU) HU[dU[XU]].index = XU;
+         return aU(HU, dU), HU
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 1057. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18218` → after: `L18685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18685) · [Before (L18218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18218)

```diff
-       Mk = aD(9982),
+       SX = aU(10090),
```

#### 1058. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18220` → after: `L18687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18687) · [Before (L18220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18220)

```diff
-       Pk = aD(9241),
+       jX = aU(9292),
```

#### 1059. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18222` → after: `L18689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18689) · [Before (L18222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18222)

```diff
-       Gk = aD(9091),
+       QX = aU(9141),
```

#### 1060. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18224` → after: `L18691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18691) · [Before (L18224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18224)

```diff
-       Kk = aD(8972),
+       JX = aU(9057),
```

#### 1061. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18226` → after: `L18693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18693) · [Before (L18226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18226)

```diff
-       Qk = aD(9003),
+       kX = aU(9075),
```

#### 1062. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18228` → after: `L18695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18695) · [Before (L18228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18228)

```diff
-       qk = aD(9993),
+       gX = aU(10099),
```

#### 1063. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18230` → after: `L18697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18697) · [Before (L18230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18230)

```diff
-       Jk = aD(8985),
+       wX = aU(9064),
```

#### 1064. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18232` → after: `L18699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18699) · [Before (L18232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18232)

```diff
-       Xk = aD(9844),
+       Ud = aU(9963),
```

#### 1065. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18234` → after: `L18701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18701) · [Before (L18234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18234)

```diff
-       xk = aD(10003),
+       Ed = aU(10111),
```

#### 1066. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18236` → after: `L18703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18703) · [Before (L18236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18236)

```diff
-       zk = aD(9339),
+       Xd = aU(9388),
```

#### 1067. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18238` → after: `L18705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18705) · [Before (L18238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18238)

```diff
-       lk = aD(10011),
+       Hd = aU(10118),
```

#### 1068. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18241-L18247` → after: `L18708-L18713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18708-L18713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18708-L18713) · [Before (L18241-L18247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18241-L18247)

```diff
-     function Yk(DD) {
-       return function(DD) {
-         if (Array.isArray(DD)) return Uk(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(DD)) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
+     function hd() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function Dd(UU, pU) {
+       if (UU) {
```

#### 1069. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18250-L18255` → after: `L18716-L18725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18716-L18725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18716-L18725) · [Before (L18250-L18255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18250-L18255)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return Uk(DD, ED)
-       }(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? nd(UU, pU) : void 0
+       }
+     }
+ 
+     function vd(UU) {
+       if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
+     }
+ 
+     function Ad(UU) {
+       if (Array.isArray(UU)) return nd(UU)
```

#### 1070. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18274` → after: `L18744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18744) · [Before (L18274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18274)

```diff
-           return 0 === arguments.length || 1 === arguments.length && Zk(arguments.length <= 0 ? void 0 : arguments[0]) ? ED : DD.apply(void 0, arguments)
+           return 0 === arguments.length || 1 === arguments.length && Vd(arguments.length <= 0 ? void 0 : arguments[0]) ? pU : UU.apply(void 0, arguments)
```

#### 1071. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18278` → after: `L18748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18748) · [Before (L18278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18278)

```diff
-         return 1 === ED ? aD : Ok((function() {
+         return 1 === pU ? aU : bd((function() {
```

#### 1072. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18285` → after: `L18755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18755) · [Before (L18285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18285)

```diff
-             var kD = mD.map((function(DD) {
+             var XU, dU = cU.map((function(UU) {
```

#### 1073. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18288` → after: `L18758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18758) · [Before (L18288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18288)

```diff
-             return aD.apply(void 0, Yk(kD).concat(ED))
+             return aU.apply(void 0, (XU = dU, Ad(XU) || vd(XU) || Dd(XU) || hd()).concat(pU))
```

#### 1074. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18326` → after: `L18796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18796) · [Before (L18326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18326)

```diff
-           })) ? aD : (ED = mD, aD = DD.apply(void 0, mD))
+           })) ? aU : (pU = cU, aU = UU.apply(void 0, cU))
```

#### 1075. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18352-L18358` → after: `L18822-L18834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18822-L18834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18822-L18834) · [Before (L18352-L18358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18352-L18358)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return IT(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && Symbol.iterator in Object(DD)) return Array.from(DD)
-       }(DD) || sT(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       return Zd(UU) || Id(UU) || Bd(UU) || Pd()
+     }
+ 
+     function Pd() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function Id(UU) {
+       if ("undefined" !== typeof Symbol && Symbol.iterator in Object(UU)) return Array.from(UU)
+     }
+ 
+     function Zd(UU) {
+       if (Array.isArray(UU)) return ud(UU)
```

#### 1076. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18362-L18365` → after: `L18838-L18860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18838-L18860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18838-L18860) · [Before (L18362-L18365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18362-L18365)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return DD
-       }(DD) || function(DD, ED) {
-         if ("undefined" === typeof Symbol || !(Symbol.iterator in Object(DD))) return;
+       return Nd(UU) || Yd(UU, pU) || Bd(UU, pU) || zd()
+     }
+ 
+     function zd() {
+       throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function Bd(UU, pU) {
+       if (UU) {
+         if ("string" === typeof UU) return ud(UU, pU);
+         var aU = Object.prototype.toString.call(UU).slice(8, -1);
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? ud(UU, pU) : void 0
+       }
+     }
+ 
+     function ud(UU, pU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 1077. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18395-L18398` → after: `L18880-L18881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18880-L18881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18880-L18881) · [Before (L18395-L18398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18395-L18398)

```diff
-     function IT(DD, ED) {
-       (null == ED || ED > DD.length) && (ED = DD.length);
-       for (var aD = 0, cD = new Array(ED); aD < ED; aD++) cD[aD] = DD[aD];
-       return cD
+     function Nd(UU) {
+       if (Array.isArray(UU)) return UU
```

#### 1078. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18417` → after: `L18900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18900) · [Before (L18417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18417)

```diff
-       return ED ? vD : new(hk())(Math.ceil(vD))
+       return pU ? HU : new(sd())(Math.ceil(HU))
```

#### 1079. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18445` → after: `L18928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18928) · [Before (L18445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18445)

```diff
-       return sD > aD ? CT(DD, ED, aD, cD, mD + 1) : (sD < aD && (nD = ED > 0 ? nD + (aD - sD) : nD, vD = ED > 0 ? vD : vD + (aD - sD)), {
+       return hU > aU ? jd(UU, pU, aU, EU, cU + 1) : (hU < aU && (sU = pU > 0 ? sU + (aU - hU) : sU, HU = pU > 0 ? HU : HU + (aU - hU)), {
```

#### 1080. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18511-L18514` → after: `L18994-L18997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R18994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L18994-L18997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L18994-L18997) · [Before (L18511-L18514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18511-L18514)

```diff
-       VT = aD(10017),
-       eT = aD(8966),
-       bT = aD(9258),
-       WT = aD(10020);
+       td = aU(10120),
+       Jd = aU(9051),
+       yd = aU(9306),
+       kd = aU(10124);
```

#### 1081. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18525-L18530` → after: `L19008-L19016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19008-L19016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19008-L19016) · [Before (L18525-L18530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18525-L18530)

```diff
-       return function(DD) {
-         if (Array.isArray(DD)) return AT(DD)
-       }(DD) || function(DD) {
-         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
-       }(DD) || function(DD, ED) {
-         if (!DD) return;
+       return UH(UU) || Od(UU) || wd(UU) || md()
+     }
+ 
+     function md() {
+       throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+     }
+ 
+     function wd(UU, pU) {
+       if (UU) {
```

#### 1082. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18533-L18538` → after: `L19019-L19028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19019-L19028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19019-L19028) · [Before (L18533-L18538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18533-L18538)

```diff
-         "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-         if ("Map" === aD || "Set" === aD) return Array.from(DD);
-         if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return AT(DD, ED)
-       }(DD) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+         return "Object" === aU && UU.constructor && (aU = UU.constructor.name), "Map" === aU || "Set" === aU ? Array.from(UU) : "Arguments" === aU || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aU) ? pH(UU, pU) : void 0
+       }
+     }
+ 
+     function Od(UU) {
+       if ("undefined" !== typeof Symbol && null != UU[Symbol.iterator] || null != UU["@@iterator"]) return Array.from(UU)
+     }
+ 
+     function UH(UU) {
+       if (Array.isArray(UU)) return pH(UU)
```

#### 1083. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18571-L18583` → after: `L19061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19061) · [Before (L18571-L18583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18571-L18583)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != wT(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != wT(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == wT(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = XH(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 1084. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18592` → after: `L19086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19086) · [Before (L18592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18592)

```diff
-       return Nk()(DD) || Nk()(ED) ? aD : (0, eT.C)(ED) ? rk()(DD, ED, aD) : tk()(ED) ? ED(DD) : aD
+       return eX()(UU) || eX()(pU) ? aU : (0, Jd.w)(pU) ? oX()(UU, pU, aU) : tX()(pU) ? pU(UU) : aU
```

#### 1085. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18601` → after: `L19095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19095) · [Before (L18601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18601)

```diff
-           return (0, eT.E)(DD) || parseFloat(DD)
+           return (0, Jd.y)(UU) || parseFloat(UU)
```

#### 1086. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18608` → after: `L19102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19102) · [Before (L18608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18608)

```diff
-         return (0, eT.C)(DD) || DD instanceof Date ? DD : ""
+         return (0, Jd.w)(UU) || UU instanceof Date ? UU : ""
```

#### 1087. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18616` → after: `L19110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19110) · [Before (L18616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18616)

```diff
-           TD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0;
+           dU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.length) && void 0 !== pU ? pU : 0;
```

#### 1088. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18624` → after: `L19118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19118) · [Before (L18624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18624)

```diff
-             if ((0, eT.L)(ID - sD) !== (0, eT.L)(uD - ID)) {
+             if ((0, Jd.D)(DU - hU) !== (0, Jd.D)(vU - DU)) {
```

#### 1089. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18626` → after: `L19120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19120) · [Before (L18626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18626)

```diff
-               if ((0, eT.L)(uD - ID) === (0, eT.L)(vD[1] - vD[0])) {
+               if ((0, Jd.D)(vU - DU) === (0, Jd.D)(HU[1] - HU[0])) {
```

#### 1090. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18666` → after: `L19160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19160) · [Before (L18666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18666)

```diff
-             aD = kD && "none" !== kD ? kD : TD;
+             aU = XU && "none" !== XU ? XU : dU;
```

#### 1091. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18685` → after: `L19179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19179) · [Before (L18685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18685)

```diff
-                 return (0, bT.k)(DD.type).indexOf("Bar") >= 0
+                 return (0, yd.l)(UU.type).indexOf("Bar") >= 0
```

#### 1092. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18693` → after: `L19187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19187) · [Before (L18693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18693)

```diff
-               var wD = Nk()(bD) ? ED : bD;
+               var fU = eX()(rU) ? pU : rU;
```

#### 1093. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18697` → after: `L19191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19191) · [Before (L18697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18697)

```diff
-                 barSize: Nk()(wD) ? void 0 : (0, eT.r)(wD, aD, 0)
+                 barSize: eX()(fU) ? void 0 : (0, Jd.n)(fU, aU, 0)
```

#### 1094. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18712` → after: `L19206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19206) · [Before (L18712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18712)

```diff
-         var nD, sD = (0, eT.r)(ED, cD, 0, !0),
+         var sU, hU = (0, Jd.n)(pU, EU, 0, !0),
```

#### 1095. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18730` → after: `L19224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19224) · [Before (L18730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18730)

```diff
-                   size: uD ? yD : ED.barSize
+                   size: vU ? AU : pU.barSize
```

#### 1096. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18742` → after: `L19236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19236) · [Before (L18742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18742)

```diff
-           var FD = (0, eT.r)(aD, cD, 0, !0);
+           var KU = (0, Jd.n)(aU, EU, 0, !0);
```

#### 1097. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18770` → after: `L19264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19264) · [Before (L18770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18770)

```diff
-           nD = (0, WT.e)({
+           sU = (0, kd.b)({
```

#### 1098. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18781-L18782` → after: `L19275-L19276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19275-L19276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19275-L19276) · [Before (L18781-L18782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18781-L18782)

```diff
-           if (("vertical" === CD || "horizontal" === CD && "middle" === SD) && "center" !== yD && (0, eT.E)(DD[yD])) return NT(NT({}, DD), {}, GT({}, yD, DD[yD] + (ID || 0)));
-           if (("horizontal" === CD || "vertical" === CD && "center" === yD) && "middle" !== SD && (0, eT.E)(DD[SD])) return NT(NT({}, DD), {}, GT({}, SD, DD[SD] + (uD || 0)))
+           if (("vertical" === MU || "horizontal" === MU && "middle" === nU) && "center" !== AU && (0, Jd.y)(UU[AU])) return EH(EH({}, UU), {}, cH({}, AU, UU[AU] + (DU || 0)));
+           if (("horizontal" === MU || "vertical" === MU && "center" === AU) && "middle" !== nU && (0, Jd.y)(UU[nU])) return EH(EH({}, UU), {}, cH({}, nU, UU[nU] + (vU || 0)))
```

#### 1099. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18788-L18791` → after: `L19285-L19286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19285-L19286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19285-L19286) · [Before (L18788-L18791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18788-L18791)

```diff
-           TD = (0, bT.f)(kD, VT.c).filter((function(DD) {
-             return function(DD, ED, aD) {
-               return !!Nk()(ED) || ("horizontal" === DD ? "yAxis" === ED : "vertical" === DD || "x" === aD ? "xAxis" === ED : "y" !== aD || "yAxis" === ED)
-             }(cD, mD, DD.props.direction)
+           dU = (0, yd.g)(XU, td.e).filter((function(UU) {
+             return MH(EU, cU, UU.props.direction)
```

#### 1100. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18855-L18856` → after: `L19350-L19351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19350-L19351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19350-L19351) · [Before (L18855-L18856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18855-L18856)

```diff
-           nD = (ED || aD) && "category" === kD && cD.bandwidth ? cD.bandwidth() / vD : 0;
-         return nD = "angleAxis" === DD.axisType && (null === TD || void 0 === TD ? void 0 : TD.length) >= 2 ? 2 * (0, eT.L)(TD[0] - TD[1]) * nD : nD, ED && (DD.ticks || DD.niceTicks) ? (DD.ticks || DD.niceTicks).map((function(DD) {
+           sU = (pU || aU) && "category" === XU && EU.bandwidth ? EU.bandwidth() / HU : 0;
+         return sU = "angleAxis" === UU.axisType && (null === dU || void 0 === dU ? void 0 : dU.length) >= 2 ? 2 * (0, Jd.D)(dU[0] - dU[1]) * sU : sU, pU && (UU.ticks || UU.niceTicks) ? (UU.ticks || UU.niceTicks).map((function(UU) {
```

#### 1101. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18910` → after: `L19405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19405) · [Before (L18910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18910)

```diff
-           scale: mD.h(),
+           scale: cU.g(),
```

#### 1102. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18922-L18923` → after: `L19417-L19418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19417-L19418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19417-L19418) · [Before (L18922-L18923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18922-L18923)

```diff
-             scale: (cD[sD] || mD.h)(),
-             realScaleType: cD[sD] ? sD : "point"
+             scale: (EU[hU] || cU.g)(),
+             realScaleType: EU[hU] ? hU : "point"
```

#### 1103. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18929` → after: `L19424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19424) · [Before (L18929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18929)

```diff
-           scale: mD.h(),
+           scale: cU.g(),
```

#### 1104. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18953` → after: `L19448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19448) · [Before (L18953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18953)

```diff
-         if (!ED || 2 !== ED.length || !(0, eT.E)(ED[0]) || !(0, eT.E)(ED[1])) return DD;
+         if (!pU || 2 !== pU.length || !(0, Jd.y)(pU[0]) || !(0, Jd.y)(pU[1])) return UU;
```

#### 1105. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L18957` → after: `L19452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19452) · [Before (L18957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L18957)

```diff
-         return (!(0, eT.E)(DD[0]) || DD[0] < aD) && (mD[0] = aD), (!(0, eT.E)(DD[1]) || DD[1] > cD) && (mD[1] = cD), mD[0] > cD && (mD[0] = cD), mD[1] < aD && (mD[1] = aD), mD
+         return (!(0, Jd.y)(UU[0]) || UU[0] < aU) && (cU[0] = aU), (!(0, Jd.y)(UU[1]) || UU[1] > EU) && (cU[1] = EU), cU[0] > EU && (cU[0] = EU), cU[1] < aU && (cU[1] = aU), cU
```

#### 1106. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19018-L19046` → after: `L19513-L19516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19513-L19516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19513-L19516) · [Before (L19018-L19046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19018-L19046)

```diff
-           mD = pT[aD],
-           kD = function() {
-             var DD = (0, jk.e)([]),
-               ED = Vk,
-               aD = Ck,
-               cD = ek;
- 
-             function mD(mD) {
-               var kD, TD, vD = Array.from(DD.apply(this, arguments), bk),
-                 nD = vD.length,
-                 sD = -1;
-               for (const DD of mD)
-                 for (kD = 0, ++sD; kD < nD; ++kD)(vD[kD][sD] = [0, +cD(DD, vD[kD].key, sD, mD)]).data = DD;
-               for (kD = 0, TD = (0, Fk.b)(ED(vD)); kD < nD; ++kD) vD[TD[kD]].index = kD;
-               return aD(vD, TD), vD
-             }
- ... (13 more removed lines; see GitHub link above)
+           cU = IH[aU];
+         return NX().keys(EU).value((function(UU, pU) {
+           return +HH(UU, pU, 0)
+         })).order(BX).offset(cU)(UU)
```

#### 1107. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19059` → after: `L19529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19529) · [Before (L19059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19059)

```diff
-           if ((0, eT.C)(TD)) {
+           if ((0, Jd.w)(dU)) {
```

#### 1108. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19066` → after: `L19536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19536) · [Before (L19066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19066)

```diff
-           } else nD.stackGroups[(0, eT.O)("_stackId_")] = {
+           } else sU.stackGroups[(0, Jd.G)("_stackId_")] = {
```

#### 1109. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19123` → after: `L19593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19593) · [Before (L19123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19123)

```diff
-           var vD = (0, eT.g)(aD, "value", mD[ED.dataKey]);
+           var HU = (0, Jd.h)(aU, "value", cU[pU.dataKey]);
```

#### 1110. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19138` → after: `L19608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19608) · [Before (L19138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19138)

```diff
-         if ("category" === ED.type) return aD[TD] ? aD[TD].coordinate + cD : null;
+         if ("category" === pU.type) return aU[dU] ? aU[dU].coordinate + EU : null;
```

#### 1111. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19148` → after: `L19618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19618) · [Before (L19148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19148)

```diff
-           return cD <= 0 && mD >= 0 ? 0 : mD < 0 ? mD : cD
+           return EU <= 0 && cU >= 0 ? 0 : cU < 0 ? cU : EU
```

#### 1112. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19154` → after: `L19624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19624) · [Before (L19154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19154)

```diff
-         if ((0, eT.C)(cD)) {
+         if ((0, Jd.w)(EU)) {
```

#### 1113. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19167` → after: `L19637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19637) · [Before (L19167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19167)

```diff
-               return [Ak()(ED.concat([DD[0]]).filter(eT.E)), wk()(ED.concat([DD[1]]).filter(eT.E))]
+               return [iX()(pU.concat([UU[0]]).filter(Jd.y)), GX()(pU.concat([UU[1]]).filter(Jd.y))]
```

#### 1114. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19182` → after: `L19652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19652) · [Before (L19182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19182)

```diff
-         if ((0, eT.E)(DD[0])) cD[0] = aD ? DD[0] : Math.min(DD[0], ED[0]);
+         if ((0, Jd.y)(UU[0])) EU[0] = aU ? UU[0] : Math.min(UU[0], pU[0]);
```

#### 1115. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19187` → after: `L19657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19657) · [Before (L19187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19187)

```diff
-         if ((0, eT.E)(DD[1])) cD[1] = aD ? DD[1] : Math.max(DD[1], ED[1]);
+         if ((0, Jd.y)(UU[1])) EU[1] = aU ? UU[1] : Math.max(UU[1], pU[1]);
```

#### 1116. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19212` → after: `L19682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19682) · [Before (L19212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19212)

```diff
-         return DD && DD.length ? ik()(DD, rk()(aD, "type.defaultProps.domain")) ? ED : DD : ED
+         return UU && UU.length ? cd()(UU, oX()(aU, "type.defaultProps.domain")) ? pU : UU : pU
```

#### 1117. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19223` → after: `L19693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19693) · [Before (L19223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19223)

```diff
-         return NT(NT({}, (0, bT.e)(DD, !1)), {}, {
+         return EH(EH({}, (0, yd.c)(UU, !1)), {}, {
```

#### 1118. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19237` → after: `L19707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19707) · [Before (L19237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19237)

```diff
-   9935: (DD, ED, aD) => {
+   10038: (UU, pU, aU) => {
```

#### 1119. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19239-L19240` → after: `L19709-L19710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19709-L19710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19709-L19710) · [Before (L19239-L19240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19239-L19240)

```diff
-       b: () => yD,
-       d: () => uD
+       e: () => KU,
+       g: () => MU
```

#### 1120. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19242` → after: `L19712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19712) · [Before (L19242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19242)

```diff
-     var cD = aD(9781);
+     var EU = aU(9882);
```

#### 1121. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19276-L19288` → after: `L19746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19746) · [Before (L19276-L19288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19276-L19288)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != mD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != mD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == mD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = sU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 1122. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19311` → after: `L19792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19792) · [Before (L19311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19311)

```diff
-         if (void 0 === DD || null === DD || cD.e.isSsr) return {
+         if (void 0 === UU || null === UU || EU.b.isSsr) return {
```

#### 1123. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19315-L19320` → after: `L19796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19796) · [Before (L19315-L19320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19315-L19320)

```diff
-         var aD = function(DD) {
-             var ED = TD({}, DD);
-             return Object.keys(ED).forEach((function(DD) {
-               ED[DD] || delete ED[DD]
-             })), ED
-           }(ED),
+         var aU = nU(pU),
```

#### 1124. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19351` → after: `L19827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19827) · [Before (L19351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19351)

```diff
-   8966: (DD, ED, aD) => {
+   9051: (UU, pU, aU) => {
```

#### 1125. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19353-L19361` → after: `L19829-L19835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19829-L19835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19829-L19835) · [Before (L19353-L19361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19353-L19361)

```diff
-       A: () => jD,
-       C: () => VD,
-       E: () => FD,
-       I: () => CD,
-       L: () => SD,
-       O: () => bD,
-       d: () => GD,
-       g: () => PD,
-       j: () => wD,
+       B: () => MU,
+       D: () => nU,
+       G: () => rU,
+       e: () => FU,
+       h: () => lU,
+       i: () => fU,
+       m: () => RU,
```

#### 1126. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19363-L19364` → after: `L19837-L19840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19837-L19840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19837-L19840) · [Before (L19363-L19364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19363-L19364)

```diff
-       r: () => WD,
-       v: () => MD,
+       o: () => WU,
+       s: () => qU,
+       u: () => VU,
+       w: () => bU,
```

#### 1127. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19367` → after: `L19843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19843) · [Before (L19367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19367)

```diff
-     var cD = aD(8972),
+     var EU = aU(9057),
```

#### 1128. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19369` → after: `L19845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19845) · [Before (L19369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19369)

```diff
-       kD = aD(8985),
+       XU = aU(9064),
```

#### 1129. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19371` → after: `L19847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19847) · [Before (L19371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19371)

```diff
-       vD = aD(9003),
+       HU = aU(9075),
```

#### 1130. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19373` → after: `L19849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19849) · [Before (L19373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19373)

```diff
-       sD = aD(8994),
+       hU = aU(9069),
```

#### 1131. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19375` → after: `L19851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19851) · [Before (L19375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19375)

```diff
-       uD = aD(9241),
+       vU = aU(9292),
```

#### 1132. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19445` → after: `L19921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19921) · [Before (L19445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19445)

```diff
-         return FD(DD) && FD(ED) ? DD - ED : mD()(DD) && mD()(ED) ? DD.localeCompare(ED) : DD instanceof Date && ED instanceof Date ? DD.getTime() - ED.getTime() : String(DD).localeCompare(String(ED))
+         return KU(UU) && KU(pU) ? UU - pU : cU()(UU) && cU()(pU) ? UU.localeCompare(pU) : UU instanceof Date && pU instanceof Date ? UU.getTime() - pU.getTime() : String(UU).localeCompare(String(pU))
```

#### 1133. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19448` → after: `L19924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19924) · [Before (L19448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19448)

```diff
-   9781: (DD, ED, aD) => {
+   9882: (UU, pU, aU) => {
```

#### 1134. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19450` → after: `L19926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19926) · [Before (L19450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19450)

```diff
-       e: () => cD
+       b: () => EU
```

#### 1135. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19468` → after: `L19944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19944) · [Before (L19468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19468)

```diff
-   10041: (DD, ED, aD) => {
+   10158: (UU, pU, aU) => {
```

#### 1136. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19470` → after: `L19946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19946) · [Before (L19470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19470)

```diff
-       b: () => cD
+       d: () => EU
```

#### 1137. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19478` → after: `L19954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19954) · [Before (L19478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19478)

```diff
-   9250: (DD, ED, aD) => {
+   9297: (UU, pU, aU) => {
```

#### 1138. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19486` → after: `L19962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19962) · [Before (L19486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19486)

```diff
-   10037: (DD, ED, aD) => {
+   10150: (UU, pU, aU) => {
```

#### 1139. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19489-L19490` → after: `L19965-L19966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19965-L19966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19965-L19966) · [Before (L19489-L19490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19489-L19490)

```diff
-       e: () => yD,
-       f: () => sD
+       f: () => VU,
+       j: () => vU
```

#### 1140. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19492` → after: `L19968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L19968) · [Before (L19492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19492)

```diff
-     aD(9241), aD(70), aD(9091);
+     aU(9292), aU(76), aU(9141);
```

#### 1141. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19526-L19538` → after: `L20002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20002) · [Before (L19526-L19538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19526-L19538)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != cD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var mD = aD.call(DD, ED || "default");
-             if ("object" != cD(mD)) return mD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == cD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = HU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 1142. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19560-L19566` → after: `L20047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20047) · [Before (L19560-L19566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19560-L19566)

```diff
-           TD = function(DD, ED) {
-             var aD = DD.x,
-               cD = DD.y,
-               mD = ED.x,
-               kD = ED.y;
-             return Math.sqrt(Math.pow(aD - mD, 2) + Math.pow(cD - kD, 2))
-           }({
+           dU = AU({
```

#### 1143. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19604-L19614` → after: `L20096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20096) · [Before (L19604-L19614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19604-L19614)

```diff
-         var yD, SD = function(DD) {
-             var ED = DD.startAngle,
-               aD = DD.endAngle,
-               cD = Math.floor(ED / 360),
-               mD = Math.floor(aD / 360),
-               kD = Math.min(cD, mD);
-             return {
-               startAngle: ED - 360 * kD,
-               endAngle: aD - 360 * kD
-             }
-           }(ED),
+         var DU, vU = MU(pU),
```

#### 1144. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19633` → after: `L20115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20115) · [Before (L19633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19633)

```diff
-   9258: (DD, ED, aD) => {
+   9306: (UU, pU, aU) => {
```

#### 1145. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19635-L19636` → after: `L20117-L20119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20117-L20119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20117-L20119) · [Before (L19635-L19636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19635-L19636)

```diff
-       e: () => BD,
-       f: () => tD,
+       A: () => SU,
+       B: () => xU,
+       c: () => NU,
```

#### 1146. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19638` → after: `L20121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20121) · [Before (L19638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19638)

```diff
-       k: () => AD,
+       i: () => ZU,
```

#### 1147. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19646` → after: `L20128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20128) · [Before (L19646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19646)

```diff
-     var cD = aD(9003),
+     var EU = aU(9075),
```

#### 1148. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19648` → after: `L20130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20130) · [Before (L19648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19648)

```diff
-       kD = aD(9241),
+       XU = aU(9292),
```

#### 1149. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19650` → after: `L20132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20132) · [Before (L19650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19650)

```diff
-       vD = aD(8972),
+       HU = aU(9057),
```

#### 1150. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19652` → after: `L20134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20134) · [Before (L19652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19652)

```diff
-       sD = aD(9091),
+       hU = aU(9141),
```

#### 1151. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19654` → after: `L20136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20136) · [Before (L19654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19654)

```diff
-       uD = aD(8890),
+       vU = aU(8981),
```

#### 1152. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19656-L19660` → after: `L20138-L20142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20138-L20142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20138-L20142) · [Before (L19656-L19660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19656-L19660)

```diff
-       SD = aD(70),
-       CD = aD(9264),
-       FD = aD(8966),
-       jD = aD(9269),
-       VD = aD(9278),
+       nU = aU(76),
+       MU = aU(9311),
+       KU = aU(9051),
+       VU = aU(9327),
+       bU = aU(9336),
```

#### 1153. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19666-L19674` → after: `L20148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20148) · [Before (L19666-L19674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19666-L19674)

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
+       var aU, EU, cU = fU(UU, pU);
```

#### 1154. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19706` → after: `L20190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20190) · [Before (L19706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19706)

```diff
-         return "string" === typeof DD ? DD : DD ? DD.displayName || DD.name || "Component" : ""
+         return "string" === typeof UU ? UU : UU ? UU.displayName || UU.name || "Component" : ""
```

#### 1155. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19737` → after: `L20221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20221) · [Before (L19737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19737)

```diff
-         return !(!(0, FD.E)(aD) || aD <= 0 || !(0, FD.E)(cD) || cD <= 0)
+         return !(!(0, KU.y)(aU) || aU <= 0 || !(0, KU.y)(EU) || EU <= 0)
```

#### 1156. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19753-L19756` → after: `L20241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20241) · [Before (L19753-L19756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19753-L19756)

```diff
-           (function(DD, ED, aD, cD) {
-             var mD, kD = null !== (mD = null === VD.i || void 0 === VD.i ? void 0 : VD.i[cD]) && void 0 !== mD ? mD : [];
-             return ED.startsWith("data-") || !ID()(DD) && (cD && kD.includes(ED) || VD.j.includes(ED)) || aD && VD.e.includes(ED)
-           })(null === (kD = cD) || void 0 === kD ? void 0 : kD[DD], DD, ED, aD) && (mD[DD] = cD[DD])
+           YU(null === (XU = EU) || void 0 === XU ? void 0 : XU[UU], UU, pU, aU) && (cU[UU] = EU[UU])
```

#### 1157. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19812` → after: `L20297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20297) · [Before (L19812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19812)

```diff
-   9269: (DD, ED, aD) => {
+   9327: (UU, pU, aU) => {
```

#### 1158. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19824` → after: `L20309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20309) · [Before (L19824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19824)

```diff
-   10020: (DD, ED, aD) => {
+   10124: (UU, pU, aU) => {
```

#### 1159. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19826` → after: `L20311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20311) · [Before (L19826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19826)

```diff
-       e: () => ID
+       b: () => AU
```

#### 1160. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19828-L19830` → after: `L20313-L20315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20313-L20315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20313-L20315) · [Before (L19828-L19830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19828-L19830)

```diff
-     var cD = aD(9833),
-       mD = aD(9943),
-       kD = aD(9258);
+     var EU = aU(9950),
+       cU = aU(10046),
+       XU = aU(9306);
```

#### 1161. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19864-L19876` → after: `L20349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20349) · [Before (L19864-L19876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19864-L19876)

```diff
-       return (ED = function(DD) {
-         var ED = function(DD, ED) {
-           if ("object" != TD(DD) || !DD) return DD;
-           var aD = DD[Symbol.toPrimitive];
-           if (void 0 !== aD) {
-             var cD = aD.call(DD, ED || "default");
-             if ("object" != TD(cD)) return cD;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === ED ? String : Number)(DD)
-         }(DD, "string");
-         return "symbol" == TD(ED) ? ED : ED + ""
-       }(ED)) in DD ? Object.defineProperty(DD, ED, {
+       return (pU = DU(pU)) in UU ? Object.defineProperty(UU, pU, {
```

#### 1162. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19888` → after: `L20377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20377) · [Before (L19888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19888)

```diff
-         sD = (0, kD.g)(ED, cD.c);
+         hU = (0, XU.i)(pU, EU.b);
```

#### 1163. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19890` → after: `L20379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20379) · [Before (L19890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19890)

```diff
-       var ID, uD = cD.c.defaultProps,
+       var DU, vU = EU.b.defaultProps,
```

#### 1164. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19915` → after: `L20404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20404) · [Before (L19915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19915)

```diff
-           color: (0, mD.N)(ED),
+           color: (0, cU.W)(pU),
```

#### 1165. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19919` → after: `L20408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20408) · [Before (L19919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19919)

```diff
-       })), nD(nD(nD({}, yD), cD.c.getWithHeight(sD, TD)), {}, {
+       })), sU(sU(sU({}, AU), EU.b.getWithHeight(hU, dU)), {}, {
```

#### 1166. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19925` → after: `L20414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20414) · [Before (L19925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19925)

```diff
-   9788: (DD, ED, aD) => {
+   9884: (UU, pU, aU) => {
```

#### 1167. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19927` → after: `L20416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20416) · [Before (L19927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19927)

```diff
-       e: () => vD
+       c: () => HU
```

#### 1168. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19929` → after: `L20418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20418) · [Before (L19929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19929)

```diff
-     var cD = aD(9790),
+     var EU = aU(9889),
```

#### 1169. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19931` → after: `L20420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20420) · [Before (L19931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19931)

```diff
-       kD = aD(9091),
+       XU = aU(9141),
```

#### 1170. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19938` → after: `L20427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20427) · [Before (L19938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19938)

```diff
-   9278: (DD, ED, aD) => {
+   9336: (UU, pU, aU) => {
```

#### 1171. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19942-L19944` → after: `L20431-L20433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20431-L20433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20431-L20433) · [Before (L19942-L19944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19942-L19944)

```diff
-       j: () => vD,
-       l: () => uD,
-       p: () => yD
+       m: () => HU,
+       o: () => vU,
+       r: () => nU
```

#### 1172. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19946-L19947` → after: `L20435-L20436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20435-L20436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20435-L20436) · [Before (L19946-L19947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19946-L19947)

```diff
-     var cD = aD(70),
-       mD = aD(8890),
+     var EU = aU(76),
+       cU = aU(8981),
```

#### 1173. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19957` → after: `L20446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20446) · [Before (L19957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19957)

```diff
-     var vD = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
+     var HU = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
```

#### 1174. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19981-L19985` → after: `L20475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20475) · [Before (L19981-L19985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19981-L19985)

```diff
-           ID.includes(mD) && "function" === typeof kD && (cD || (cD = {}), cD[mD] = function(DD, ED, aD) {
-             return function(cD) {
-               return DD(ED, aD, cD), null
-             }
-           }(kD, ED, aD))
+           DU.includes(cU) && "function" === typeof XU && (EU || (EU = {}), EU[cU] = AU(XU, pU, aU))
```

#### 1175. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L19989` → after: `L20479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20479) · [Before (L19989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L19989)

```diff
-   9266: (DD, ED) => {
+   9320: (UU, pU) => {
```

#### 1176. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20009` → after: `L20499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20499) · [Before (L20009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20009)

```diff
-           case cD:
+           case EU:
```

#### 1177. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20011-L20015` → after: `L20501-L20505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20501-L20505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20501-L20505) · [Before (L20011-L20015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20011-L20015)

```diff
-               case kD:
-               case vD:
-               case TD:
-               case yD:
-               case SD:
+               case XU:
+               case HU:
+               case dU:
+               case AU:
+               case nU:
```

#### 1178. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20019-L20024` → after: `L20509-L20514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20509-L20514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20509-L20514) · [Before (L20019-L20024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20019-L20024)

```diff
-                   case ID:
-                   case sD:
-                   case uD:
-                   case FD:
-                   case CD:
-                   case nD:
+                   case DU:
+                   case hU:
+                   case vU:
+                   case KU:
+                   case MU:
+                   case sU:
```

#### 1179. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20030` → after: `L20520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20520) · [Before (L20030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20030)

```diff
-           case mD:
+           case cU:
```

#### 1180. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20039-L20040` → after: `L20529-L20530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20529-L20530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20529-L20530) · [Before (L20039-L20040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20039-L20040)

```diff
-   9264: (DD, ED, aD) => {
-     DD.exports = aD(9266)
+   9311: (UU, pU, aU) => {
+     UU.exports = aU(9320)
```

#### 1181. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20042` → after: `L20532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20532) · [Before (L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20042)

```diff
-   8868: (DD, ED, aD) => {
+   8964: (UU, pU, aU) => {
```

#### 1182. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20062` → after: `L20552-L20557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20552-L20557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20552-L20557) · [Before (L20062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20062)

```diff
-   9950: (DD, ED, aD) => {
+   10052: (UU, pU, aU) => {
+     function EU(UU, pU, aU) {
+       UU = +UU, pU = +pU, aU = (cU = arguments.length) < 2 ? (pU = UU, UU = 0, 1) : cU < 3 ? 1 : +aU;
+       for (var EU = -1, cU = 0 | Math.max(0, Math.ceil((pU - UU) / aU)), XU = new Array(cU); ++EU < cU;) XU[EU] = UU + EU * aU;
+       return XU
+     }
```

#### 1183. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20065` → after: `L20560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20560) · [Before (L20065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20065)

```diff
-       h: () => vD
+       g: () => sU
```

#### 1184. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20067-L20068` → after: `L20562-L20563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20562-L20563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20562-L20563) · [Before (L20067-L20068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20067-L20068)

```diff
-     var cD = aD(9959),
-       mD = aD(9965);
+     var cU = aU(10061),
+       XU = aU(10066);
```

#### 1185. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20071` → after: `L20566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20566) · [Before (L20071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20071)

```diff
-       var DD, ED, aD = (0, mD.c)().unknown(void 0),
+       var UU, pU, aU = (0, XU.d)().unknown(void 0),
```

#### 1186. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20084-L20085` → after: `L20579-L20580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20579-L20580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20579-L20580) · [Before (L20084-L20085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20084-L20085)

```diff
-           mD = cD ? sD : nD,
-           kD = cD ? nD : sD;
+           XU = cU ? DU : hU,
+           dU = cU ? hU : DU;
```

#### 1187. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20087-L20091` → after: `L20582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20582) · [Before (L20087-L20091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20087-L20091)

```diff
-         var CD = function(DD, ED, aD) {
-           DD = +DD, ED = +ED, aD = (mD = arguments.length) < 2 ? (ED = DD, DD = 0, 1) : mD < 3 ? 1 : +aD;
-           for (var cD = -1, mD = 0 | Math.max(0, Math.ceil((ED - DD) / aD)), kD = new Array(mD); ++cD < mD;) kD[cD] = DD + cD * aD;
-           return kD
-         }(aD).map((function(ED) {
+         var KU = EU(aU).map((function(pU) {
```

#### 1188. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20132` → after: `L20623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20623) · [Before (L20132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20132)

```diff
-   9959: (DD, ED, aD) => {
+   10061: (UU, pU, aU) => {
```

#### 1189. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20163` → after: `L20654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20654) · [Before (L20163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20163)

```diff
-   9965: (DD, ED, aD) => {
+   10066: (UU, pU, aU) => {
```

#### 1190. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20165-L20166` → after: `L20656-L20657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20656-L20657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20656-L20657) · [Before (L20165-L20166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20165-L20166)

```diff
-       c: () => ID,
-       g: () => sD
+       d: () => DU,
+       f: () => hU
```

#### 1191. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20226` → after: `L20717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20717) · [Before (L20226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20226)

```diff
-     var nD = aD(9959);
+     var sU = aU(10061);
```

#### 1192. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20257` → after: `L20748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20748) · [Before (L20257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20257)

```diff
-   10025: (DD, ED, aD) => {
+   10133: (UU, pU, aU) => {
```

#### 1193. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20259` → after: `L20750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20750) · [Before (L20259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20259)

```diff
-       b: () => cD
+       d: () => EU
```

#### 1194. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20264` → after: `L20755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20755) · [Before (L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20264)

```diff
-       return "object" === typeof DD && "length" in DD ? DD : Array.from(DD)
+       return "object" === typeof UU && "length" in UU ? UU : Array.from(UU)
```

#### 1195. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20267` → after: `L20758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20758) · [Before (L20267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20267)

```diff
-   9898: (DD, ED, aD) => {
+   10005: (UU, pU, aU) => {
```

#### 1196. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20274` → after: `L20765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20765) · [Before (L20274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20274)

```diff
-       e: () => cD
+       b: () => EU
```

#### 1197. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20277` → after: `L20768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20768) · [Before (L20277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20277)

```diff
-   9902: (DD, ED, aD) => {
+   10012: (UU, pU, aU) => {
```

#### 1198. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20292-L20301` → after: `L20794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20794) · [Before (L20292-L20301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20292-L20301)

```diff
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == DD ? vD : function(DD) {
-           let ED = Math.floor(DD);
-           if (!(ED >= 0)) throw new Error(`invalid digits: ${DD}`);
-           if (ED > 15) return vD;
-           const aD = 10 ** ED;
-           return function(DD) {
-             this._ += DD[0];
-             for (let ED = 1, cD = DD.length; ED < cD; ++ED) this._ += Math.round(arguments[ED] * aD) / aD + DD[ED]
-           }
-         }(DD)
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == UU ? HU : sU(UU)
```

#### 1199. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20304` → after: `L20797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20797) · [Before (L20304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20304)

```diff
-         this._append`M${this._x0=this._x1=+DD},${this._y0=this._y1=+ED}`
+         this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+pU}`
```

#### 1200. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20310` → after: `L20803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20803) · [Before (L20310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20310)

```diff
-         this._append`L${this._x1=+DD},${this._y1=+ED}`
+         this._append`L${this._x1=+UU},${this._y1=+pU}`
```

#### 1201. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20313` → after: `L20806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20806) · [Before (L20313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20313)

```diff
-         this._append`Q${+DD},${+ED},${this._x1=+aD},${this._y1=+cD}`
+         this._append`Q${+UU},${+pU},${this._x1=+aU},${this._y1=+EU}`
```

#### 1202. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20316` → after: `L20809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20809) · [Before (L20316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20316)

```diff
-         this._append`C${+DD},${+ED},${+aD},${+cD},${this._x1=+mD},${this._y1=+kD}`
+         this._append`C${+UU},${+pU},${+aU},${+EU},${this._x1=+cU},${this._y1=+XU}`
```

#### 1203. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20319` → after: `L20812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20812) · [Before (L20319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20319)

```diff
-         if (DD = +DD, ED = +ED, aD = +aD, mD = +mD, (TD = +TD) < 0) throw new Error(`negative radius: ${TD}`);
+         if (UU = +UU, pU = +pU, aU = +aU, cU = +cU, (dU = +dU) < 0) throw new Error(`negative radius: ${dU}`);
```

#### 1204. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20327` → after: `L20820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20820) · [Before (L20327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20327)

```diff
-         if (null === this._x1) this._append`M${this._x1=DD},${this._y1=ED}`;
+         if (null === this._x1) this._append`M${this._x1=UU},${this._y1=pU}`;
```

#### 1205. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20339-L20340` → after: `L20832-L20833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20832-L20833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20832-L20833) · [Before (L20339-L20340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20339-L20340)

```diff
-             Math.abs(wD - 1) > kD && this._append`L${DD+wD*uD},${ED+wD*yD}`, this._append`A${TD},${TD},0,0,${+(yD*CD>uD*FD)},${this._x1=DD+MD*sD},${this._y1=ED+MD*ID}`
-           } else this._append`L${this._x1=DD},${this._y1=ED}`;
+             Math.abs(fU - 1) > XU && this._append`L${UU+fU*vU},${pU+fU*AU}`, this._append`A${dU},${dU},0,0,${+(AU*MU>vU*KU)},${this._x1=UU+WU*hU},${this._y1=pU+WU*DU}`
+           } else this._append`L${this._x1=UU},${this._y1=pU}`;
```

#### 1206. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20344` → after: `L20837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20837) · [Before (L20344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20344)

```diff
-         if (DD = +DD, ED = +ED, sD = !!sD, (aD = +aD) < 0) throw new Error(`negative radius: ${aD}`);
+         if (UU = +UU, pU = +pU, hU = !!hU, (aU = +aU) < 0) throw new Error(`negative radius: ${aU}`);
```

#### 1207. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20350-L20351` → after: `L20843-L20844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20843-L20844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20843-L20844) · [Before (L20350-L20351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20350-L20351)

```diff
-           FD = sD ? vD - nD : nD - vD;
-         null === this._x1 ? this._append`M${yD},${SD}` : (Math.abs(this._x1 - yD) > kD || Math.abs(this._y1 - SD) > kD) && this._append`L${yD},${SD}`, aD && (FD < 0 && (FD = FD % mD + mD), FD > TD ? this._append`A${aD},${aD},0,1,${CD},${DD-ID},${ED-uD}A${aD},${aD},0,1,${CD},${thi … [truncated]
+           KU = hU ? HU - sU : sU - HU;
+         null === this._x1 ? this._append`M${AU},${nU}` : (Math.abs(this._x1 - AU) > XU || Math.abs(this._y1 - nU) > XU) && this._append`L${AU},${nU}`, aU && (KU < 0 && (KU = KU % cU + cU), KU > dU ? this._append`A${aU},${aU},0,1,${MU},${UU-DU},${pU-vU}A${aU},${aU},0,1,${MU},${thi … [truncated]
```

#### 1208. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20354` → after: `L20847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20847) · [Before (L20354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20354)

```diff
-         this._append`M${this._x0=this._x1=+DD},${this._y0=this._y1=+ED}h${aD=+aD}v${+cD}h${-aD}Z`
+         this._append`M${this._x0=this._x1=+UU},${this._y0=this._y1=+pU}h${aU=+aU}v${+EU}h${-aU}Z`
```

#### 1209. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20368` → after: `L20861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20861) · [Before (L20368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20368)

```diff
-           if (!(DD >= 0)) throw new RangeError(`invalid digits: ${aD}`);
+           if (!(UU >= 0)) throw new RangeError(`invalid digits: ${aU}`);
```

#### 1210. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20376` → after: `L20869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R20869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L20869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/157.js#L20869) · [Before (L20376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/157.js#L20376)

```diff
-   9763: (DD, ED, aD) => {
+   9860: (UU, pU, aU) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 716];
+ export const ids = [158, 718];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L4-L5)

```diff
-   8770: (DD, ED, aD) => {
-     var cD = aD(8775);
+   8855: (UU, pU, aU) => {
+     var EU = aU(8862);
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L48-L51` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L48-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L48-L51) · [Before (L48-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L48-L51)

```diff
-   8768: (DD, ED, aD) => {
-     DD.exports = aD(8770)()
-   },
-   8775: DD => {
+   8846: (UU, pU, aU) => {
+     UU.exports = aU(8855)()
+   },
+   8862: UU => {
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L54)

```diff
-   11061: (DD, ED, aD) => {
+   11183: (UU, pU, aU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L58)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L60-L67` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L60-L67) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L60-L67)

```diff
-       kD = aD(7929),
-       TD = aD(2079),
-       vD = aD(2012),
-       nD = aD(1522),
-       sD = aD(11066),
-       ID = aD(7976),
-       uD = aD(11018),
-       yD = aD(1435);
+       XU = aU(8060),
+       dU = aU(2071),
+       HU = aU(2018),
+       sU = aU(1609),
+       hU = aU(11191),
+       DU = aU(8115),
+       vU = aU(11149),
+       AU = aU(1455);
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L72) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L72)

```diff
-       } = (0, nD.H)(), ED = (0, TD.useNavigatePreserveSearch)(), {
+       } = (0, sU.J)(), pU = (0, dU.useNavigatePreserveSearch)(), {
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L75) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L75)

```diff
-       } = (0, ID.j)();
+       } = (0, DU.i)();
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L77) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L77)

```diff
-         className: mD()("ShaderPackPublishPage AnimFadeIn", (0, kD.p)()),
+         className: cU()("ShaderPackPublishPage AnimFadeIn", (0, XU.k)()),
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L80)

```diff
-           children: (0, yD.jsx)(vD.d, {
+           children: (0, AU.jsx)(HU.b, {
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L91)

```diff
-             ED((0, uD.Q)(DD.packId), {
+             pU((0, vU.T)(UU.packId), {
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L99)

```diff
-   11018: (DD, ED, aD) => {
+   11149: (UU, pU, aU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L103-L104` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L106) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L103-L104)

```diff
-       H: () => yD,
-       K: () => JD,
+       I: () => YU,
```

#### 14. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L107-L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L109) · [Before (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L107-L109)

```diff
-       Q: () => sD,
-       R: () => vD,
-       S: () => QD,
+       T: () => hU,
```

#### 15. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L112-L118` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L113-L117) · [Before (L112-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L112-L118)

```diff
-       _: () => ND,
-       d: () => nD,
-       f: () => FD,
-       g: () => MD,
-       k: () => SD,
-       n: () => tD,
-       q: () => ID,
+       cb: () => RU,
+       e: () => sU,
+       i: () => KU,
+       l: () => WU,
+       o: () => nU,
```

#### 16. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L120-L122` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L119-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L119-L122) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L120-L122)

```diff
-       v: () => RD,
-       w: () => uD,
-       y: () => CD
+       t: () => DU,
+       x: () => IU,
+       y: () => NU,
+       z: () => vU
```

#### 17. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L124-L128` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L124-L128) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L124-L128)

```diff
-     var cD = aD(11027),
-       mD = aD(412),
-       kD = aD(7748),
-       TD = aD(7976);
-     const vD = `${TD.f}/publish`,
+     var EU = aU(11153),
+       cU = aU(434),
+       XU = aU(7848),
+       dU = aU(8115);
+     const HU = `${dU.e}/publish`,
```

#### 18. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L132)

```diff
-       return `${TD.f}/${encodeURIComponent(DD)}`
+       return `${dU.e}/${encodeURIComponent(UU)}`
```

#### 19. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L179)

```diff
-         vD = (null !== (ED = DD.get(bD)) && void 0 !== ED ? ED : AD).split(","),
+         HU = (null !== (pU = UU.get(rU)) && void 0 !== pU ? pU : qU).split(","),
```

#### 20. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L182-L187` → after: `L182-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L182-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L182-L187) · [Before (L182-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L182-L187)

```diff
-         section: "favourites" === TD || "mine" === TD ? TD : "explore",
-         sort: null !== (aD = cD.v.find((ED => ED === DD.get(eD)))) && void 0 !== aD ? aD : MD,
-         withFeatures: uD.filter((DD => vD.includes(DD) && !vD.includes(`-${DD}`))),
-         withoutFeatures: uD.filter((DD => vD.includes(`-${DD}`))),
-         searchQuery: (null === (mD = DD.get(WD)) || void 0 === mD ? void 0 : mD.slice(0, cD.J)) || null,
-         pageNumber: (0, kD.h)(DD.get(kD.e)),
+         section: "favourites" === dU || "mine" === dU ? dU : "explore",
+         sort: null !== (aU = EU.E.find((pU => pU === UU.get(CU)))) && void 0 !== aU ? aU : WU,
+         withFeatures: vU.filter((UU => HU.includes(UU) && !HU.includes(`-${UU}`))),
+         withoutFeatures: vU.filter((UU => HU.includes(`-${UU}`))),
+         searchQuery: (null === (cU = UU.get(TU)) || void 0 === cU ? void 0 : cU.slice(0, EU.P)) || null,
+         pageNumber: (0, XU.f)(UU.get(XU.e)),
```

#### 21. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L195)

```diff
-       (0, kD.i)(DD, VD, "explore" === ED.section ? null : ED.section), (0, kD.i)(DD, eD, ED.sort === MD ? null : ED.sort), (0, kD.i)(DD, bD, cD === AD ? null : cD), (0, kD.i)(DD, WD, ED.searchQuery), (0, kD.i)(DD, wD, null !== (aD = FD(ED.banned)) && void 0 !== aD ? aD : null), ( … [truncated]
+       (0, XU.h)(UU, bU, "explore" === pU.section ? null : pU.section), (0, XU.h)(UU, CU, pU.sort === WU ? null : pU.sort), (0, XU.h)(UU, rU, EU === qU ? null : EU), (0, XU.h)(UU, TU, pU.searchQuery), (0, XU.h)(UU, fU, null !== (aU = KU(pU.banned)) && void 0 !== aU ? aU : null), ( … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L208)

```diff
-       }), `${TD.f}?${ED.toString()}`
+       }), `${dU.e}?${pU.toString()}`
```

#### 23. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L222) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L222)

```diff
-         return "with" === aD ? [ED] : "without" === aD ? [`-${ED}`] : []
+         return "with" === aU ? [pU] : "without" === aU ? [`-${pU}`] : []
```

#### 24. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L259) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L259)

```diff
-         detail: (0, cD.i)(TD.error) ? null : TD.error
+         detail: (0, EU.p)(dU.error) ? null : dU.error
```

#### 25. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L285-L288` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L285-L288) · [Before (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L285-L288)

```diff
-       return DD instanceof mD.e && DD.errorMessageForUser ? DD.errorMessageForUser : ED(aD)
-     }
-   },
-   11129: (DD, ED, aD) => {
+       return UU instanceof cU.c && UU.errorMessageForUser ? UU.errorMessageForUser : pU(aU)
+     }
+   },
+   11270: (UU, pU, aU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L290-L291) · [Before (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L290-L291)

```diff
-       d: () => mD,
-       g: () => kD
+       c: () => cU,
+       e: () => XU
```

#### 27. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L293)

```diff
-     var cD = aD(44);
+     var EU = aU(43);
```

#### 28. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L298-L301` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L298-L301) · [Before (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L298-L301)

```diff
-       return null !== (DD = await cD.d.getItem(mD, ED)) && void 0 !== DD ? DD : null
-     }
-   },
-   11027: (DD, ED, aD) => {
+       return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
+     }
+   },
+   11153: (UU, pU, aU) => {
```

#### 29. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L304-L305` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L304-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L304-L306) · [Before (L304-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L304-L305)

```diff
-       D: () => cD,
-       F: () => yD,
+       C: () => lU,
+       E: () => XU,
+       H: () => HU,
```

#### 30. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L308` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L309) · [Before (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L308)

```diff
-       L: () => uD,
+       O: () => AU,
```

#### 31. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L310-L312` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L311-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L311-L314) · [Before (L310-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L310-L312)

```diff
-       c: () => FD,
-       d: () => VD,
-       f: () => jD,
+       Q: () => fU,
+       U: () => vU,
+       W: () => hU,
+       e: () => KU,
```

#### 32. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L314-L316` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L316-L317) · [Before (L314-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L314-L316)

```diff
-       i: () => WD,
-       m: () => CD,
-       o: () => AD,
+       l: () => VU,
+       n: () => nU,
```

#### 33. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L318` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L319) · [Before (L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L318)

```diff
-       r: () => mD,
+       t: () => MU,
```

#### 34. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L320-L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L321) · [Before (L320-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L320-L321)

```diff
-       v: () => kD,
-       w: () => vD
+       y: () => sU
```

#### 35. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L369) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L369)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(UU)}`
```

#### 36. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L380)

```diff
-       return `shaderPacks/${DD}/${ED}.json`
+       return `shaderPacks/${UU}/${pU}.json`
```

#### 37. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L384` → after: `L384-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L384-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L384-L388) · [Before (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L384)

```diff
-       return null === ED.renderId ? AD(DD, ED.baselineVersion, aD, cD) : `${DD}/${function(DD,ED,aD,cD){return`shaderPacks/${DD}/${ED}/${aD}-${cD}.webp`}(ED.packId,ED.renderId,aD,cD)}`
+       return `shaderPacks/${UU}/${pU}/${aU}-${EU}.webp`
+     }
+ 
+     function qU(UU, pU, aU) {
+       return `shaderPacks/baseline/${UU}/${pU}-${aU}.webp`
```

#### 38. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L388` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L392-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/158.js#L392-L396) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/158.js#L388)

```diff
-       return `${DD}/${function(DD,ED,aD){return`shaderPacks/baseline/${DD}/${ED}-${aD}.webp`}(ED,aD,cD)}`
+       return null === pU.renderId ? RU(UU, pU.baselineVersion, aU, EU) : `${UU}/${WU(pU.packId,pU.renderId,aU,EU)}`
+     }
+ 
+     function RU(UU, pU, aU, EU) {
+       return `${UU}/${qU(pU,aU,EU)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   11169: (DD, ED, aD) => {
+   11311: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L15)

```diff
-     var mD = uD(aD(1399)),
+     var cU = vU(aU(1423)),
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L31-L35` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L31-L35) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L31-L35)

```diff
-       }(aD(70)),
-       TD = uD(aD(8768)),
-       vD = uD(aD(11172)),
-       nD = aD(11179),
-       sD = aD(1435);
+       }(aU(76)),
+       dU = vU(aU(8846)),
+       HU = vU(aU(11315)),
+       sU = aU(11319),
+       hU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L42)

```diff
-         return DD ? aD : ED
+         return UU ? aU : pU
```

#### 5. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L47)

```diff
-       return DD && DD.__esModule ? DD : {
+       return UU && UU.__esModule ? UU : {
```

#### 6. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L55-L62` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L55) · [Before (L55-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L55-L62)

```diff
-         if (Array.isArray(DD) || (aD = function(DD, ED) {
-             if (!DD) return;
-             if ("string" === typeof DD) return SD(DD, ED);
-             var aD = Object.prototype.toString.call(DD).slice(8, -1);
-             "Object" === aD && DD.constructor && (aD = DD.constructor.name);
-             if ("Map" === aD || "Set" === aD) return Array.from(DD);
-             if ("Arguments" === aD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(aD)) return SD(DD, ED)
-           }(DD)) || ED && DD && "number" === typeof DD.length) {
+         if (Array.isArray(UU) || (aU = nU(UU)) || pU && UU && "number" === typeof UU.length) {
```

#### 7. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L127-L136` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L146) · [Before (L127-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L127-L136)

```diff
-       var ED = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (DD) {
-           return !1
-         }
-       }();
+       var pU = WU();
```

#### 8. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L143-L147` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L153) · [Before (L143-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L143-L147)

```diff
-         return function(DD, ED) {
-           if (ED && ("object" === cD(ED) || "function" === typeof ED)) return ED;
-           if (void 0 !== ED) throw new TypeError("Derived constructors may only return object or undefined");
-           return VD(DD)
-         }(this, aD)
+         return TU(this, aU)
```

#### 9. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L187-L199` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L210) · [Before (L187-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L187-L199)

```diff
-         ! function(DD, ED) {
-           if ("function" !== typeof ED && null !== ED) throw new TypeError("Super expression must either be null or a function");
-           Object.defineProperty(DD, "prototype", {
-             value: Object.create(ED && ED.prototype, {
-               constructor: {
-                 value: DD,
-                 writable: !0,
-                 configurable: !0
-               }
-             }),
-             writable: !1
-           }), ED && FD(DD, ED)
-         }(TD, DD);
+         bU(dU, UU);
```

#### 10. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L204-L206` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L215) · [Before (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L204-L206)

```diff
-           return function(DD, ED) {
-             if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-           }(this, TD), bD(VD(aD = kD.call(this, DD, ED)), "handleFormat", (function(DD) {
+           return KU(this, dU), lU(fU(aU = XU.call(this, UU, pU)), "handleFormat", (function(UU) {
```

#### 11. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L257` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L266) · [Before (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L257)

```diff
-                 ED = kD + nD > vD ? vD : kD + nD, sD && sD(ED, DD);
+                 pU = XU + sU > HU ? HU : XU + sU, hU && hU(pU, UU);
```

#### 12. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L261` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L270) · [Before (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L261)

```diff
-                 ED = kD - nD < TD ? TD : kD - nD, sD && sD(ED, DD)
+                 pU = XU - sU < dU ? dU : XU - sU, hU && hU(pU, UU)
```

#### 13. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L278` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L287) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L278)

```diff
-               uD = "horizontal" === mD ? ID + kD : TD - ID;
+               vU = "horizontal" === cU ? DU + XU : dU - DU;
```

#### 14. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L291` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L300) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L291)

```diff
-               SD = kD ? yD - uD - ED : uD - yD - ED;
+               nU = XU ? AU - vU - pU : vU - AU - pU;
```

#### 15. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L300` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L309) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L300)

```diff
-               nD = "horizontal" === kD ? vD + mD : vD;
+               sU = "horizontal" === XU ? HU + cU : HU;
```

#### 16. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L302` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L311) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L302)

```diff
-               fill: "horizontal" === kD ? nD : cD - nD,
+               fill: "horizontal" === XU ? sU : EU - sU,
```

#### 17. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L351` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L360) · [Before (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L351)

```diff
-                 return vD ? DD - ED : ED - DD
+                 return HU ? UU - pU : pU - UU
```

#### 18. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L451` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L460) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L451)

```diff
-   11161: (DD, ED, aD) => {
+   11302: (UU, pU, aU) => {
```

#### 19. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L453-L454` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L462-L463) · [Before (L453-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L453-L454)

```diff
-     ED.e = void 0;
-     var mD = ((cD = aD(11169)) && cD.__esModule ? cD : {
+     pU.b = void 0;
+     var cU = ((EU = aU(11311)) && EU.__esModule ? EU : {
```

#### 20. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L457` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L466) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L457)

```diff
-     ED.e = mD
+     pU.b = cU
```

#### 21. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L459` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L468) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L459)

```diff
-   11179: (DD, ED) => {
+   11319: (UU, pU) => {
```

#### 22. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L468-L469` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L477-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L477-L478) · [Before (L468-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L468-L469)

```diff
-   8770: (DD, ED, aD) => {
-     var cD = aD(8775);
+   8855: (UU, pU, aU) => {
+     var EU = aU(8862);
```

#### 23. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L512-L513` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L521-L522) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L512-L513)

```diff
-   8768: (DD, ED, aD) => {
-     DD.exports = aD(8770)()
+   8846: (UU, pU, aU) => {
+     UU.exports = aU(8855)()
```

#### 24. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L515` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L524) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L515)

```diff
-   8775: DD => {
+   8862: UU => {
```

#### 25. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L518` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L527) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L518)

```diff
-   11172: (DD, ED, aD) => {
+   11315: (UU, pU, aU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L547` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L556) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L547)

```diff
-             ~cD ? this.__entries__[cD][1] = aD : this.__entries__.push([ED, aD])
+             ~EU ? this.__entries__[EU][1] = aU : this.__entries__.push([pU, aU])
```

#### 27. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L576-L598` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L609) · [Before (L576-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L576-L598)

```diff
-           this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = function(DD, ED) {
-             var aD = !1,
-               cD = !1,
-               mD = 0;
- 
-             function kD() {
-               aD && (aD = !1, DD()), cD && nD()
-             }
- 
-             function vD() {
-               TD(kD)
-             }
- 
-             function nD() {
-               var DD = Date.now();
-               if (aD) {
- ... (7 more removed lines; see GitHub link above)
+           this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = HU(this.refresh.bind(this), 20)
```

#### 28. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L667-L674` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L692) · [Before (L667-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L667-L674)

```diff
-         mD = function(DD) {
-           for (var ED = {}, aD = 0, cD = ["top", "right", "bottom", "left"]; aD < cD.length; aD++) {
-             var mD = cD[aD],
-               kD = DD["padding-" + mD];
-             ED[mD] = SD(kD)
-           }
-           return ED
-         }(cD),
+         cU = VU(EU),
```

#### 29. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L679-L681` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L697) · [Before (L679-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L679-L681)

```diff
-       if ("border-box" === cD.boxSizing && (Math.round(vD + kD) !== ED && (vD -= CD(cD, "left", "right") + kD), Math.round(nD + TD) !== aD && (nD -= CD(cD, "top", "bottom") + TD)), ! function(DD) {
-           return DD === uD(DD).document.documentElement
-         }(DD)) {
+       if ("border-box" === EU.boxSizing && (Math.round(HU + XU) !== pU && (HU -= KU(EU, "left", "right") + XU), Math.round(sU + dU) !== aU && (sU -= KU(EU, "top", "bottom") + dU)), !TU(UU)) {
```

#### 30. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L695-L698` → after: `L711-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L711-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L711-L730) · [Before (L695-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L695-L698)

```diff
-       return mD ? jD(DD) ? function(DD) {
-         var ED = DD.getBBox();
-         return eD(0, 0, ED.width, ED.height)
-       }(DD) : FD(DD) : yD
+       return UU === AU(UU).document.documentElement
+     }
+ 
+     function fU(UU) {
+       var pU = UU.x,
+         aU = UU.y,
+         EU = UU.width,
+         cU = UU.height,
+         XU = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+         dU = Object.create(XU.prototype);
+       return vU(dU, {
+         x: pU,
+         y: aU,
+         width: EU,
+         height: cU,
+         top: aU,
+ ... (4 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L714` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L746) · [Before (L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L714)

```diff
-           var DD = VD(this.target);
+           var UU, pU = (UU = this.target, cU ? rU(UU) ? bU(UU) : CU(UU) : nU);
```

#### 32. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L722-L739` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/159.js#L754) · [Before (L722-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/159.js#L722-L739)

```diff
-         var aD = function(DD) {
-           var ED = DD.x,
-             aD = DD.y,
-             cD = DD.width,
-             mD = DD.height,
-             kD = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
-             TD = Object.create(kD.prototype);
-           return ID(TD, {
-             x: ED,
-             y: aD,
-             width: cD,
-             height: mD,
-             top: aD,
-             right: ED + cD,
-             bottom: mD + aD,
-             left: ED
- ... (2 more removed lines; see GitHub link above)
+         var aU = fU(pU);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L1)

```diff
- /*! For license information please see 1snwdh.160.cd0963eb.chunk.js.LICENSE.txt */
+ /*! For license information please see emduab.160.4b9a2645.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L5) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L5)

```diff
-   42405: (DD, ED) => {
+   42620: (UU, pU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L14-L16` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L14-L16) · [Before (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L14-L16)

```diff
-     }, ED.f = ED.e
-   },
-   11471: (DD, ED) => {
+     }, pU.h = pU.e
+   },
+   11620: (UU, pU) => {
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L30)

```diff
-   11566: (DD, ED) => {
+   11708: (UU, pU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L35-L41` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L35-L41) · [Before (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L35-L41)

```diff
-     ED.c = {
-       prefix: "fas",
-       iconName: aD,
-       icon: [512, 512, cD, mD, kD]
-     }, ED.e = ED.c
-   },
-   42412: (DD, ED) => {
+     pU.b = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.d = pU.b
+   },
+   42627: (UU, pU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L50-L52) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L50-L52)

```diff
-     }, ED.g = ED.c
-   },
-   42420: (DD, ED) => {
+     }, pU.f = pU.c
+   },
+   42630: (UU, pU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L61-L63` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L61-L63) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L61-L63)

```diff
-     }, ED.d = ED.b
-   },
-   42427: (DD, ED) => {
+     }, pU.f = pU.b
+   },
+   42637: (UU, pU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L68-L74` → after: `L68-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L68-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L68-L74) · [Before (L68-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L68-L74)

```diff
-     ED.c = {
-       prefix: "fas",
-       iconName: aD,
-       icon: [512, 512, cD, mD, kD]
-     }, ED.e = ED.c
-   },
-   11944: (DD, ED) => {
+     pU.d = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.h = pU.d
+   },
+   12067: (UU, pU) => {
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L83-L85` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L83-L85) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L83-L85)

```diff
-     }, ED.i = ED.e
-   },
-   12081: (DD, ED) => {
+     }, pU.f = pU.e
+   },
+   12204: (UU, pU) => {
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L90-L96` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L90-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L90-L96) · [Before (L90-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L90-L96)

```diff
-     ED.e = {
-       prefix: "fas",
-       iconName: aD,
-       icon: [512, 512, cD, mD, kD]
-     }, ED.g = ED.e
-   },
-   42430: (DD, ED) => {
+     pU.b = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.c = pU.b
+   },
+   42643: (UU, pU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L101)

```diff
-     ED.d = {
+     pU.b = {
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L105-L107` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L105-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L105-L107) · [Before (L105-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L105-L107)

```diff
-     }, ED.e = ED.d
-   },
-   12322: (DD, ED) => {
+     }, pU.e = pU.b
+   },
+   12446: (UU, pU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L112-L118` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L112-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L112-L118) · [Before (L112-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L112-L118)

```diff
-     ED.e = {
-       prefix: "fas",
-       iconName: aD,
-       icon: [512, 512, cD, mD, kD]
-     }, ED.h = ED.e
-   },
-   11319: (DD, ED) => {
+     pU.d = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.e = pU.d
+   },
+   11465: (UU, pU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L131)

```diff
-   12606: (DD, ED) => {
+   12744: (UU, pU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L140-L142` → after: `L140-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L140-L142) · [Before (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L140-L142)

```diff
-     }, ED.h = ED.d
-   },
-   42432: (DD, ED) => {
+     }, pU.g = pU.d
+   },
+   42645: (UU, pU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L151-L153` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L151-L153) · [Before (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L151-L153)

```diff
-     }, ED.e = ED.c
-   },
-   42437: (DD, ED) => {
+     }, pU.g = pU.c
+   },
+   42648: (UU, pU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L158)

```diff
-     ED.b = {
+     pU.c = {
```

#### 18. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L162-L164)

```diff
-     }, ED.c = ED.b
-   },
-   12631: (DD, ED) => {
+     }, pU.f = pU.c
+   },
+   12764: (UU, pU) => {
```

#### 19. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L169)

```diff
-     ED.c = {
+     pU.e = {
```

#### 20. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L173-L175` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L173-L175) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L173-L175)

```diff
-     }, ED.e = ED.c
-   },
-   42441: (DD, ED) => {
+     }, pU.i = pU.e
+   },
+   42652: (UU, pU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L179)

```diff
-     ED.d = {
+     pU.b = {
```

#### 22. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L183-L185` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L183-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L183-L185) · [Before (L183-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L183-L185)

```diff
-     }, ED.h = ED.d
-   },
-   42443: (DD, ED) => {
+     }, pU.f = pU.b
+   },
+   42656: (UU, pU) => {
```

#### 23. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L194-L196` → after: `L194-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L194-L196) · [Before (L194-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L194-L196)

```diff
-     }, ED.g = ED.d
-   },
-   43055: (DD, ED) => {
+     }, pU.f = pU.d
+   },
+   43307: (UU, pU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L204)

```diff
-       return (aD = cD[kD.toLowerCase()]) ? aD : (aD = mD[kD.toLowerCase()]) || (1 === kD.length ? kD.charCodeAt(0) : void 0)
+       return (aU = EU[XU.toLowerCase()]) ? aU : (aU = cU[XU.toLowerCase()]) || (1 === XU.length ? XU.charCodeAt(0) : void 0)
```

#### 25. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L293-L294` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/160.js#L293-L294) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/160.js#L293-L294)

```diff
-   8770: (DD, ED, aD) => {
-     var cD = aD(8775);
+   8855: (UU, pU, aU) => {
+     var EU = aU(8862);
```
