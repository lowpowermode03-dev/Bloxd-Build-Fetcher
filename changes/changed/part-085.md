# Changed — Bundle Modifications Report (Part 085 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `85 / 182` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 084](part-084.md) · [Part 086 →](part-086.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/main.js` (2041 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L15470-L15471` → after: `L15481-L15483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15481-L15483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15481-L15483) · [Before (L15470-L15471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15470-L15471)

```diff
-           function bm(mm, Hm, Um) {
-             return "intel" === mm.vendor && mm.architecture === Hm && Um.includes("Windows")
+           function om(mm) {
+             const xm = (0, Fm.g)(`social${mm}`);
+             return null !== xm ? xm : (0, Xm.i)() ? `http://${(0,em.l)()}:${Xm.f.socialServerPorts[mm]}` : (0, Xm.e)() ? `https://social${mm}.preprod.bloxd.io` : `https://social${mm}.bloxd.io`
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L15475-L15476` → after: `L15487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15487) · [Before (L15475-L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15475-L15476)

```diff
-             var Hm, Um;
-             return bm(mm, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Hm = null === (Um = globalThis.navigator) || void 0 === Um ? void 0 : Um.userAgent) && void 0 !== Hm ? Hm : "")
+             return `social_updates_${mm}`
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L15480-L15482` → after: `L15498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15498) · [Before (L15480-L15482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15480-L15482)

```diff
-             var Hm, Um;
-             let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Hm = null === (Um = globalThis.navigator) || void 0 === Um ? void 0 : Um.userAgent) && void 0 !== Hm ? Hm : "";
-             return "qualcomm" === mm.vendor && !dm.includes("Windows")
+             return mm.replace(/[^0-9a-zA-Z]/g, "").toUpperCase()
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L15486` → after: `L15502-L15519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15502-L15519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15502-L15519) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15486)

```diff
-             return "android" === Hm && !mm.vendor && !mm.architecture
+             switch (mm.kind) {
+               case "play":
+                 return "play" === xm.kind && mm.gameNameWithVariation === xm.gameNameWithVariation && mm.lobbyName === xm.lobbyName;
+               case "makeWorld":
+                 return "makeWorld" === xm.kind && mm.gameNameWithVariation === xm.gameNameWithVariation;
+               case "makeCustomGame":
+                 return "makeCustomGame" === xm.kind
+             }
+           }
+           const wm = 3,
+             Im = 6,
+             Em = "partyCode",
+             Bm = "qr",
+             pm = new RegExp(`[?&]${Em}=([0-9a-zA-Z]+)`);
+ 
+           function lm(mm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L15491-L15492` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15524) · [Before (L15491-L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15491-L15492)

```diff
-             let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (Hm = null === (Um = globalThis.navigator) || void 0 === Um ? void 0 : Um.userAgent) && void 0 !== Hm ? Hm : "";
-             return "qualcomm" === mm.vendor && "adreno-7xx" === mm.architecture && dm.includes("Windows")
+             return lm(null !== (xm = null === (Qm = pm.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : mm)
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L15494-L15506` → after: `L15526-L15665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15526-L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15526-L15665) · [Before (L15494-L15506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15494-L15506)

```diff
-           const Im = "webGpuOldIntelDriver",
-             Nm = "webGpuIntelGen9",
-             sm = "webGpuGpuClassWebGl",
-             pm = "webGpuWasmArmWebGl",
-             Mm = "webGlHoldbackSpared",
-             Km = "webGpuRestoreLost"
-         }, , (mm, Hm, Um) => {
-           Um.d(Hm, {
-             c: () => Dm,
-             e: () => Am,
-             i: () => Bm,
-             k: () => Lm,
-             n: () => xm
+ 
+           function im(mm) {
+             var xm;
+             const Qm = null === (xm = /^#\s*([0-9a-zA-Z]+)$/.exec(mm.trim())) || void 0 === xm ? void 0 : xm[1];
+             return void 0 === Qm ? null : lm(Qm)
+           }
+ 
+           function Wm(mm) {
+             var xm;
+             const Qm = null === (xm = pm.exec(mm)) || void 0 === xm ? void 0 : xm[1];
+             return void 0 === Qm ? null : lm(Qm)
+           }
+           const jm = "socialBar:profanePartyCode",
+             qm = "socialBar:invitedPartyEnded";
+ 
+           function zm(mm) {
+ ... (124 more added lines; see GitHub link above)
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L15508` → after: `L15667-L15790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15667-L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15667-L15790) · [Before (L15508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15508)

```diff
-           var dm = Um(812);
+           var am = "undefined" !== typeof window ? window : {
+               screen: {},
+               navigator: {}
+             },
+             Xm = (am.matchMedia || function() {
+               return {
+                 matches: !1
+               }
+             }).bind(am),
+             Om = {
+               get passive() {
+                 return !0
+               }
+             },
+             nm = function() {};
+           am.addEventListener && am.addEventListener("p", nm, Om), am.removeEventListener && am.removeEventListener("p", nm, !1);
+ ... (108 more added lines; see GitHub link above)
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L15515` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15797) · [Before (L15515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15515)

```diff
-               powerPreference: dm.d
+               powerPreference: am.b
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L15520` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15802) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15520)

```diff
-                 powerPreference: dm.d,
+                 powerPreference: am.b,
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L15536` → after: `L15818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15818) · [Before (L15536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15536)

```diff
-               (0, dm.H)(mm, Hm, Fm)
+               (0, am.E)(mm, xm, Km)
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L15550-L15551` → after: `L15832-L15833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15832-L15833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15832-L15833) · [Before (L15550-L15551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15550-L15551)

```diff
-               vendor: null !== (Hm = null === (Um = mm.info) || void 0 === Um ? void 0 : Um.vendor) && void 0 !== Hm ? Hm : "",
-               architecture: null !== (dm = null === (xm = mm.info) || void 0 === xm ? void 0 : xm.architecture) && void 0 !== dm ? dm : ""
+               vendor: null !== (xm = null === (Qm = mm.info) || void 0 === Qm ? void 0 : Qm.vendor) && void 0 !== xm ? xm : "",
+               architecture: null !== (am = null === (Xm = mm.info) || void 0 === Xm ? void 0 : Xm.architecture) && void 0 !== am ? am : ""
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L15557` → after: `L15839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15839) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15557)

```diff
-             return /swiftshader/i.test(`${null!==(Hm=null===(Um=mm.info)||void 0===Um?void 0:Um.vendor)&&void 0!==Hm?Hm:""} ${null!==(dm=null===(xm=mm.info)||void 0===xm?void 0:xm.architecture)&&void 0!==dm?dm:""}`)
+             return /swiftshader/i.test(`${null!==(xm=null===(Qm=mm.info)||void 0===Qm?void 0:Qm.vendor)&&void 0!==xm?xm:""} ${null!==(am=null===(Xm=mm.info)||void 0===Xm?void 0:Xm.architecture)&&void 0!==am?am:""}`)
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L15562` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15844) · [Before (L15562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15562)

```diff
-             return null !== (Hm = null !== (Um = null === (dm = mm.info) || void 0 === dm ? void 0 : dm.isFallbackAdapter) && void 0 !== Um ? Um : mm.isFallbackAdapter) && void 0 !== Hm && Hm
+             return null !== (xm = null !== (Qm = null === (am = mm.info) || void 0 === am ? void 0 : am.isFallbackAdapter) && void 0 !== Qm ? Qm : mm.isFallbackAdapter) && void 0 !== xm && xm
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L15568` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15850) · [Before (L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15568)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , , , (mm, xm, Qm) => {
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L15572-L15574` → after: `L15853-L15855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15853-L15855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15853-L15855) · [Before (L15572-L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15572-L15574)

```diff
-             D: () => Km,
-             H: () => Im,
-             I: () => lm,
+             E: () => um,
+             F: () => Dm,
+             b: () => om,
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L15576-L15579` → after: `L15857-L15860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15857-L15860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15857-L15860) · [Before (L15576-L15579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15576-L15579)

```diff
-             e: () => Qm,
-             h: () => Mm,
-             k: () => pm,
-             o: () => Nm,
+             f: () => Am,
+             i: () => Jm,
+             m: () => Pm,
+             p: () => cm,
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L15582` → after: `L15864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15864) · [Before (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15582)

```diff
-             x: () => Fm
+             y: () => Ym
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L15606` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15888) · [Before (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15606)

```diff
-                     vendor: null !== (Um = mm.getParameter(null !== (dm = null === Pm || void 0 === Pm ? void 0 : Pm.UNMASKED_VENDOR_WEBGL) && void 0 !== dm ? dm : mm.VENDOR)) && void 0 !== Um ? Um : "",
+                     vendor: null !== (Qm = mm.getParameter(null !== (am = null === Ym || void 0 === Ym ? void 0 : Ym.UNMASKED_VENDOR_WEBGL) && void 0 !== am ? am : mm.VENDOR)) && void 0 !== Qm ? Qm : "",
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L15633` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15915) · [Before (L15633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15633)

```diff
-             return xm ? dm : void 0
+             return Xm ? am : void 0
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L15660` → after: `L15942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15942) · [Before (L15660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15660)

```diff
-             return xm && null !== (mm = dm) && void 0 !== mm && mm.renderer ? dm : bm
+             return Xm && null !== (mm = am) && void 0 !== mm && mm.renderer ? am : em
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L15677` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15959) · [Before (L15677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15677)

```diff
-             Rm ??= null !== (Hm = null === (Um = mm.getSupportedExtensions()) || void 0 === Um ? void 0 : Um.includes("KHR_parallel_shader_compile")) && void 0 !== Hm ? Hm : null
+             Vm ??= null !== (xm = null === (Qm = mm.getSupportedExtensions()) || void 0 === Qm ? void 0 : Qm.includes("KHR_parallel_shader_compile")) && void 0 !== xm ? xm : null
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L15697` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15979) · [Before (L15697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15697)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L15702-L15706` → after: `L15983-L15988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15983-L15988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15983-L15988) · [Before (L15702-L15706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15702-L15706)

```diff
-             e: () => lm,
-             g: () => bm,
-             j: () => qm,
-             m: () => Qm,
-             p: () => pm,
+             d: () => Dm,
+             h: () => em,
+             k: () => om,
+             l: () => km,
+             n: () => Jm,
+             o: () => Tm,
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L15709` → after: `L15991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15991) · [Before (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15709)

```diff
-             w: () => Nm,
+             v: () => Fm,
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L15712-L15714` → after: `L15994-L15996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15994-L15996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L15994-L15996) · [Before (L15712-L15714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15712-L15714)

```diff
-           var dm = Um(838),
-             xm = Um(825),
-             Am = Um(25);
+           var am = Qm(814),
+             Xm = Qm(798),
+             Om = Qm(32);
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L15757` → after: `L16039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16039) · [Before (L15757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15757)

```diff
-             return dm.l.includes(mm) ? mm : null
+             return am.n.includes(mm) ? mm : null
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L15776` → after: `L16058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16058) · [Before (L15776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15776)

```diff
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm.d.old_intel_webgpu_v1,
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.e.old_intel_webgpu_v1,
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L15791` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16073) · [Before (L15791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15791)

```diff
-         }, , , , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L15793-L15794` → after: `L16075-L16076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16075-L16076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16075-L16076) · [Before (L15793-L15794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15793-L15794)

```diff
-             d: () => Bm,
-             g: () => bm,
+             e: () => gm,
+             h: () => em,
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L15796` → after: `L16078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16078) · [Before (L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15796)

```diff
-             m: () => hm
+             n: () => ym
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L15798-L15800` → after: `L16080-L16082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16080-L16082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16080-L16082) · [Before (L15798-L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15798-L15800)

```diff
-           var dm = Um(829),
-             xm = Um(25),
-             Am = Um(831);
+           var am = Qm(802),
+             Xm = Qm(32),
+             Om = Qm(811);
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L15804` → after: `L16086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16086) · [Before (L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15804)

```diff
-               const Um = Am.Cb[mm].bucketWeights;
+               const Qm = Om.Gb[mm].bucketWeights;
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L15819` → after: `L16101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16101) · [Before (L15819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15819)

```diff
-             for (const Hm in Am.Cb) mm[Hm] = Dm(Hm);
+             for (const xm in Om.Gb) mm[xm] = nm(xm);
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L15824` → after: `L16106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16106) · [Before (L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15824)

```diff
-             const Hm = Am.Cb[mm].bucketWeights;
+             const xm = Om.Gb[mm].bucketWeights;
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L15850` → after: `L16132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16132) · [Before (L15850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15850)

```diff
-             throw new Error(`Failed to determine A/B testing bucket: test key=${Um} user percentile=${Hm} bucket weights=${JSON.stringify(mm)}`)
+             throw new Error(`Failed to determine A/B testing bucket: test key=${Qm} user percentile=${xm} bucket weights=${JSON.stringify(mm)}`)
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L15855` → after: `L16137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16137) · [Before (L15855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15855)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L15860-L15862` → after: `L16142-L16146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16142-L16146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16142-L16146) · [Before (L15860-L15862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15860-L15862)

```diff
-             Cb: () => Em,
-             D: () => em,
-             Fb: () => dm,
+             A: () => Im,
+             Db: () => cm,
+             E: () => pm,
+             G: () => bm,
+             Gb: () => Mm,
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L15866-L15869` → after: `L16152-L16153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16152-L16153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16152-L16153) · [Before (L15866-L15869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15866-L15869)

```diff
-             N: () => am,
-             P: () => Qm,
-             Q: () => cm,
-             R: () => km,
+             M: () => Fm,
+             O: () => tm,
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L15875-L15877` → after: `L16158-L16160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16158-L16160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16158-L16160) · [Before (L15875-L15877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15875-L15877)

```diff
-             Z: () => Xm,
-             bb: () => lm,
-             c: () => Am,
+             ab: () => Sm,
+             b: () => Om,
+             db: () => Vm,
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L15879` → after: `L16162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16162) · [Before (L15879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15879)

```diff
-             eb: () => hm,
+             fb: () => Km,
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L15883` → after: `L16165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16165) · [Before (L15883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15883)

```diff
-             hb: () => Sm,
+             i: () => hm,
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L15892-L15894` → after: `L16173-L16177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16173-L16177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16173-L16177) · [Before (L15892-L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15892-L15894)

```diff
-             r: () => om,
-             sb: () => ym,
-             v: () => Cm,
+             pb: () => wm,
+             qb: () => Am,
+             rb: () => lm,
+             t: () => sm,
+             tb: () => ym,
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L15896-L15898` → after: `L16179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16179) · [Before (L15896-L15898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15896-L15898)

```diff
-             xb: () => Pm,
-             yb: () => xm,
-             z: () => rm,
+             x: () => Bm,
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L15983` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16263) · [Before (L15983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L15983)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"]
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"]
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L16003` → after: `L16283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16283) · [Before (L16003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16003)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"]
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"]
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L16023` → after: `L16303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16303) · [Before (L16023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16023)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L16028` → after: `L16308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16308) · [Before (L16028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16028)

```diff
-                 summary: "Ended 12-12: Adreno 6xx Android app phones keep WebGPU as the default; WebGL2 was not better and stays as a 5% holdback.",
+                 summary: "On Android app phones with Adreno 6xx graphics, whether the game does better with WebGL2 as the default than with WebGPU.",
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L16032` → after: `L16312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16312) · [Before (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16032)

```diff
-                     description: "WebGPU stays the default on these phones."
+                     description: "WebGPU is the default on these phones."
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L16040-L16041` → after: `L16320-L16321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16320-L16321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16320-L16321) · [Before (L16040-L16041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16040-L16041)

```diff
-                   adreno6_webgpu: 95,
-                   adreno6_webgl2: 5
+                   adreno6_webgpu: 50,
+                   adreno6_webgl2: 50
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L16044` → after: `L16324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16324) · [Before (L16044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16044)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L16065` → after: `L16345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16345) · [Before (L16065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16065)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L16086` → after: `L16366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16366) · [Before (L16086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16086)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L16107` → after: `L16387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16387) · [Before (L16107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16107)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L16133` → after: `L16413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16413) · [Before (L16133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16133)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L16154` → after: `L16434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16434) · [Before (L16154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16154)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L16176` → after: `L16456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16456) · [Before (L16176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16176)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L16198` → after: `L16478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16478) · [Before (L16198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16198)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L16220` → after: `L16500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16500) · [Before (L16220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16220)

```diff
-                 ccuAnalyticsOtherLabels: ["xh"],
+                 ccuAnalyticsOtherLabels: ["Zc"],
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L16252` → after: `L16532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16532) · [Before (L16252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16252)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L16274` → after: `L16554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16554) · [Before (L16274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16274)

```diff
-                 ccuAnalyticsOtherLabels: ["mh"]
+                 ccuAnalyticsOtherLabels: ["Pc"]
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L16294` → after: `L16574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16574) · [Before (L16294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16294)

```diff
-                 ccuAnalyticsOtherLabels: ["Uh", "site_used"],
+                 ccuAnalyticsOtherLabels: ["Jc", "site_used"],
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L16315` → after: `L16595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16595) · [Before (L16315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16315)

```diff
-                 ccuAnalyticsOtherLabels: ["Uh", "site_used"],
+                 ccuAnalyticsOtherLabels: ["Jc", "site_used"],
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L16481` → after: `L16658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16658) · [Before (L16481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16481)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "bc"],
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L16503` → after: `L16680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16680) · [Before (L16503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16503)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L16525` → after: `L16702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16702) · [Before (L16525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16525)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L16553` → after: `L16730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16730) · [Before (L16553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16553)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L16645` → after: `L16779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16779) · [Before (L16645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16645)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "bc"],
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L16756` → after: `L16890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16890) · [Before (L16756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16756)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L16778` → after: `L16912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L16912) · [Before (L16778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16778)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L16874-L16901` → after: `L17008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17008) · [Before (L16874-L16901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16874-L16901)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
-                 ccuFromExposure: !0,
-                 primaryMetric: "return_days_1_to_7"
-               },
-               cg_save_progress_v1: {
-                 name: "CrazyGames save your progress",
-                 summary: "Whether CrazyGames guests back from 10+ minutes of play are asked to log in to save their progress.",
-                 arms: {
-                   control: {
-                     label: "Sign-in prompt only (current)",
-                     description: "Only the existing sign-in prompt."
-                   },
-                   home_card: {
-                     label: "Home page card",
-                     description: "A card above Top Games on each return home once they have played 10+ minutes that visit, until closed."
-                   },
- ... (12 more removed lines; see GitHub link above)
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L16988` → after: `L17072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17072) · [Before (L16988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L16988)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "bc"],
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L17010` → after: `L17094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17094) · [Before (L17010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17010)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L17051` → after: `L17135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17135) · [Before (L17051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17051)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L17099` → after: `L17183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17183) · [Before (L17099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17099)

```diff
-                 ccuAnalyticsOtherLabels: ["site_used", "GF"],
+                 ccuAnalyticsOtherLabels: ["site_used", "bc"],
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L17121` → after: `L17205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17205) · [Before (L17121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17121)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L17148` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17232) · [Before (L17148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17148)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L17169` → after: `L17253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17253) · [Before (L17169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17169)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L17192` → after: `L17276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17276) · [Before (L17192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17192)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L17289` → after: `L17373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17373) · [Before (L17289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17289)

```diff
-                 ccuAnalyticsOtherLabels: ["YF"],
+                 ccuAnalyticsOtherLabels: ["Dc"],
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L17311` → after: `L17395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17395) · [Before (L17311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17311)

```diff
-                 ccuAnalyticsOtherLabels: ["YF"],
+                 ccuAnalyticsOtherLabels: ["Dc"],
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L17333` → after: `L17417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17417) · [Before (L17333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17333)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L17375` → after: `L17459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17459) · [Before (L17375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17375)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L17418` → after: `L17502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17502) · [Before (L17418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17418)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L17481` → after: `L17565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17565) · [Before (L17481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17481)

```diff
-                 ccuAnalyticsOtherLabels: ["Uh"],
+                 ccuAnalyticsOtherLabels: ["Jc"],
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L17503` → after: `L17587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17587) · [Before (L17503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17503)

```diff
-                 ccuAnalyticsOtherLabels: ["GF"],
+                 ccuAnalyticsOtherLabels: ["bc"],
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L17525` → after: `L17609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17609) · [Before (L17525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17525)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L17552` → after: `L17636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17636) · [Before (L17552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17552)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L17574` → after: `L17658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17658) · [Before (L17574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17574)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L17595` → after: `L17679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17679) · [Before (L17595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17595)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L17617` → after: `L17701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17701) · [Before (L17617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17617)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L17638` → after: `L17722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17722) · [Before (L17638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17638)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L17660` → after: `L17744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17744) · [Before (L17660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17660)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L17703` → after: `L17787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17787) · [Before (L17703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17703)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L17726` → after: `L17810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17810) · [Before (L17726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17726)

```diff
-                 ccuAnalyticsOtherLabels: ["xh", "YF"],
+                 ccuAnalyticsOtherLabels: ["Zc", "Dc"],
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L17748` → after: `L17832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17832) · [Before (L17748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17748)

```diff
-                 ccuAnalyticsOtherLabels: ["Ch"],
+                 ccuAnalyticsOtherLabels: ["Lc"],
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L17787-L17788` → after: `L17871-L17872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17871-L17872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17871-L17872) · [Before (L17787-L17788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17787-L17788)

```diff
-                   restore: 0,
-                   control: 100
+                   restore: 50,
+                   control: 50
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L17791` → after: `L17875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17875) · [Before (L17791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17791)

```diff
-                 ccuAnalyticsOtherLabels: ["xh"],
+                 ccuAnalyticsOtherLabels: ["Zc"],
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L17834` → after: `L17918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L17918) · [Before (L17834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17834)

```diff
-                 ccuAnalyticsOtherLabels: ["xh"],
+                 ccuAnalyticsOtherLabels: ["Zc"],
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L17922` → after: `L18006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18006) · [Before (L17922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17922)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , (mm, xm, Qm) => {
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L17924` → after: `L18008-L18009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18008-L18009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18008-L18009) · [Before (L17924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17924)

```diff
-             e: () => dm,
+             A: () => Om,
+             d: () => am,
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L17926-L17930` → after: `L18011-L18014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18011-L18014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18011-L18014) · [Before (L17926-L17930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17926-L17930)

```diff
-             g: () => Pm,
-             i: () => Bm,
-             l: () => Dm,
-             o: () => Fm,
-             s: () => Lm,
+             j: () => Ym,
+             m: () => gm,
+             n: () => nm,
+             q: () => Km,
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L17939-L17953` → after: `L18023-L18037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18023-L18037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18023-L18037) · [Before (L17939-L17953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17939-L17953)

```diff
-               operatingSystem: "mh",
-               platformType: "GF",
-               gpuVendor: "wF",
-               gpuFamily: "Ah",
-               softwareRenderer: "ph",
-               iosDeviceClass: "Ch",
-               deviceMemory: "Xh",
-               screenResolutionBand: "zh",
-               refreshHzBand: "Zh",
-               renderBackend: "YF",
-               webgpuFallbackReason: "Rh",
-               antiAliasing: "nh",
-               shaderPackActive: "bh",
-               shaderPackShadows: "Kh",
-               gpuClass: "xh"
+               operatingSystem: "Pc",
+               platformType: "bc",
+               gpuVendor: "Vc",
+               gpuFamily: "kc",
+               softwareRenderer: "Ec",
+               iosDeviceClass: "Lc",
+               deviceMemory: "jc",
+               screenResolutionBand: "Rc",
+               refreshHzBand: "zc",
+               renderBackend: "Dc",
+               webgpuFallbackReason: "Uc",
+               antiAliasing: "Cc",
+               shaderPackActive: "Gc",
+               shaderPackShadows: "lc",
+               gpuClass: "Zc"
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L17959` → after: `L18043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18043) · [Before (L17959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17959)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L17977-L17983` → after: `L18061-L18067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18061-L18067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18061-L18067) · [Before (L17977-L17983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L17977-L17983)

```diff
-           var dm = Um(884),
-             xm = Um(454),
-             Am = Um(25),
-             Dm = Um(106),
-             Bm = Um(845),
-             Pm = Um(876),
-             Lm = Um(881);
+           var am = Qm(758),
+             Xm = Qm(433),
+             Om = Qm(32),
+             nm = Qm(102),
+             gm = Qm(824),
+             Ym = Qm(857),
+             cm = Qm(866);
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L18164-L18165` → after: `L18248-L18249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18248-L18249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18248-L18249) · [Before (L18164-L18165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18164-L18165)

```diff
-             Rm = xm.qb.filter((mm => am[mm].enabled)),
-             lm = xm.vb.filter((mm => km[mm].enabled)),
+             Vm = Xm.nb.filter((mm => Fm[mm].enabled)),
+             Dm = Xm.tb.filter((mm => bm[mm].enabled)),
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L18171` → after: `L18255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18255) · [Before (L18171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18171)

```diff
-             return xm.p.includes(mm) && am[mm].enabled
+             return Xm.o.includes(mm) && Fm[mm].enabled
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L18175` → after: `L18259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18259) · [Before (L18175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18175)

```diff
-             const Hm = (0, Bm.b)();
+             const xm = (0, gm.d)();
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L18189` → after: `L18273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18273) · [Before (L18189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18189)

```diff
-             if (pm(xm)) return console.info(`Site used is ${xm}, kept from this tab's entry URL`), xm;
+             if (Jm(Xm)) return console.info(`Site used is ${Xm}, kept from this tab's entry URL`), Xm;
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L18197` → after: `L18281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18281) · [Before (L18197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18197)

```diff
-           (0, Lm.d)(Mm);
+           (0, cm.c)(Am);
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L18218` → after: `L18302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18302) · [Before (L18218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18218)

```diff
-               return !(bm(mm) || -1 !== mm.indexOf("localhost:") || -1 !== mm.indexOf("https://bloxdhop") || -1 !== mm.indexOf("https://www.bloxdhop") || -1 !== mm.indexOf("bloxd.io") || -1 !== mm.indexOf("192.168") || !(0, Pm.i)() && (0, dm.r)(function(mm) {
+               return !(em(mm) || -1 !== mm.indexOf("localhost:") || -1 !== mm.indexOf("https://bloxdhop") || -1 !== mm.indexOf("https://www.bloxdhop") || -1 !== mm.indexOf("bloxd.io") || -1 !== mm.indexOf("192.168") || !(0, Ym.h)() && (0, am.j)(function(mm) {
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L18246` → after: `L18329-L18330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18329-L18330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18329-L18330) · [Before (L18246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18246)

```diff
-             f: () => Lm
+             g: () => Km,
+             i: () => cm
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L18248-L18249` → after: `L18332-L18333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18332-L18333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18332-L18333) · [Before (L18248-L18249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18248-L18249)

```diff
-           var dm = Um(847),
-             xm = Um(854);
+           var am = Qm(833),
+             Xm = Qm(838);
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L18262-L18264` → after: `L18346-L18348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18346-L18348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18346-L18348) · [Before (L18262-L18264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18262-L18264)

```diff
-                 if ("object" !== typeof Hm || null === Hm || !Object.prototype.hasOwnProperty.call(Hm, xm.e)) return null;
-                 const Um = xm.j.safeParse(Hm[xm.e]);
-                 return Um.success ? Um.data : (console.warn(`App bridge: the app's injected hello is invalid: ${dm.Q(Um.error)}`), null)
+                 if ("object" !== typeof xm || null === xm || !Object.prototype.hasOwnProperty.call(xm, Xm.c)) return null;
+                 const Qm = Xm.h.safeParse(xm[Xm.c]);
+                 return Qm.success ? Qm.data : (console.warn(`App bridge: the app's injected hello is invalid: ${am.W(Qm.error)}`), null)
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L18291` → after: `L18375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18375) · [Before (L18291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18291)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L18293` → after: `L18377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18377) · [Before (L18293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18293)

```diff
-             d: () => lU,
+             e: () => VQ,
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L18295` → after: `L18379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18379) · [Before (L18295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18295)

```diff
-             i: () => SH,
+             h: () => Bx,
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L18297` → after: `L18381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18381) · [Before (L18297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18297)

```diff
-             n: () => HU,
+             m: () => xQ,
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L18299` → after: `L18383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18383) · [Before (L18299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18299)

```diff
-             t: () => wH,
+             s: () => Cx,
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L18301-L18304` → after: `L18385-L18387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18385-L18387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18385-L18387) · [Before (L18301-L18304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18301-L18304)

```diff
-             y: () => ZH,
-             B: () => CH,
-             C: () => kU,
-             G: () => TH,
+             w: () => sx,
+             A: () => Gx,
+             E: () => FQ,
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L18306-L18307` → after: `L18389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18389) · [Before (L18306-L18307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18306-L18307)

```diff
-             J: () => bU,
-             N: () => xU,
+             K: () => zx,
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L18310-L18311` → after: `L18392-L18393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18392-L18393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18392-L18393) · [Before (L18310-L18311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18310-L18311)

```diff
-             S: () => dU,
-             V: () => KU,
+             T: () => tQ,
+             W: () => Um,
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L18313-L18317` → after: `L18395-L18401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18395-L18401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18395-L18401) · [Before (L18313-L18317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18313-L18317)

```diff
-             ab: () => GH,
-             eb: () => JH,
-             ib: () => FU,
-             kb: () => iH,
-             lb: () => gH
+             _: () => AQ,
+             cb: () => fx,
+             fb: () => Lx,
+             hb: () => Nx,
+             lb: () => cQ,
+             ob: () => Hx,
+             qb: () => lx
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L18346` → after: `L18430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18430) · [Before (L18346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18346)

```diff
-               const xm = Um?.Parent ? new Am : this;
+               const Xm = Qm?.Parent ? new Om : this;
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L18555` → after: `L18639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18639) · [Before (L18555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18555)

```diff
-             for (const dm of Um) "number" === typeof dm ? Hm.push(`[${dm}]`) : "symbol" === typeof dm ? Hm.push(`[${JSON.stringify(String(dm))}]`) : /[^\w$]/.test(dm) ? Hm.push(`[${JSON.stringify(dm)}]`) : (Hm.length && Hm.push("."), Hm.push(dm));
+             for (const am of Qm) "number" === typeof am ? xm.push(`[${am}]`) : "symbol" === typeof am ? xm.push(`[${JSON.stringify(String(am))}]`) : /[^\w$]/.test(am) ? xm.push(`[${JSON.stringify(am)}]`) : (xm.length && xm.push("."), xm.push(am));
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L18562` → after: `L18646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18646) · [Before (L18562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18562)

```diff
-             for (const dm of Um) Hm.push(`\u2716 ${dm.message}`), dm.path?.length && Hm.push(`  \u2192 at ${om(dm.path)}`);
+             for (const am of Qm) xm.push(`\u2716 ${am.message}`), am.path?.length && xm.push(`  \u2192 at ${hm(am.path)}`);
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L18807` → after: `L18891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18891) · [Before (L18807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18807)

```diff
-               im.init(mm, Hm), mm._zod.pattern = [...mm?._zod.bag?.patterns ?? []].pop() ?? (Um = mm._zod.bag, new RegExp(`^${Um?`[\\s\\S]{${Um?.minimum??0},${Um?.maximum??""}}`:"[\\s\\S]*"}$`)), mm._zod.parse = (Um, dm) => {
+               Hm.init(mm, xm), mm._zod.pattern = [...mm?._zod.bag?.patterns ?? []].pop() ?? (Qm = mm._zod.bag, new RegExp(`^${Qm?`[\\s\\S]{${Qm?.minimum??0},${Qm?.maximum??""}}`:"[\\s\\S]*"}$`)), mm._zod.parse = (Qm, am) => {
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L18901` → after: `L18985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L18985) · [Before (L18901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L18901)

```diff
-               if (!mm.shape?.[xm]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${xm}": expected a Zod schema`);
+               if (!mm.shape?.[Xm]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${Xm}": expected a Zod schema`);
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L19012` → after: `L19096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19096) · [Before (L19012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19012)

```diff
-                 return new RegExp(`^(${mm.map((mm=>bm(mm.source))).join("|")})$`)
+                 return new RegExp(`^(${mm.map((mm=>em(mm.source))).join("|")})$`)
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L19042` → after: `L19126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19126) · [Before (L19042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19042)

```diff
-                 if (!dm || 0 === Object.keys(dm).length) throw new Error(`Invalid discriminated union option at index "${Hm.options.indexOf(Um)}"`);
+                 if (!am || 0 === Object.keys(am).length) throw new Error(`Invalid discriminated union option at index "${xm.options.indexOf(Qm)}"`);
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L19055` → after: `L19139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19139) · [Before (L19055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19055)

```diff
-                 if (!mm || 0 === mm.size) throw new Error(`Invalid discriminated union option at index "${Hm.options.indexOf(dm)}"`);
+                 if (!mm || 0 === mm.size) throw new Error(`Invalid discriminated union option at index "${xm.options.indexOf(am)}"`);
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L19057` → after: `L19141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19141) · [Before (L19057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19057)

```diff
-                   if (Um.has(Hm)) throw new Error(`Duplicate discriminator value "${String(Hm)}"`);
+                   if (Qm.has(xm)) throw new Error(`Duplicate discriminator value "${String(xm)}"`);
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L19159` → after: `L19243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19243) · [Before (L19159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19159)

```diff
-               mm._zod.values = dm, mm._zod.pattern = new RegExp(`^(${Um.filter((mm=>pm.has(typeof mm))).map((mm=>"string"===typeof mm?Mm(mm):mm.toString())).join("|")})$`), mm._zod.parse = (Hm, xm) => {
+               mm._zod.values = am, mm._zod.pattern = new RegExp(`^(${Qm.filter((mm=>Jm.has(typeof mm))).map((mm=>"string"===typeof mm?Am(mm):mm.toString())).join("|")})$`), mm._zod.parse = (xm, Xm) => {
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L19172` → after: `L19256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19256) · [Before (L19172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19172)

```diff
-               mm._zod.values = Um, mm._zod.pattern = new RegExp(`^(${Hm.values.map((mm=>"string"===typeof mm?Mm(mm):mm?Mm(mm.toString()):String(mm))).join("|")})$`), mm._zod.parse = (dm, xm) => {
+               mm._zod.values = Qm, mm._zod.pattern = new RegExp(`^(${xm.values.map((mm=>"string"===typeof mm?Am(mm):mm?Am(mm.toString()):String(mm))).join("|")})$`), mm._zod.parse = (am, Xm) => {
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L19187` → after: `L19271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19271) · [Before (L19187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19187)

```diff
-                   return (Dm instanceof Promise ? Dm : Promise.resolve(Dm)).then((mm => (Um.value = mm, Um)))
+                   return (nm instanceof Promise ? nm : Promise.resolve(nm)).then((mm => (Qm.value = mm, Qm)))
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L19203` → after: `L19287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19287) · [Before (L19203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19203)

```diff
-                 return mm ? new RegExp(`^(${bm(mm.source)})?$`) : void 0
+                 return mm ? new RegExp(`^(${em(mm.source)})?$`) : void 0
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L19215` → after: `L19299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19299) · [Before (L19215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19215)

```diff
-                 return mm ? new RegExp(`^(${bm(mm.source)}|null)$`) : void 0
+                 return mm ? new RegExp(`^(${em(mm.source)}|null)$`) : void 0
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L19326` → after: `L19410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19410) · [Before (L19326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19326)

```diff
-                 return Object.keys(dm).length ? dm : void 0
+                 return Object.keys(am).length ? am : void 0
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L19620` → after: `L19704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19704) · [Before (L19620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19620)

```diff
-               catchValue: "function" === typeof Hm ? Hm : () => Hm
+               catchValue: "function" === typeof xm ? xm : () => xm
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L19648` → after: `L19732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19732) · [Before (L19648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19648)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L19650-L19651` → after: `L19734-L19736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19734-L19736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19734-L19736) · [Before (L19650-L19651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19650-L19651)

```diff
-             e: () => bm,
-             f: () => Fm,
+             c: () => em,
+             g: () => Km,
+             h: () => cm,
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L19653-L19654` → after: `L19738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19738) · [Before (L19653-L19654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19653-L19654)

```diff
-             l: () => am,
-             m: () => hm
+             n: () => ym
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L19656-L19663` → after: `L19740-L19747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19740-L19747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19740-L19747) · [Before (L19656-L19663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19656-L19663)

```diff
-           var dm = Um(847),
-             xm = Um(861),
-             Am = Um(868);
-           const Dm = dm.I({
-               safeArea: xm.f,
-               notificationCanAsk: dm.i(),
-               pushToken: dm.C(dm.eb()),
-               privacyOptionsRequired: dm.C(dm.i())
+           var am = Qm(833),
+             Xm = Qm(846),
+             Om = Qm(855);
+           const nm = am.K({
+               safeArea: Xm.j,
+               notificationCanAsk: am.h(),
+               pushToken: am.E(am.hb()),
+               privacyOptionsRequired: am.E(am.h())
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L19665-L19666` → after: `L19749-L19750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19749-L19750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19749-L19750) · [Before (L19665-L19666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19665-L19666)

```diff
-             Bm = dm.I({
-               protocol: dm.G(),
+             gm = am.K({
+               protocol: am.I(),
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L19668-L19670` → after: `L19752-L19754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19752-L19754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19752-L19754) · [Before (L19668-L19670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19668-L19670)

```diff
-               appVersion: dm.eb(),
-               build: dm.eb(),
-               capabilities: dm.S(dm.eb(), dm.G())
+               appVersion: am.hb(),
+               build: am.hb(),
+               capabilities: am.Y(am.hb(), am.I())
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L19672-L19673` → after: `L19756-L19757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19756-L19757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19756-L19757) · [Before (L19672-L19673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19672-L19673)

```diff
-             Pm = dm.J(dm.C(Am.g)),
-             Lm = dm.t(Bm, {
+             Ym = am.O(am.E(Om.f)),
+             cm = am.s(gm, {
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L19676` → after: `L19760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19760) · [Before (L19676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19676)

```diff
-             Fm = dm.t(Bm, {
+             Km = am.s(gm, {
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L19680-L19682` → after: `L19764-L19766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19764-L19766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19764-L19766) · [Before (L19680-L19682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19680-L19682)

```diff
-             hm = dm.I({
-               protocols: dm.g(dm.G()),
-               webVersion: dm.eb()
+             ym = am.K({
+               protocols: am.g(am.I()),
+               webVersion: am.hb()
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L19690` → after: `L19774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19774) · [Before (L19690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19690)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L19692-L19694` → after: `L19776-L19778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19776-L19778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19776-L19778) · [Before (L19692-L19694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19692-L19694)

```diff
-             b: () => Dm,
-             d: () => Am,
-             f: () => xm
+             e: () => nm,
+             f: () => Om,
+             j: () => Xm
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L19696-L19701` → after: `L19780-L19785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19780-L19785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19780-L19785) · [Before (L19696-L19701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19696-L19701)

```diff
-           var dm = Um(847);
-           const xm = dm.I({
-               top: dm.G(),
-               right: dm.G(),
-               bottom: dm.G(),
-               left: dm.G()
+           var am = Qm(833);
+           const Xm = am.K({
+               top: am.I(),
+               right: am.I(),
+               bottom: am.I(),
+               left: am.I()
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L19704` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19788) · [Before (L19704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19704)

```diff
-               setOrientation: dm.I({
+               setOrientation: am.K({
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L19711` → after: `L19795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19795) · [Before (L19711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19711)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L19713-L19714` → after: `L19797-L19798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19797-L19798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19797-L19798) · [Before (L19713-L19714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19713-L19714)

```diff
-             d: () => Am,
-             g: () => xm
+             b: () => Om,
+             f: () => Xm
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L19716-L19720` → after: `L19800-L19804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19800-L19804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19800-L19804) · [Before (L19716-L19720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19716-L19720)

```diff
-           var dm = Um(847);
-           const xm = dm.I({
-               token: dm.eb(),
-               fromRecovery: dm.i(),
-               accountId: dm.J(dm.eb())
+           var am = Qm(833);
+           const Xm = am.K({
+               token: am.hb(),
+               fromRecovery: am.h(),
+               accountId: am.O(am.hb())
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L19724-L19727` → after: `L19808-L19811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19808-L19811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19808-L19811) · [Before (L19724-L19727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19724-L19727)

```diff
-                 params: dm.I({
-                   token: dm.C(dm.eb()),
-                   fromRecovery: dm.i(),
-                   accountId: dm.J(dm.eb())
+                 params: am.K({
+                   token: am.E(am.hb()),
+                   fromRecovery: am.h(),
+                   accountId: am.O(am.hb())
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L19729` → after: `L19813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19813) · [Before (L19729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19729)

```diff
-                 result: dm.I({}),
+                 result: am.K({}),
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L19733` → after: `L19817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19817) · [Before (L19733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19733)

```diff
-         }, , , , , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L19751` → after: `L19835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19835) · [Before (L19751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19751)

```diff
-             i: () => xm
+             h: () => Xm
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L19753` → after: `L19837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19837) · [Before (L19753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19753)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L19755` → after: `L19839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19839) · [Before (L19755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19755)

```diff
-             d: () => xm,
+             c: () => Xm,
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L19767-L19831` → after: `L19851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19851) · [Before (L19767-L19831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19767-L19831)

```diff
-         }, , , (mm, Hm, Um) => {
-           Um.d(Hm, {
-             B: () => Pm,
-             F: () => Lm,
-             e: () => xm,
-             g: () => Am,
-             j: () => Dm,
-             n: () => Fm,
-             r: () => hm,
-             v: () => am,
-             z: () => km
-           });
-           var dm = Um(768);
-           const xm = "/__dev/lan-address",
-             Am = "phoneHost",
-             Dm = "phoneKey",
- ... (49 more removed lines; see GitHub link above)
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L19833` → after: `L19853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19853) · [Before (L19833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19833)

```diff
-             d: () => Pm
+             c: () => Ym
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L19835-L19838` → after: `L19855-L19858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19855-L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19855-L19858) · [Before (L19835-L19838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19835-L19838)

```diff
-           var dm = Um(854),
-             xm = Um(845),
-             Am = Um(25),
-             Dm = Um(106);
+           var am = Qm(838),
+             Xm = Qm(824),
+             Om = Qm(32),
+             nm = Qm(102);
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L19845-L19846` → after: `L19865-L19866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19865-L19866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19865-L19866) · [Before (L19845-L19846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19845-L19846)

```diff
-             const mm = (0, xm.b)();
-             return null !== mm ? (0, dm.l)(mm, "appCheck") : !!(0, xm.d)() || "1" === Am.i.getItem(Bm) && void 0 !== window.ReactNativeWebView
+             const mm = (0, Xm.d)();
+             return null !== mm ? (0, am.j)(mm, "appCheck") : !!(0, Xm.g)() || "1" === Om.i.getItem(gm) && void 0 !== window.ReactNativeWebView
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L19850-L19852` → after: `L19870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19870) · [Before (L19850-L19852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19850-L19852)

```diff
-             b: () => hm,
-             d: () => Lm,
-             f: () => Fm,
+             c: () => ym,
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L19854-L19856` → after: `L19872-L19876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19872-L19876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19872-L19876) · [Before (L19854-L19856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19854-L19856)

```diff
-             h: () => km,
-             i: () => Rm,
-             l: () => am
+             k: () => Km,
+             m: () => em,
+             o: () => bm,
+             r: () => Vm,
+             s: () => Fm
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L19858` → after: `L19878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19878) · [Before (L19858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19858)

```diff
-           var dm = Um(891);
+           var am = Qm(882);
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L19880` → after: `L19900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19900) · [Before (L19880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19880)

```diff
-             return "vm" === mm || dm.g.includes(mm)
+             return "vm" === mm || am.i.includes(mm)
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L19890-L19891` → after: `L19910-L19911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19910-L19911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19910-L19911) · [Before (L19890-L19891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19890-L19891)

```diff
-             (null !== (Um = mm.antiAliasing) && void 0 !== Um ? Um : Hm.antiAliasing) && Hm.antiAliasing && (xm.antiAliasing = mm.antiAliasing);
-             const Am = null !== (dm = mm.pixelScale) && void 0 !== dm ? dm : Hm.pixelScale;
+             (null !== (Qm = mm.antiAliasing) && void 0 !== Qm ? Qm : xm.antiAliasing) && xm.antiAliasing && (Xm.antiAliasing = mm.antiAliasing);
+             const Om = null !== (am = mm.pixelScale) && void 0 !== am ? am : xm.pixelScale;
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L19898-L19899` → after: `L19918-L19919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19918-L19919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19918-L19919) · [Before (L19898-L19899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19898-L19899)

```diff
-             void 0 !== Hm.antiAliasing && mm.antiAliasing === am.antiAliasing && (dm.antiAliasing = null !== (xm = Hm.antiAliasing) && void 0 !== xm ? xm : Um.antiAliasing);
-             void 0 !== Hm.pixelScale && mm.pixelScale === am.pixelScale && (dm.pixelScale = null !== (Am = Hm.pixelScale) && void 0 !== Am ? Am : Um.pixelScale);
+             void 0 !== xm.antiAliasing && mm.antiAliasing === Fm.antiAliasing && (am.antiAliasing = null !== (Xm = xm.antiAliasing) && void 0 !== Xm ? Xm : Qm.antiAliasing);
+             void 0 !== xm.pixelScale && mm.pixelScale === Fm.pixelScale && (am.pixelScale = null !== (Om = xm.pixelScale) && void 0 !== Om ? Om : Qm.pixelScale);
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L19902` → after: `L19922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19922) · [Before (L19902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19902)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L19906` → after: `L19925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19925) · [Before (L19906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19906)

```diff
-             E: () => Bm,
+             G: () => Om,
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L19908-L19909` → after: `L19927-L19930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19927-L19930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19927-L19930) · [Before (L19908-L19909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19908-L19909)

```diff
-             I: () => lm,
-             d: () => am,
+             J: () => Xm,
+             N: () => gm,
+             Q: () => Vm,
+             R: () => Dm,
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L19911` → after: `L19932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19932) · [Before (L19911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19911)

```diff
-             g: () => sm,
+             f: () => em,
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L19913` → after: `L19934-L19935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19934-L19935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19934-L19935) · [Before (L19913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19913)

```diff
-             k: () => Fm,
+             l: () => cm,
+             n: () => Km,
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L19917-L19919` → after: `L19938-L19939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19938-L19939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19938-L19939) · [Before (L19917-L19919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19917-L19919)

```diff
-             t: () => km,
-             u: () => Im,
-             x: () => Am
+             w: () => Ym,
+             z: () => bm
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L19941` → after: `L19961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19961) · [Before (L19941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19941)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L19943-L19945` → after: `L19963-L19965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19963-L19965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19963-L19965) · [Before (L19943-L19945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19943-L19945)

```diff
-             c: () => xm,
-             f: () => dm,
-             h: () => Am
+             b: () => Xm,
+             e: () => am,
+             g: () => Om
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L19954` → after: `L19974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19974) · [Before (L19954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19954)

```diff
-             }(mm)) && void 0 !== Hm ? Hm : "all"
+             }(mm)) && void 0 !== xm ? xm : "all"
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L19958` → after: `L19978-L19979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19978-L19979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19978-L19979) · [Before (L19958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19958)

```diff
-             A: () => bm,
+             B: () => Pm,
+             C: () => Ym,
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L19961-L19967` → after: `L19983-L19985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19983-L19985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19983-L19985) · [Before (L19961-L19967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19961-L19967)

```diff
-             L: () => hm,
-             P: () => Dm,
-             Q: () => lm,
-             T: () => Im,
-             W: () => Lm,
-             c: () => Mm,
-             d: () => am,
+             J: () => um,
+             K: () => cm,
+             e: () => Am,
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L19969` → after: `L19987-L19989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19987-L19989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19987-L19989) · [Before (L19969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19969)

```diff
-             i: () => km,
+             g: () => Om,
+             j: () => bm,
+             k: () => Km,
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L19971` → after: `L19991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19991) · [Before (L19971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19971)

```diff
-             n: () => Rm,
+             p: () => gm,
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L19973` → after: `L19993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19993) · [Before (L19973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19973)

```diff
-             s: () => sm,
+             t: () => Zm,
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L19975` → after: `L19995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19995) · [Before (L19975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19975)

```diff
-             y: () => pm
+             x: () => em
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L19977-L19978` → after: `L19997-L19998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19997-L19998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L19997-L19998) · [Before (L19977-L19978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19977-L19978)

```diff
-           var dm = Um(895),
-             xm = Um(906);
+           var am = Qm(884),
+             Xm = Qm(896);
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L19980` → after: `L20000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20000) · [Before (L19980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19980)

```diff
-             Dm = [...dm.f, "_unloaded"],
+             nm = [...am.e, "_unloaded"],
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L19998` → after: `L20018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20018) · [Before (L19998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L19998)

```diff
-             return xm.M.some((Hm => Hm === mm))
+             return Xm.R.some((xm => xm === mm))
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L20000` → after: `L20020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20020) · [Before (L20000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20000)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L20002-L20004` → after: `L20022-L20023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20022-L20023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20022-L20023) · [Before (L20002-L20004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20002-L20004)

```diff
-             $b: () => Qm,
-             A: () => Lm,
-             Ab: () => RU,
+             $: () => yQ,
+             Ac: () => Hx,
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L20007` → after: `L20027-L20029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20027-L20029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20027-L20029) · [Before (L20007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20007)

```diff
-             Eb: () => NU,
+             Db: () => oQ,
+             Ec: () => Im,
+             Fb: () => uQ,
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L20014` → after: `L20033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20033) · [Before (L20014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20014)

```diff
-             Lb: () => MU,
+             Kb: () => gQ,
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L20018-L20019` → after: `L20037-L20038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20037-L20038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20037-L20038) · [Before (L20018-L20019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20018-L20019)

```diff
-             P: () => FU,
-             Pb: () => WH,
+             Q: () => FQ,
+             Qb: () => KQ,
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L20024-L20025` → after: `L20044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20044) · [Before (L20024-L20025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20024-L20025)

```diff
-             Wb: () => dH,
-             X: () => aU,
+             Xb: () => Jx,
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L20028-L20031` → after: `L20047-L20050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20047-L20050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20047-L20050) · [Before (L20028-L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20028-L20031)

```diff
-             Zb: () => pm,
-             _: () => qH,
-             bb: () => cH,
-             dc: () => Zm,
+             _b: () => ax,
+             cb: () => VQ,
+             cc: () => om,
+             d: () => Kx,
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L20034` → after: `L20053-L20054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20053-L20054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20053-L20054) · [Before (L20034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20034)

```diff
-             gc: () => Mm,
+             fc: () => Jm,
+             gb: () => ox,
```

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L20038` → after: `L20057-L20058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20057-L20058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20057-L20058) · [Before (L20038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20038)

```diff
-             ic: () => cm,
+             ib: () => Sx,
+             jc: () => km,
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L20041-L20042` → after: `L20062-L20063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20062-L20063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20062-L20063) · [Before (L20041-L20042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20041-L20042)

```diff
-             mc: () => JH,
-             nb: () => Rm,
+             m: () => bm,
+             mb: () => OQ,
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L20045` → after: `L20066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20066) · [Before (L20045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20045)

```diff
-             p: () => km,
+             ob: () => XQ,
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L20047` → after: `L20068-L20070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20068-L20070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20068-L20070) · [Before (L20047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20047)

```diff
-             qb: () => hm,
+             pc: () => Sm,
+             qc: () => wx,
+             r: () => AQ,
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L20049-L20054` → after: `L20072-L20076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20072-L20076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20072-L20076) · [Before (L20049-L20054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20049-L20054)

```diff
-             s: () => bm,
-             sc: () => Dm,
-             t: () => sU,
-             ub: () => DU,
-             v: () => pU,
-             wc: () => YH,
+             sb: () => cQ,
+             u: () => ZQ,
+             uc: () => jm,
+             vb: () => Vm,
+             wb: () => Fm,
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L20056-L20057` → after: `L20078-L20080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20078-L20080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20078-L20080) · [Before (L20056-L20057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20056-L20057)

```diff
-             yb: () => KU,
-             yc: () => tH
+             xc: () => nm,
+             z: () => cm,
+             zb: () => ym
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L20059-L20061` → after: `L20082-L20084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20082-L20084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20082-L20084) · [Before (L20059-L20061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20059-L20061)

```diff
-           var dm = Um(454),
-             xm = Um(891),
-             Am = Um(838);
+           var am = Qm(433),
+             Xm = Qm(882),
+             Om = Qm(814);
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L20063` → after: `L20086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20086) · [Before (L20063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20063)

```diff
-               clientArm: "uh",
+               clientArm: "mK",
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L20081` → after: `L20104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20104) · [Before (L20081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20081)

```diff
-             km = (new RegExp(`^[A-Za-z0-9_.-]{0,${am}}$`), /^[a-z0-9.-]{0,253}$/),
+             bm = (new RegExp(`^[A-Za-z0-9_.-]{0,${Fm}}$`), /^[a-z0-9.-]{0,253}$/),
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L20083` → after: `L20106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20106) · [Before (L20083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20083)

```diff
-             lm = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "shop.gem_pack_sub", "shop.small_gem_pack_exposure", "creator_purchase.confirm", "creator_purchase.decline", "creator_purchase.bundle_suggestion", "creator_purchase.open_membercores", "creator_purch … [truncated]
+             Dm = ["shop.buy_pack", "shop.gift_pack", "shop.buy_premium_currency", "shop.gem_pack_sub", "shop.small_gem_pack_exposure", "creator_purchase.confirm", "creator_purchase.decline", "creator_purchase.bundle_suggestion", "creator_purchase.open_membercores", "creator_purch … [truncated]
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L20097` → after: `L20120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20120) · [Before (L20097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20097)

```diff
-             Cm = [...sm.flatMap((mm => [`${pm}:${mm}:popup`, `${pm}:${mm}:click`, `${Mm}:${mm}`, ...Nm.map((Hm => `${Mm}:${mm}:${Hm}`))])), ...Km.map((mm => `${Qm}:${mm}`)), qm, ...Km.flatMap((mm => Xm.flatMap((Hm => tm.map((Um => `${cm}:${mm}:${Hm}:${Um}`)))))), ...jm.flatMap((m … [truncated]
+             Gm = [...tm.flatMap((mm => [`${Jm}:${mm}:popup`, `${Jm}:${mm}:click`, `${Am}:${mm}`, ...Pm.map((xm => `${Am}:${mm}:${xm}`))])), ...Zm.map((mm => `${km}:${mm}`)), om, ...Zm.flatMap((mm => Tm.flatMap((xm => rm.map((Qm => `${Sm}:${mm}:${xm}:${Qm}`)))))), ...dm.flatMap((m … [truncated]
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L20100` → after: `L20123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20123) · [Before (L20100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20100)

```diff
-             zm = nm.flatMap((mm => om.map((Hm => `${mm}:${Hm}`)))),
+             Um = fm.flatMap((mm => hm.map((xm => `${mm}:${xm}`)))),
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L20104` → after: `L20127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20127) · [Before (L20104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20104)

```diff
-             }, ((mm, Hm) => `queued_${Hm}`));
+             }, ((mm, xm) => `queued_${xm}`));
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L20107` → after: `L20130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20130) · [Before (L20107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20107)

```diff
-             return `queued_${Math.min(mm,Jm)}`
+             return `queued_${Math.min(mm,Nm)}`
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L20121-L20122` → after: `L20144-L20145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20144-L20145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20144-L20145) · [Before (L20121-L20122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20121-L20122)

```diff
-             Em = Sm.flatMap((mm => rm.flatMap((Hm => em.map((Um => `${mm}:${Hm}:${Um}`)))))),
-             Vm = ym.flatMap((mm => em.map((Hm => `${mm}:${Hm}`)))),
+             im = Bm.flatMap((mm => pm.flatMap((xm => Em.map((Qm => `${mm}:${xm}:${Qm}`)))))),
+             Wm = Mm.flatMap((mm => Em.map((xm => `${mm}:${xm}`)))),
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L20127` → after: `L20150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20150) · [Before (L20127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20127)

```diff
-             wm = Om.flatMap((mm => [...fm, Gm].map((Hm => `${mm}:${Hm}`)))),
+             Cm = qm.flatMap((mm => [...zm, Lm].map((xm => `${mm}:${xm}`)))),
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L20132` → after: `L20155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20155) · [Before (L20132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20132)

```diff
-             return im.map((Hm => `${mm}:${Hm}`))
+             return Hm.map((xm => `${mm}:${xm}`))
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L20141` → after: `L20164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20164) · [Before (L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20141)

```diff
-             PH = AH.flatMap((mm => DH.flatMap((Hm => BH.map((Um => `${mm}:${Hm}:${Um}`)))))),
+             Yx = Ox.flatMap((mm => nx.flatMap((xm => gx.map((Qm => `${mm}:${xm}:${Qm}`)))))),
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L20146` → after: `L20169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20169) · [Before (L20146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20146)

```diff
-             aH = LH.flatMap((mm => FH.flatMap((Hm => bH.map((Um => `${mm}:${Hm}:${Um}`)))))),
+             ex = vx.flatMap((mm => cx.flatMap((xm => yx.map((Qm => `${mm}:${xm}:${Qm}`)))))),
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L20154-L20155` → after: `L20177-L20179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20177-L20179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20177-L20179) · [Before (L20154-L20155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20154-L20155)

```diff
-             MH = NH.flatMap((mm => sH.map((Hm => `${mm}:${Hm}`)))),
-             KH = MH.flatMap((mm => pH.map((Hm => `${mm}:${Hm}`)))),
+             Jx = ["open_emote_wheel_recent", "open_emote_wheel_idle"],
+             Ax = ux.flatMap((mm => Px.map((xm => `${mm}:${xm}`)))),
+             Zx = Ax.flatMap((mm => tx.map((xm => `${mm}:${xm}`)))),
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L20160` → after: `L20184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20184) · [Before (L20160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20160)

```diff
-             XH = (new RegExp(`^(${QH.join("|")})(:fps_[0-9]{1,4})?:over100_[0-9]{1,4}:over300_[0-9]{1,4}$`), 9900);
+             rx = (new RegExp(`^(${kx.join("|")})(:fps_[0-9]{1,4})?:over100_[0-9]{1,4}:over300_[0-9]{1,4}$`), 9900);
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L20170` → after: `L20194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20194) · [Before (L20170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20170)

```diff
-             return `${mm}:fps_${Math.min(Math.round(1e3*dm/Um),XH)}:over100_${Dm(xm)}:over300_${Dm(Am)}`
+             return `${mm}:fps_${Math.min(Math.round(1e3*am/Qm),rx)}:over100_${nm(Xm)}:over300_${nm(Om)}`
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L20176` → after: `L20200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20200) · [Before (L20176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20176)

```diff
-             oH = jH.flatMap((mm => ZH.flatMap((Hm => CH.flatMap((Um => nH.map((dm => `${mm}:${Hm}:${Um}:${dm}`)))))))),
+             Ux = sx.flatMap((mm => Gx.flatMap((xm => fx.flatMap((Qm => hx.map((am => `${mm}:${xm}:${Qm}:${am}`)))))))),
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L20180` → after: `L20204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20204) · [Before (L20180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20180)

```diff
-             TH = kH.flatMap((mm => RH.flatMap((Hm => lH.flatMap((Um => IH.map((dm => `${mm}:${Hm}:${Um}:${dm}`)))))))),
+             Ex = Fx.flatMap((mm => bx.flatMap((xm => Vx.flatMap((Qm => Dx.map((am => `${mm}:${xm}:${Qm}:${am}`)))))))),
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L20182` → after: `L20206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20206) · [Before (L20182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20182)

```diff
-             SH = ["clip", "press", "gate", "recycle", "edited"].flatMap((mm => eH.map((Hm => `${mm}_${Hm}`)))),
+             px = ["clip", "press", "gate", "recycle", "edited"].flatMap((mm => Bx.map((xm => `${mm}_${xm}`)))),
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L20185-L20187` → after: `L20209-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20209-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20209-L20211) · [Before (L20185-L20187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20185-L20187)

```diff
-             yH = new RegExp(`^${rH}$`),
-             EH = new RegExp(`^${gH}$`),
-             VH = (new RegExp(`^ps_${rH}(?::${gH})?$`), "msn_failed"),
+             ix = new RegExp(`^${lx}$`),
+             Wx = new RegExp(`^${Mx}$`),
+             jx = (new RegExp(`^ps_${lx}(?::${Mx})?$`), "msn_failed"),
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L20189` → after: `L20213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20213) · [Before (L20189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20189)

```diff
-             OH = (new RegExp(`^(?:${VH}|msn_cancelled|msn_blocked):[A-Za-z0-9_.-]{1,${WH}}$`), ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10"]),
+             zx = (new RegExp(`^(?:${jx}|msn_cancelled|msn_blocked):[A-Za-z0-9_.-]{1,${qx}}$`), ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "10"]),
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L20192` → after: `L20216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20216) · [Before (L20192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20192)

```diff
-             wH = fH.flatMap((mm => GH.map((Hm => `gpu_${mm}:main_${Hm}`))));
+             Rx = Lx.flatMap((mm => Cx.map((xm => `gpu_${mm}:main_${xm}`))));
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L20196` → after: `L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20220) · [Before (L20196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20196)

```diff
-             return `gpu_${null!==mm?dm(mm):Hm>0?"few":"none"}:main_${null!==Um?dm(Um):"none"}`
+             return `gpu_${null!==mm?am(mm):xm>0?"few":"none"}:main_${null!==Qm?am(Qm):"none"}`
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L20201-L20203` → after: `L20225-L20229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20225-L20229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20225-L20229) · [Before (L20201-L20203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20201-L20203)

```diff
-             UU = (new RegExp(`^(${xm.C.join("|")}):(${iH.join("|")}):(${xm.x.join("|")}):(${mU.join("|")}):[a-z0-9_]{1,16}:[0-9]{1,2}:[0-9]{1,2}\\.[0-9]:[0-9]:([0-9]{1,4}|none):([0-9]{1,4}|none)$`), ["asked", "limit", "new_player", "no_ad_code", "ads_off", "before_join", "rejoin" … [truncated]
-             dU = (new RegExp(`^(${UU.join("|")}):(0|[1-9]0|[12][0-9]0|300plus|none)$`), [...new Set([...Im, ...Cm, ...UH, "direct", "cf", "direct_failed", "cf_failed", "direct", "direct_no_cookies", "other", ...nm, ...zm, ...um, ...Wm, ...wm, "left_n", "warm_done", "warm_compilin … [truncated]
-             xU = (Am.e, Am.f, Am.l, dm.vb, xm.C, xm.x, 20),
+             aQ = (new RegExp(`^(${Xm.J.join("|")}):(${mQ.join("|")}):(${Xm.G.join("|")}):(${xQ.join("|")}):[a-z0-9_]{1,16}:[0-9]{1,2}:[0-9]{1,2}\\.[0-9]:[0-9]:([0-9]{1,4}|none):([0-9]{1,4}|none)$`), ["asked", "limit", "new_player", "no_ad_code", "ads_off", "before_join", "rejoin" … [truncated]
+             XQ = 10,
+             OQ = 300,
+             nQ = (new RegExp(`^(${aQ.join("|")}):(0|[1-9]0|[12][0-9]0|${OQ}plus|none)$`), [...new Set([...um, ...Gm, ...Qx, "direct", "cf", "direct_failed", "cf_failed", "direct", "direct_no_cookies", "other", ...fm, ...Um, ...wm, ...jm, ...Cm, "left_n", "warm_done", "warm_compil … [truncated]
+             gQ = (Om.d, Om.f, Om.n, am.tb, Xm.J, Xm.G, 20),
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L20215` → after: `L20241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20241) · [Before (L20215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20215)

```diff
-             lU = new RegExp(`^[A-Za-z0-9_.:-]{0,${RU}}$`),
+             PQ = new RegExp(`^[A-Za-z0-9_.:-]{0,${uQ}}$`),
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L20223` → after: `L20249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20249) · [Before (L20223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20223)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L20225` → after: `L20251-L20252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20251-L20252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20251-L20252) · [Before (L20225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20225)

```diff
-             d: () => Dm,
+             c: () => nm,
+             e: () => Km,
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L20228-L20229` → after: `L20255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20255) · [Before (L20228-L20229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20228-L20229)

```diff
-             l: () => Bm,
-             n: () => Pm
+             k: () => Ym
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L20231-L20232` → after: `L20257-L20258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20257-L20258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20257-L20258) · [Before (L20231-L20232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20231-L20232)

```diff
-           var dm = Um(768),
-             xm = Um(130);
+           var am = Qm(701),
+             Xm = Qm(121);
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L20235-L20236` → after: `L20261-L20262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20261-L20262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20261-L20262) · [Before (L20235-L20236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20235-L20236)

```diff
-               kk: .5,
-               Rk: 1.8,
+               SF: .5,
+               rF: 1.8,
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L20246` → after: `L20272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20272) · [Before (L20246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20246)

```diff
-               Bb: 32,
+               vy: 32,
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L20253` → after: `L20279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20279) · [Before (L20253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20253)

```diff
-               lk: !0,
+               dF: !0,
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L20257` → after: `L20283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20283) · [Before (L20257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20257)

```diff
-               Ik: 6,
+               sF: 6,
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L20292` → after: `L20318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20318) · [Before (L20292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20292)

```diff
-               Nk: 3,
+               fF: 3,
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L20294-L20295` → after: `L20320-L20321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20320-L20321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20320-L20321) · [Before (L20294-L20295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20294-L20295)

```diff
-               discordProductionId: xm.i,
-               discordPreprodId: xm.f,
+               discordProductionId: Xm.f,
+               discordPreprodId: Xm.e,
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L20297-L20298` → after: `L20323-L20324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20323-L20324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20323-L20324) · [Before (L20297-L20298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20297-L20298)

```diff
-               turnstileDisabled: !1 === dm.c.greenlightChecksEnabled,
-               recaptchaDisabled: !1 === dm.c.greenlightChecksEnabled,
+               turnstileDisabled: !1 === am.d.greenlightChecksEnabled,
+               recaptchaDisabled: !1 === am.d.greenlightChecksEnabled,
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L20708` → after: `L20734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20734) · [Before (L20708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20708)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L20716` → after: `L20742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20742) · [Before (L20716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20716)

```diff
-           var dm = Um(920),
+           var am = Qm(910),
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L20718` → after: `L20744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20744) · [Before (L20718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20718)

```diff
-             Am = Um(922),
+             Om = Qm(912),
```

#### 906. `bundles/bloxd.io/main.js` (Changed code · before: `L20720` → after: `L20746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20746) · [Before (L20720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20720)

```diff
-             Bm = Um(927),
+             gm = Qm(919),
```

#### 907. `bundles/bloxd.io/main.js` (Changed code · before: `L20722` → after: `L20748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20748) · [Before (L20722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20722)

```diff
-             Lm = Um(930);
+             cm = Qm(922);
```

#### 908. `bundles/bloxd.io/main.js` (Changed code · before: `L20826` → after: `L20852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20852) · [Before (L20826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20826)

```diff
-             return void 0 === Um && (Um = bm(Hm), null === Um && console.error(`LocationDetection: "${Hm}" (listed for ${mm}) is not a timezone this browser recognises`), km.set(Hm, Um)), Um
+             return void 0 === Qm && (Qm = em(xm), null === Qm && console.error(`LocationDetection: "${xm}" (listed for ${mm}) is not a timezone this browser recognises`), bm.set(xm, Qm)), Qm
```

#### 909. `bundles/bloxd.io/main.js` (Changed code · before: `L20831` → after: `L20857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20857) · [Before (L20831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20831)

```diff
-             return (null !== (Um = am[mm]) && void 0 !== Um ? Um : []).some((Um => Rm(mm, Um) === Hm))
+             return (null !== (Qm = Fm[mm]) && void 0 !== Qm ? Qm : []).some((Qm => Vm(mm, Qm) === xm))
```

#### 910. `bundles/bloxd.io/main.js` (Changed code · before: `L20841` → after: `L20867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20867) · [Before (L20841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20841)

```diff
-               return (null !== (Hm = am[mm]) && void 0 !== Hm ? Hm : []).map((Hm => ({
+               return (null !== (xm = Fm[mm]) && void 0 !== xm ? xm : []).map((xm => ({
```

#### 911. `bundles/bloxd.io/main.js` (Changed code · before: `L20850` → after: `L20876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20876) · [Before (L20850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20850)

```diff
-               Um < Hm.length && (0, Lm.e)(dm)
+               Qm < xm.length && (0, cm.d)(am)
```

#### 912. `bundles/bloxd.io/main.js` (Changed code · before: `L20852` → after: `L20878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20878) · [Before (L20852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20852)

```diff
-             (0, Lm.e)(dm)
+             (0, cm.d)(am)
```

#### 913. `bundles/bloxd.io/main.js` (Changed code · before: `L20865` → after: `L20891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20891) · [Before (L20865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20865)

```diff
-         }, , function(mm) {
+         }, , , , function(mm) {
```

#### 914. `bundles/bloxd.io/main.js` (Changed code · before: `L20912` → after: `L20938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20938) · [Before (L20912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20912)

```diff
-                   return +(-(dm + (Um - xm) / (Am ? xm - Dm : Dm - xm)) || 0)
+                   return +(-(am + (Qm - Xm) / (Om ? Xm - nm : nm - Xm)) || 0)
```

#### 915. `bundles/bloxd.io/main.js` (Changed code · before: `L20958` → after: `L20984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L20984) · [Before (L20958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L20958)

```diff
-                 var Um = "object" == typeof Hm ? Hm : {};
+                 var Qm = "object" == typeof xm ? xm : {};
```

#### 916. `bundles/bloxd.io/main.js` (Changed code · before: `L21018` → after: `L21044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21044) · [Before (L21018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21018)

```diff
-                       return dm ? xm : xm.endOf(Bm)
+                       return am ? Xm : Xm.endOf(gm)
```

#### 917. `bundles/bloxd.io/main.js` (Changed code · before: `L21028` → after: `L21054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21054) · [Before (L21028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21028)

```diff
-                     case hm:
+                     case ym:
```

#### 918. `bundles/bloxd.io/main.js` (Changed code · before: `L21030` → after: `L21056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21056) · [Before (L21030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21030)

```diff
-                     case Lm:
+                     case cm:
```

#### 919. `bundles/bloxd.io/main.js` (Changed code · before: `L21032` → after: `L21058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21058) · [Before (L21032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21032)

```diff
-                     case Pm:
+                     case Ym:
```

#### 920. `bundles/bloxd.io/main.js` (Changed code · before: `L21035-L21037` → after: `L21061-L21063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21061-L21063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21061-L21063) · [Before (L21035-L21037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21035-L21037)

```diff
-                       return am(dm ? Im - pm : Im + (6 - pm), lm);
-                     case Bm:
-                     case bm:
+                       return Fm(am ? um - Jm : um + (6 - Jm), Dm);
+                     case gm:
+                     case em:
```

#### 921. `bundles/bloxd.io/main.js` (Changed code · before: `L21039` → after: `L21065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21065) · [Before (L21039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21039)

```diff
-                     case Dm:
+                     case nm:
```

#### 922. `bundles/bloxd.io/main.js` (Changed code · before: `L21041` → after: `L21067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21067) · [Before (L21041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21041)

```diff
-                     case Am:
+                     case Om:
```

#### 923. `bundles/bloxd.io/main.js` (Changed code · before: `L21043` → after: `L21069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21069) · [Before (L21043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21043)

```diff
-                     case xm:
+                     case Xm:
```

#### 924. `bundles/bloxd.io/main.js` (Changed code · before: `L21170` → after: `L21196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21196) · [Before (L21170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21170)

```diff
-                     case hm:
+                     case ym:
```

#### 925. `bundles/bloxd.io/main.js` (Changed code · before: `L21173` → after: `L21199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21199) · [Before (L21173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21173)

```diff
-                     case Lm:
+                     case cm:
```

#### 926. `bundles/bloxd.io/main.js` (Changed code · before: `L21176` → after: `L21202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21202) · [Before (L21176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21176)

```diff
-                     case Fm:
+                     case Km:
```

#### 927. `bundles/bloxd.io/main.js` (Changed code · before: `L21179` → after: `L21205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21205) · [Before (L21179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21179)

```diff
-                     case Pm:
+                     case Ym:
```

#### 928. `bundles/bloxd.io/main.js` (Changed code · before: `L21182` → after: `L21208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21208) · [Before (L21182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21182)

```diff
-                     case Bm:
+                     case gm:
```

#### 929. `bundles/bloxd.io/main.js` (Changed code · before: `L21185` → after: `L21211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21211) · [Before (L21185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21185)

```diff
-                     case Dm:
+                     case nm:
```

#### 930. `bundles/bloxd.io/main.js` (Changed code · before: `L21188` → after: `L21214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21214) · [Before (L21188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21188)

```diff
-                     case Am:
+                     case Om:
```

#### 931. `bundles/bloxd.io/main.js` (Changed code · before: `L21191` → after: `L21217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21217) · [Before (L21191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21191)

```diff
-                     case xm:
+                     case Xm:
```

#### 932. `bundles/bloxd.io/main.js` (Changed code · before: `L21197` → after: `L21223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21223) · [Before (L21197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21197)

```diff
-                   return am ? km : cm.a(km)
+                   return Fm ? bm : Sm.a(bm)
```

#### 933. `bundles/bloxd.io/main.js` (Changed code · before: `L21286` → after: `L21312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21312) · [Before (L21286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21286)

```diff
-                     return 0 === Dm ? 0 : "+" === Am ? Dm : -Dm
+                     return 0 === nm ? 0 : "+" === Om ? nm : -nm
```

#### 934. `bundles/bloxd.io/main.js` (Changed code · before: `L21288` → after: `L21314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21314) · [Before (L21288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21288)

```diff
-                 var Dm = Math.abs(dm) <= 16 ? 60 * dm : dm,
+                 var nm = Math.abs(am) <= 16 ? 60 * am : am,
```

#### 935. `bundles/bloxd.io/main.js` (Changed code · before: `L21324` → after: `L21350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21350) · [Before (L21324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21324)

```diff
-         }, , , , , function(mm) {
+         }, , , , , , , function(mm) {
```

#### 936. `bundles/bloxd.io/main.js` (Changed code · before: `L21433` → after: `L21459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21459) · [Before (L21433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21433)

```diff
-             e: () => Dm
+             d: () => nm
```

#### 937. `bundles/bloxd.io/main.js` (Changed code · before: `L21476` → after: `L21502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21502) · [Before (L21476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21476)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 938. `bundles/bloxd.io/main.js` (Changed code · before: `L21478-L21480` → after: `L21504-L21506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21504-L21506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21504-L21506) · [Before (L21478-L21480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21478-L21480)

```diff
-             b: () => bm,
-             c: () => km,
-             f: () => hm
+             e: () => em,
+             g: () => bm,
+             j: () => ym
```

#### 939. `bundles/bloxd.io/main.js` (Changed code · before: `L21482-L21484` → after: `L21508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21508) · [Before (L21482-L21484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21482-L21484)

```diff
-           var dm = Um(934),
-             xm = Um(936),
-             Am = Um(92),
+           var am = Qm(936),
```

#### 940. `bundles/bloxd.io/main.js` (Changed code · before: `L21486` → after: `L21510-L21512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21510-L21512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21510-L21512) · [Before (L21486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21486)

```diff
-             Bm = Um(812);
+             Om = Qm(89),
+             nm = Qm(943),
+             gm = Qm(785);
```

#### 941. `bundles/bloxd.io/main.js` (Changed code · before: `L21498-L21499` → after: `L21524-L21525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21524-L21525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21524-L21525) · [Before (L21498-L21499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21498-L21499)

```diff
-             const Dm = null !== (mm = null !== (Hm = null === (Um = (0, Bm.o)()) || void 0 === Um ? void 0 : Um.renderer) && void 0 !== Hm ? Hm : null === (xm = (0, Bm.C)()) || void 0 === xm ? void 0 : xm.renderer) && void 0 !== mm ? mm : "";
-             return Rm((0, dm.k)(Dm).family)
+             const nm = null !== (mm = null !== (xm = null === (Qm = (0, gm.m)()) || void 0 === Qm ? void 0 : Qm.renderer) && void 0 !== xm ? xm : null === (Xm = (0, gm.y)()) || void 0 === Xm ? void 0 : Xm.renderer) && void 0 !== mm ? mm : "";
+             return Vm((0, am.n)(nm).family)
```

#### 942. `bundles/bloxd.io/main.js` (Changed code · before: `L21509` → after: `L21535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21535) · [Before (L21509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21509)

```diff
-             const Hm = (0, xm.i)(mm.vendor, mm.architecture);
+             const xm = (0, Xm.j)(mm.vendor, mm.architecture);
```

#### 943. `bundles/bloxd.io/main.js` (Changed code · before: `L21520` → after: `L21546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21546) · [Before (L21520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21520)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 944. `bundles/bloxd.io/main.js` (Changed code · before: `L21522` → after: `L21548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21548) · [Before (L21522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21522)

```diff
-             c: () => Nm,
+             e: () => Pm,
```

#### 945. `bundles/bloxd.io/main.js` (Changed code · before: `L21526-L21528` → after: `L21551-L21554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21551-L21554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21551-L21554) · [Before (L21526-L21528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21526-L21528)

```diff
-             l: () => Fm,
-             m: () => Rm,
-             n: () => Im
+             n: () => ym,
+             r: () => Km,
+             u: () => Vm,
+             w: () => um
```

#### 946. `bundles/bloxd.io/main.js` (Changed code · before: `L21530-L21531` → after: `L21556-L21557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21556-L21557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21556-L21557) · [Before (L21530-L21531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21530-L21531)

```diff
-           var dm = Um(92),
-             xm = Um(812);
+           var am = Qm(89),
+             Xm = Qm(785);
```

#### 947. `bundles/bloxd.io/main.js` (Changed code · before: `L21536` → after: `L21562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21562) · [Before (L21536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21536)

```diff
-                 return "intel" === Hm ? `windows_intel_${Um()}` : "nvidia" === Hm || "amd" === Hm ? `windows_${Hm}` : "other";
+                 return "intel" === xm ? `windows_intel_${Qm()}` : "nvidia" === xm || "amd" === xm ? `windows_${xm}` : "other";
```

#### 948. `bundles/bloxd.io/main.js` (Changed code · before: `L21542` → after: `L21568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21568) · [Before (L21542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21542)

```diff
-                 return "qualcomm" === Hm || "arm" === Hm ? `android_${Hm}` : "android_other";
+                 return "qualcomm" === xm || "arm" === xm ? `android_${xm}` : "android_other";
```

#### 949. `bundles/bloxd.io/main.js` (Changed code · before: `L21642` → after: `L21668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21668) · [Before (L21642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21642)

```diff
-               const Hm = (0, xm.C)();
+               const xm = (0, Xm.y)();
```

#### 950. `bundles/bloxd.io/main.js` (Changed code · before: `L21650` → after: `L21676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21676) · [Before (L21650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21650)

```diff
-               Um = (0, xm.x)();
+               Qm = (0, Xm.u)();
```

#### 951. `bundles/bloxd.io/main.js` (Changed code · before: `L21652` → after: `L21678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21678) · [Before (L21652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21652)

```diff
-               const mm = null === Um ? (0, xm.B)() : Um;
+               const mm = null === Qm ? (0, Xm.v)() : Qm;
```

#### 952. `bundles/bloxd.io/main.js` (Changed code · before: `L21671` → after: `L21697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21697) · [Before (L21671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21671)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 953. `bundles/bloxd.io/main.js` (Changed code · before: `L21675` → after: `L21700-L21701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21700-L21701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21700-L21701) · [Before (L21675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21675)

```diff
-             F: () => qm,
+             E: () => Zm,
+             H: () => om,
```

#### 954. `bundles/bloxd.io/main.js` (Changed code · before: `L21677-L21678` → after: `L21703-L21704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21703-L21704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21703-L21704) · [Before (L21677-L21678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21677-L21678)

```diff
-             g: () => tm,
-             i: () => sm,
+             f: () => rm,
+             j: () => tm,
```

#### 955. `bundles/bloxd.io/main.js` (Changed code · before: `L21680` → after: `L21706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21706) · [Before (L21680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21680)

```diff
-             m: () => nm,
+             o: () => fm,
```

#### 956. `bundles/bloxd.io/main.js` (Changed code · before: `L21682-L21683` → after: `L21708-L21709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21708-L21709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21708-L21709) · [Before (L21682-L21683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21682-L21683)

```diff
-             t: () => cm,
-             x: () => jm
+             u: () => Sm,
+             y: () => dm
```

#### 957. `bundles/bloxd.io/main.js` (Changed code · before: `L21685-L21690` → after: `L21711-L21716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21711-L21716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21711-L21716) · [Before (L21685-L21690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21685-L21690)

```diff
-           var dm = Um(891),
-             xm = Um(92),
-             Am = Um(812),
-             Dm = Um(888),
-             Bm = Um(25),
-             Pm = Um(934);
+           var am = Qm(882),
+             Xm = Qm(89),
+             Om = Qm(785),
+             nm = Qm(875),
+             gm = Qm(32),
+             Ym = Qm(936);
```

#### 958. `bundles/bloxd.io/main.js` (Changed code · before: `L21802-L21803` → after: `L21828-L21829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21828-L21829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21828-L21829) · [Before (L21802-L21803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21802-L21803)

```diff
-             if ((0, Dm.d)(Hm)) return "unknown";
-             if ((0, Dm.f)(Hm)) return "other";
+             if ((0, nm.g)(xm)) return "unknown";
+             if ((0, nm.k)(xm)) return "other";
```

#### 959. `bundles/bloxd.io/main.js` (Changed code · before: `L21806` → after: `L21832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21832) · [Before (L21806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21806)

```diff
-             if (/\b(mali|immortalis)\b/.test(Am)) return null !== (Bm = Im(Lm, Am)) && void 0 !== Bm ? Bm : "other_arm";
+             if (/\b(mali|immortalis)\b/.test(Om)) return null !== (gm = um(cm, Om)) && void 0 !== gm ? gm : "other_arm";
```

#### 960. `bundles/bloxd.io/main.js` (Changed code · before: `L21809` → after: `L21835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21835) · [Before (L21809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21809)

```diff
-             if (lm) return null !== (Nm = Fm[lm[1]]) && void 0 !== Nm ? Nm : "other_qualcomm";
+             if (Dm) return null !== (Pm = Km[Dm[1]]) && void 0 !== Pm ? Pm : "other_qualcomm";
```

#### 961. `bundles/bloxd.io/main.js` (Changed code · before: `L21813` → after: `L21839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21839) · [Before (L21813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21813)

```diff
-             const sm = null !== (Um = Im(km, Am)) && void 0 !== Um ? Um : (0, xm.normaliseGpuVendor)(mm),
+             const tm = null !== (Qm = um(bm, Om)) && void 0 !== Qm ? Qm : (0, Xm.normaliseGpuVendor)(mm),
```

#### 962. `bundles/bloxd.io/main.js` (Changed code · before: `L21817` → after: `L21843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21843) · [Before (L21817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21817)

```diff
-                     return (0, Pm.k)(Hm).family;
+                     return (0, Ym.n)(xm).family;
```

#### 963. `bundles/bloxd.io/main.js` (Changed code · before: `L21820` → after: `L21846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21846) · [Before (L21820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21820)

```diff
-                     const mm = (0, Pm.l)(Hm);
+                     const mm = (0, Ym.r)(xm);
```

#### 964. `bundles/bloxd.io/main.js` (Changed code · before: `L21834` → after: `L21860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21860) · [Before (L21834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21834)

```diff
-             return null !== (dm = null !== pm && void 0 !== pm ? pm : Rm[sm]) && void 0 !== dm ? dm : "other"
+             return null !== (am = null !== Jm && void 0 !== Jm ? Jm : Vm[tm]) && void 0 !== am ? am : "other"
```

#### 965. `bundles/bloxd.io/main.js` (Changed code · before: `L21841` → after: `L21867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21867) · [Before (L21841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21841)

```diff
-             return null !== (Um = null !== (dm = null === (Am = lm[Dm]) || void 0 === Am ? void 0 : Am[Bm]) && void 0 !== dm ? dm : Rm[Dm]) && void 0 !== Um ? Um : "other"
+             return null !== (Qm = null !== (am = null === (Om = Dm[nm]) || void 0 === Om ? void 0 : Om[gm]) && void 0 !== am ? am : Vm[nm]) && void 0 !== Qm ? Qm : "other"
```

#### 966. `bundles/bloxd.io/main.js` (Changed code · before: `L21863` → after: `L21889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21889) · [Before (L21863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21863)

```diff
-             return null !== Hm && pm(mm, Hm) ? Hm : sm(mm, "")
+             return null !== xm && Jm(mm, xm) ? xm : tm(mm, "")
```

#### 967. `bundles/bloxd.io/main.js` (Changed code · before: `L21867` → after: `L21893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21893) · [Before (L21867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21867)

```diff
-             const mm = (0, Am.o)();
+             const mm = (0, Om.m)();
```

#### 968. `bundles/bloxd.io/main.js` (Changed code · before: `L21883` → after: `L21909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21909) · [Before (L21883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21883)

```diff
-             const Hm = (0, Am.k)();
+             const xm = (0, Om.i)();
```

#### 969. `bundles/bloxd.io/main.js` (Changed code · before: `L21888` → after: `L21914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21914) · [Before (L21888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21888)

```diff
-             const mm = (0, Am.o)();
+             const mm = (0, Om.m)();
```

#### 970. `bundles/bloxd.io/main.js` (Changed code · before: `L21890` → after: `L21916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21916) · [Before (L21890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21890)

```diff
-             const Hm = (0, Am.k)();
+             const xm = (0, Om.i)();
```

#### 971. `bundles/bloxd.io/main.js` (Changed code · before: `L21892` → after: `L21918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21918) · [Before (L21892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21892)

```diff
-             if ("" === Hm.architecture || (0, Am.h)()) {
+             if ("" === xm.architecture || (0, Om.f)()) {
```

#### 972. `bundles/bloxd.io/main.js` (Changed code · before: `L21908-L21909` → after: `L21934-L21935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21934-L21935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21934-L21935) · [Before (L21908-L21909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21908-L21909)

```diff
-                     Dm = null !== (Hm = Am[1]) && void 0 !== Hm ? Hm : Am[0];
-                   return null !== (Um = null === (dm = /^vulkan [\d.]+ \((.*)\)$/i.exec(Dm)) || void 0 === dm ? void 0 : dm[1]) && void 0 !== Um ? Um : Dm.replace(/^angle metal renderer:\s*/i, "")
+                     nm = null !== (xm = Om[1]) && void 0 !== xm ? xm : Om[0];
+                   return null !== (Qm = null === (am = /^vulkan [\d.]+ \((.*)\)$/i.exec(nm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : nm.replace(/^angle metal renderer:\s*/i, "")
```

#### 973. `bundles/bloxd.io/main.js` (Changed code · before: `L21911-L21913` → after: `L21937-L21939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21937-L21939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21937-L21939) · [Before (L21911-L21913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21911-L21913)

```diff
-                 xm = (0, Pm.l)(dm),
-                 Am = `${void 0===xm?"":`:${xm}`}${Um?":similar":""}`;
-               return `${dm.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-Am.length)}${Am}`
+                 Xm = (0, Ym.r)(am),
+                 Om = `${void 0===Xm?"":`:${Xm}`}${Qm?":similar":""}`;
+               return `${am.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-Om.length)}${Om}`
```

#### 974. `bundles/bloxd.io/main.js` (Changed code · before: `L21917` → after: `L21943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21943) · [Before (L21917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21917)

```diff
-               return `webgpu:${mm(Hm.vendor)}:${mm(Hm.architecture)}`.slice(0, 64)
+               return `webgpu:${mm(xm.vendor)}:${mm(xm.architecture)}`.slice(0, 64)
```

#### 975. `bundles/bloxd.io/main.js` (Changed code · before: `L21924` → after: `L21950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21950) · [Before (L21924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21924)

```diff
-             return nm(null !== (mm = null === (Hm = (0, Am.o)()) || void 0 === Hm ? void 0 : Hm.renderer) && void 0 !== mm ? mm : null, (0, Am.k)())
+             return fm(null !== (mm = null === (xm = (0, Om.m)()) || void 0 === xm ? void 0 : xm.renderer) && void 0 !== mm ? mm : null, (0, Om.i)())
```

#### 976. `bundles/bloxd.io/main.js` (Changed code · before: `L21926` → after: `L21952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21952) · [Before (L21926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21926)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 977. `bundles/bloxd.io/main.js` (Changed code · before: `L21930-L21933` → after: `L21956-L21959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21956-L21959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21956-L21959) · [Before (L21930-L21933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21930-L21933)

```diff
-           var dm = Um(952),
-             xm = Um(92),
-             Am = Um(945);
-           const Dm = new Set(Object.values(dm.b).flatMap((mm => mm.filter((mm => {
+           var am = Qm(957),
+             Xm = Qm(89),
+             Om = Qm(950);
+           const nm = new Set(Object.values(am.d).flatMap((mm => mm.filter((mm => {
```

#### 978. `bundles/bloxd.io/main.js` (Changed code · before: `L21935` → after: `L21961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21961) · [Before (L21935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21935)

```diff
-             return dm.g.includes(Hm)
+             return am.h.includes(xm)
```

#### 979. `bundles/bloxd.io/main.js` (Changed code · before: `L21947` → after: `L21973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21973) · [Before (L21947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21947)

```diff
-             } = (0, Am.d)();
+             } = (0, Om.f)();
```

#### 980. `bundles/bloxd.io/main.js` (Changed code · before: `L21949` → after: `L21975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21975) · [Before (L21949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21949)

```diff
-               return Dm.has((0, dm.i)(mm, Hm, Um))
+               return nm.has((0, am.j)(mm, xm, Qm))
```

#### 981. `bundles/bloxd.io/main.js` (Changed code · before: `L21952` → after: `L21978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21978) · [Before (L21952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21952)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 982. `bundles/bloxd.io/main.js` (Changed code · before: `L21956` → after: `L21981-L21982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21981-L21982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21981-L21982) · [Before (L21956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21956)

```diff
-             d: () => Dm
+             e: () => cm,
+             f: () => nm
```

#### 983. `bundles/bloxd.io/main.js` (Changed code · before: `L21958-L21960` → after: `L21984-L21986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21984-L21986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21984-L21986) · [Before (L21958-L21960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21958-L21960)

```diff
-           var dm = Um(952),
-             xm = Um(92),
-             Am = Um(950);
+           var am = Qm(957),
+             Xm = Qm(89),
+             Om = Qm(954);
```

#### 984. `bundles/bloxd.io/main.js` (Changed code · before: `L21964` → after: `L21990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21990) · [Before (L21964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21964)

```diff
-               ...(0, Am.h)(),
+               ...(0, Om.j)(),
```

#### 985. `bundles/bloxd.io/main.js` (Changed code · before: `L21972` → after: `L21998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L21998) · [Before (L21972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21972)

```diff
-             return Math.min(mm.screenWidth, mm.screenHeight) >= dm.e ? mm.hardwareConcurrency >= Pm ? "ipad_m" : "ipad" : Bm.has((0, dm.i)(mm.screenWidth, mm.screenHeight, mm.devicePixelRatio)) ? "iphone_6gb" : "iphone"
+             return Math.min(mm.screenWidth, mm.screenHeight) >= am.g ? mm.hardwareConcurrency >= Ym ? "ipad_m" : "ipad" : gm.has((0, am.j)(mm.screenWidth, mm.screenHeight, mm.devicePixelRatio)) ? "iphone_6gb" : "iphone"
```

#### 986. `bundles/bloxd.io/main.js` (Changed code · before: `L21978` → after: `L22004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22004) · [Before (L21978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21978)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 987. `bundles/bloxd.io/main.js` (Changed code · before: `L21980-L21981` → after: `L22006-L22007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22006-L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22006-L22007) · [Before (L21980-L21981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21980-L21981)

```diff
-             c: () => jm,
-             f: () => Zm,
+             d: () => dm,
+             e: () => sm,
```

#### 988. `bundles/bloxd.io/main.js` (Changed code · before: `L21983-L21987` → after: `L22009-L22013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22009-L22013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22009-L22013) · [Before (L21983-L21987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21983-L21987)

```diff
-             h: () => Am,
-             i: () => nm,
-             l: () => Xm,
-             n: () => tm,
-             p: () => Rm
+             j: () => Om,
+             m: () => fm,
+             p: () => Tm,
+             s: () => rm,
+             t: () => Vm
```

#### 989. `bundles/bloxd.io/main.js` (Changed code · before: `L21989-L21990` → after: `L22015-L22016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22015-L22016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22015-L22016) · [Before (L21989-L21990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L21989-L21990)

```diff
-           var dm = Um(92),
-             xm = Um(876);
+           var am = Qm(89),
+             Xm = Qm(857);
```

#### 990. `bundles/bloxd.io/main.js` (Changed code · before: `L22007` → after: `L22033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22033) · [Before (L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22007)

```diff
-               topLevel: !(0, xm.i)()
+               topLevel: !(0, Xm.h)()
```

#### 991. `bundles/bloxd.io/main.js` (Changed code · before: `L22056` → after: `L22082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22082) · [Before (L22056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22056)

```diff
-             return "windows" === mm ? Hm > 1 - Lm : "macos" !== mm || (Fm(Hm, 1) || Fm(Hm, 2))
+             return "windows" === mm ? xm > 1 - cm : "macos" !== mm || (Km(xm, 1) || Km(xm, 2))
```

#### 992. `bundles/bloxd.io/main.js` (Changed code · before: `L22082` → after: `L22108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22108) · [Before (L22082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22082)

```diff
-             const dm = "windows" === Um && mm.outerWidth < mm.availWidth ? km : 0,
+             const am = "windows" === Qm && mm.outerWidth < mm.availWidth ? bm : 0,
```

#### 993. `bundles/bloxd.io/main.js` (Changed code · before: `L22100` → after: `L22126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22126) · [Before (L22100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22100)

```diff
-             return void 0 === Bm || 0 !== Pm.length && !Pm.includes(Bm) ? null !== (xm = null !== (Am = Pm.find((mm => 1 === mm || bm(Dm / mm)))) && void 0 !== Am ? Am : Pm[0]) && void 0 !== xm ? xm : 1 : Bm
+             return void 0 === gm || 0 !== Ym.length && !Ym.includes(gm) ? null !== (Xm = null !== (Om = Ym.find((mm => 1 === mm || em(nm / mm)))) && void 0 !== Om ? Om : Ym[0]) && void 0 !== Xm ? Xm : 1 : gm
```

#### 994. `bundles/bloxd.io/main.js` (Changed code · before: `L22160` → after: `L22186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22186) · [Before (L22160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22160)

```diff
-             return void 0 !== Hm ? mm.devicePixelRatio / Hm : Im(mm, Dm(), (0, dm.getOperatingSystem)(), (0, dm.isBlink)())
+             return void 0 !== xm ? mm.devicePixelRatio / xm : um(mm, nm(), (0, am.getOperatingSystem)(), (0, am.isBlink)())
```

#### 995. `bundles/bloxd.io/main.js` (Changed code · before: `L22167` → after: `L22193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22193) · [Before (L22167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22167)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , (mm, xm, Qm) => {
```

#### 996. `bundles/bloxd.io/main.js` (Changed code · before: `L22169-L22170` → after: `L22195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22195) · [Before (L22169-L22170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22169-L22170)

```diff
-             b: () => dm,
-             e: () => Am,
+             d: () => am,
```

#### 997. `bundles/bloxd.io/main.js` (Changed code · before: `L22172` → after: `L22197-L22198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22197-L22198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22197-L22198) · [Before (L22172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22172)

```diff
-             i: () => Dm
+             h: () => Xm,
+             j: () => nm
```

#### 998. `bundles/bloxd.io/main.js` (Changed code · before: `L22190` → after: `L22216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22216) · [Before (L22190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22190)

```diff
-             return `${Math.min(mm,Hm)}x${Math.max(mm,Hm)}@${Um}`
+             return `${Math.min(mm,xm)}x${Math.max(mm,xm)}@${Qm}`
```

#### 999. `bundles/bloxd.io/main.js` (Changed code · before: `L22194` → after: `L22220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22220) · [Before (L22194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22194)

```diff
-             e: () => xm
+             c: () => Xm
```

#### 1000. `bundles/bloxd.io/main.js` (Changed code · before: `L22196` → after: `L22222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22222) · [Before (L22196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22196)

```diff
-           var dm = Um(961);
+           var am = Qm(972);
```

#### 1001. `bundles/bloxd.io/main.js` (Changed code · before: `L22199` → after: `L22225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22225) · [Before (L22199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22199)

```diff
-             return 148 === (0, dm.b)(navigator.userAgent)
+             return 148 === (0, am.d)(navigator.userAgent)
```

#### 1002. `bundles/bloxd.io/main.js` (Changed code · before: `L22201` → after: `L22227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22227) · [Before (L22201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22201)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 1003. `bundles/bloxd.io/main.js` (Changed code · before: `L22211-L22212` → after: `L22237-L22238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22237-L22238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22237-L22238) · [Before (L22211-L22212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22211-L22212)

```diff
-             b: () => xm,
-             c: () => dm
+             d: () => Xm,
+             e: () => am
```

#### 1004. `bundles/bloxd.io/main.js` (Changed code · before: `L22214` → after: `L22240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22240) · [Before (L22214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22214)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , , , (mm, xm, Qm) => {
```

#### 1005. `bundles/bloxd.io/main.js` (Changed code · before: `L22216-L22219` → after: `L22242-L22245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22242-L22245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22242-L22245) · [Before (L22216-L22219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22216-L22219)

```diff
-             c: () => Im,
-             e: () => km,
-             i: () => Rm,
-             j: () => Nm
+             b: () => um,
+             d: () => bm,
+             h: () => Vm,
+             k: () => Pm
```

#### 1006. `bundles/bloxd.io/main.js` (Changed code · before: `L22221-L22223` → after: `L22247-L22249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22247-L22249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22247-L22249) · [Before (L22221-L22223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22221-L22223)

```diff
-           var dm = Um(838),
-             xm = Um(92),
-             Am = Um(25);
+           var am = Qm(814),
+             Xm = Qm(89),
+             Om = Qm(32);
```

#### 1007. `bundles/bloxd.io/main.js` (Changed code · before: `L22227` → after: `L22253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22253) · [Before (L22227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22227)

```diff
-             Lm = `const kept = []\ntry {\n\twhile (kept.length < ${dm.y}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
+             cm = `const kept = []\ntry {\n\twhile (kept.length < ${am.A}) {\n\t\tkept.push(new WebAssembly.Memory({ initial: 1 }))\n\t}\n} catch {}\npostMessage(kept.length)\nclose()`;
```

#### 1008. `bundles/bloxd.io/main.js` (Changed code · before: `L22250` → after: `L22276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22276) · [Before (L22250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22250)

```diff
-                   null === (Hm = hm) || void 0 === Hm || Hm("number" === typeof mm.data ? Math.min(mm.data, dm.y) : 0)
+                   null === (xm = ym) || void 0 === xm || xm("number" === typeof mm.data ? Math.min(mm.data, am.A) : 0)
```

#### 1009. `bundles/bloxd.io/main.js` (Changed code · before: `L22280` → after: `L22306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22306) · [Before (L22280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22280)

```diff
-         }, , , , , , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 1010. `bundles/bloxd.io/main.js` (Changed code · before: `L22282-L22283` → after: `L22308-L22309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22308-L22309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22308-L22309) · [Before (L22282-L22283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22282-L22283)

```diff
-             b: () => xm,
-             d: () => Am
+             c: () => Xm,
+             e: () => Om
```

#### 1011. `bundles/bloxd.io/main.js` (Changed code · before: `L22285` → after: `L22311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22311) · [Before (L22285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22285)

```diff
-           var dm = Um(25);
+           var am = Qm(32);
```

#### 1012. `bundles/bloxd.io/main.js` (Changed code · before: `L22291` → after: `L22317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22317) · [Before (L22291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22291)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 1013. `bundles/bloxd.io/main.js` (Changed code · before: `L22294-L22298` → after: `L22321-L22323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22321-L22323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22321-L22323) · [Before (L22294-L22298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22294-L22298)

```diff
-             C: () => Qm,
-             G: () => tm,
-             K: () => Jm,
-             N: () => nm,
-             b: () => Xm,
+             E: () => rm,
+             I: () => Nm,
+             M: () => fm,
```

#### 1014. `bundles/bloxd.io/main.js` (Changed code · before: `L22302-L22305` → after: `L22326-L22331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22326-L22331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22326-L22331) · [Before (L22302-L22305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22302-L22305)

```diff
-             j: () => qm,
-             m: () => Cm,
-             q: () => em,
-             s: () => lm,
+             i: () => Vm,
+             k: () => Im,
+             l: () => om,
+             n: () => Gm,
+             o: () => Em,
+             r: () => Dm,
```

#### 1015. `bundles/bloxd.io/main.js` (Changed code · before: `L22307` → after: `L22333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22333) · [Before (L22307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22307)

```diff
-             y: () => um
+             w: () => wm
```

#### 1016. `bundles/bloxd.io/main.js` (Changed code · before: `L22309` → after: `L22335-L22338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22335-L22338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22335-L22338) · [Before (L22309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22309)

```diff
-           var dm, xm = Um(483),
+           var am, Xm = Qm(454),
+             Om = Qm(1010),
+             nm = Qm(135),
+             gm = Qm(89),
```

#### 1017. `bundles/bloxd.io/main.js` (Changed code · before: `L22311-L22316` → after: `L22340-L22342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22340-L22342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22340-L22342) · [Before (L22311-L22316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22311-L22316)

```diff
-             Dm = Um(151),
-             Bm = Um(92),
-             Pm = Um(986),
-             Lm = Um(25),
-             Fm = Um(992),
-             hm = Um(807);
+             cm = Qm(32),
+             Km = Qm(1e3),
+             ym = Qm(774);
```

#### 1018. `bundles/bloxd.io/main.js` (Changed code · before: `L22322` → after: `L22348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22348) · [Before (L22322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22322)

```diff
-             return `${(0,Bm.getBrowserName)()} ${String((0,Bm.getBrowserVersion)()).split(".")[0]}`
+             return `${(0,gm.getBrowserName)()} ${String((0,gm.getBrowserVersion)()).split(".")[0]}`
```

#### 1019. `bundles/bloxd.io/main.js` (Changed code · before: `L22326` → after: `L22352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22352) · [Before (L22326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22326)

```diff
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lm.f.getItem(xm.Xc);
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cm.f.getItem(Xm.Wc);
```

#### 1020. `bundles/bloxd.io/main.js` (Changed code · before: `L22333` → after: `L22359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22359) · [Before (L22333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22333)

```diff
-                 }, Lm.f.setItem(xm.Xc, Hm)), Date.now() - Hm.at < Am.e) return Hm
+                 }, cm.f.setItem(Xm.Wc, xm)), Date.now() - xm.at < Om.d) return xm
```

#### 1021. `bundles/bloxd.io/main.js` (Changed code · before: `L22335` → after: `L22361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22361) · [Before (L22335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22335)

```diff
-             return Lm.f.removeItem(xm.Xc), Nm(["hidden", "visible"]), null
+             return cm.f.removeItem(Xm.Wc), Pm(["hidden", "visible"]), null
```

#### 1022. `bundles/bloxd.io/main.js` (Changed code · before: `L22340` → after: `L22366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22366) · [Before (L22340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22340)

```diff
-             const xm = null !== (Um = Lm.f.getItem(am)) && void 0 !== Um ? Um : {};
+             const Xm = null !== (Qm = cm.f.getItem(Fm)) && void 0 !== Qm ? Qm : {};
```

#### 1023. `bundles/bloxd.io/main.js` (Changed code · before: `L22343` → after: `L22369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22369) · [Before (L22343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22343)

```diff
-               [mm]: (null !== (dm = xm[mm]) && void 0 !== dm ? dm : 0) + Hm
+               [mm]: (null !== (am = Xm[mm]) && void 0 !== am ? am : 0) + xm
```

#### 1024. `bundles/bloxd.io/main.js` (Changed code · before: `L22349` → after: `L22375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22375) · [Before (L22349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22349)

```diff
-             const Um = null !== (Hm = Lm.f.getItem(am)) && void 0 !== Hm ? Hm : {},
+             const Qm = null !== (xm = cm.f.getItem(Fm)) && void 0 !== xm ? xm : {},
```

#### 1025. `bundles/bloxd.io/main.js` (Changed code · before: `L22357` → after: `L22383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22383) · [Before (L22357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22357)

```diff
-             return null !== (Hm = mm.holdStep) && void 0 !== Hm ? Hm : 1
+             return null !== (xm = mm.holdStep) && void 0 !== xm ? xm : 1
```

#### 1026. `bundles/bloxd.io/main.js` (Changed code · before: `L22361` → after: `L22387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22387) · [Before (L22361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22361)

```diff
-             return "ios" === (0, Bm.getOperatingSystem)() ? Hm - mm.at < Am.e : Hm - mm.at < Am.g[sm(mm) - 1]
+             return "ios" === (0, gm.getOperatingSystem)() ? xm - mm.at < Om.d : xm - mm.at < Om.f[tm(mm) - 1]
```

#### 1027. `bundles/bloxd.io/main.js` (Changed code · before: `L22363` → after: `L22389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22389) · [Before (L22363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22363)

```diff
-           const Mm = Lm.f.getItem(xm.Xc),
+           const Am = cm.f.getItem(Xm.Wc),
```

#### 1028. `bundles/bloxd.io/main.js` (Changed code · before: `L22365` → after: `L22391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22391) · [Before (L22365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22365)

```diff
-             Qm = null === Km ? "none" : null !== (dm = Km.firstPage) && void 0 !== dm ? dm : "visible";
+             km = null === Zm ? "none" : null !== (am = Zm.firstPage) && void 0 !== am ? am : "visible";
```

#### 1029. `bundles/bloxd.io/main.js` (Changed code · before: `L22370` → after: `L22396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22396) · [Before (L22370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22370)

```diff
-             const Um = (0, Pm.f)(),
+             const Qm = (0, Ym.g)(),
```

#### 1030. `bundles/bloxd.io/main.js` (Changed code · before: `L22378` → after: `L22404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22404) · [Before (L22378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22378)

```diff
-             const dm = Lm.f.setItem(xm.Xc, function(mm, Hm, Um) {
+             const am = cm.f.setItem(Xm.Wc, function(mm, xm, Qm) {
```

#### 1031. `bundles/bloxd.io/main.js` (Changed code · before: `L22382` → after: `L22408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22408) · [Before (L22382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22382)

```diff
-               const Lm = null !== mm && Um - mm.at < Dm.g ? (null !== (dm = mm.losses) && void 0 !== dm ? dm : 1) + 1 : 1,
+               const cm = null !== mm && Qm - mm.at < nm.e ? (null !== (am = mm.losses) && void 0 !== am ? am : 1) + 1 : 1,
```

#### 1032. `bundles/bloxd.io/main.js` (Changed code · before: `L22385` → after: `L22411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22411) · [Before (L22385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22385)

```diff
-                 bm = Bm ? Am.g.length : hm ? Fm : Math.min(Fm + 1, Am.g.length);
+                 em = gm ? Om.f.length : ym ? Km : Math.min(Km + 1, Om.f.length);
```

#### 1033. `bundles/bloxd.io/main.js` (Changed code · before: `L22389` → after: `L22415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22415) · [Before (L22389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22389)

```diff
-                 firstPage: null === mm ? Hm : null !== (xm = mm.firstPage) && void 0 !== xm ? xm : "visible",
+                 firstPage: null === mm ? xm : null !== (Xm = mm.firstPage) && void 0 !== Xm ? Xm : "visible",
```

#### 1034. `bundles/bloxd.io/main.js` (Changed code · before: `L22430` → after: `L22456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22456) · [Before (L22430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22430)

```diff
-             const mm = Lm.f.getItem(hm.K);
+             const mm = cm.f.getItem(ym.Y);
```

#### 1035. `bundles/bloxd.io/main.js` (Changed code · before: `L22435` → after: `L22461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22461) · [Before (L22435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22435)

```diff
-             const xm = tm.reloaded(Hm, Um) && "visible" === qm((0, Pm.i)());
+             const Xm = rm.reloaded(xm, Qm) && "visible" === om((0, Ym.h)());
```

#### 1036. `bundles/bloxd.io/main.js` (Changed code · before: `L22439` → after: `L22465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22465) · [Before (L22439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22439)

```diff
-               Hm.includes(Um) || Lm.f.setItem(hm.K, {
+               xm.includes(Qm) || cm.f.setItem(ym.Y, {
```

#### 1037. `bundles/bloxd.io/main.js` (Changed code · before: `L22451` → after: `L22477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22477) · [Before (L22451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22451)

```diff
-             return null !== zm() || "loss" === (0, Fm.o)()
+             return null !== Um() || "loss" === (0, Km.p)()
```

#### 1038. `bundles/bloxd.io/main.js` (Changed code · before: `L22461` → after: `L22487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22487) · [Before (L22461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22461)

```diff
-             if ("loss" === (0, Fm.o)()) return !0;
+             if ("loss" === (0, Km.p)()) return !0;
```

#### 1039. `bundles/bloxd.io/main.js` (Changed code · before: `L22470` → after: `L22496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22496) · [Before (L22470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22470)

```diff
-               return [Hm, null !== (Um = mm[Hm]) && void 0 !== Um ? Um : null]
+               return [xm, null !== (Qm = mm[xm]) && void 0 !== Qm ? Qm : null]
```

#### 1040. `bundles/bloxd.io/main.js` (Changed code · before: `L22481` → after: `L22507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22507) · [Before (L22481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22481)

```diff
-               now: Lm.f.getItem(xm.Xc),
+               now: cm.f.getItem(Xm.Wc),
```

#### 1041. `bundles/bloxd.io/main.js` (Changed code · before: `L22487-L22490` → after: `L22513-L22516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22513-L22516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22513-L22516) · [Before (L22487-L22490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22487-L22490)

```diff
-             e: () => Pm,
-             f: () => Bm,
-             i: () => Lm,
-             l: () => Dm
+             d: () => Ym,
+             g: () => gm,
+             h: () => cm,
+             k: () => nm
```

#### 1042. `bundles/bloxd.io/main.js` (Changed code · before: `L22513` → after: `L22539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22539) · [Before (L22513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22513)

```diff
-         }, , , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 1043. `bundles/bloxd.io/main.js` (Changed code · before: `L22516-L22518` → after: `L22542-L22544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22542-L22544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22542-L22544) · [Before (L22516-L22518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22516-L22518)

```diff
-             g: () => Pm,
-             k: () => Bm,
-             o: () => Fm
+             i: () => Ym,
+             m: () => gm,
+             p: () => Km
```

#### 1044. `bundles/bloxd.io/main.js` (Changed code · before: `L22520` → after: `L22546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22546) · [Before (L22520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22520)

```diff
-           var dm = Um(996);
+           var am = Qm(1004);
```

#### 1045. `bundles/bloxd.io/main.js` (Changed code · before: `L22559` → after: `L22585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22585) · [Before (L22559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22559)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , , , (mm, xm, Qm) => {
```

#### 1046. `bundles/bloxd.io/main.js` (Changed code · before: `L22562-L22564` → after: `L22588-L22589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22588-L22589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22588-L22589) · [Before (L22562-L22564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22562-L22564)

```diff
-             e: () => Pm,
-             g: () => Lm,
-             h: () => hm,
+             d: () => Ym,
+             f: () => cm,
```

#### 1047. `bundles/bloxd.io/main.js` (Changed code · before: `L22566` → after: `L22591-L22592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22591-L22592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22591-L22592) · [Before (L22566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22566)

```diff
-             k: () => Bm
+             l: () => Km,
+             m: () => gm
```

#### 1048. `bundles/bloxd.io/main.js` (Changed code · before: `L22568-L22569` → after: `L22594-L22595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22594-L22595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22594-L22595) · [Before (L22568-L22569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22568-L22569)

```diff
-           var dm = Um(903),
-             xm = Um(151);
+           var am = Qm(892),
+             Xm = Qm(135);
```

#### 1049. `bundles/bloxd.io/main.js` (Changed code · before: `L22577-L22579` → after: `L22603-L22605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22603-L22605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22603-L22605) · [Before (L22577-L22579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22577-L22579)

```diff
-           const Pm = 28 * xm.g,
-             Lm = [xm.g, 7 * xm.g, Pm];
-           dm.s.filter((mm => "not_ios" !== mm && "_unloaded" !== mm));
+           const Ym = 28 * Xm.e,
+             cm = [Xm.e, 7 * Xm.e, Ym];
+           am.q.filter((mm => "not_ios" !== mm && "_unloaded" !== mm));
```

#### 1050. `bundles/bloxd.io/main.js` (Changed code · before: `L22586` → after: `L22612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22612) · [Before (L22586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22586)

```diff
-             return `${mm} ${Hm}`
+             return `${mm} ${xm}`
```

#### 1051. `bundles/bloxd.io/main.js` (Changed code · before: `L22588` → after: `L22614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22614) · [Before (L22588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22588)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 1052. `bundles/bloxd.io/main.js` (Changed code · before: `L22590-L22591` → after: `L22616-L22617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22616-L22617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22616-L22617) · [Before (L22590-L22591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22590-L22591)

```diff
-             b: () => bm,
-             d: () => hm
+             e: () => em,
+             h: () => ym
```

#### 1053. `bundles/bloxd.io/main.js` (Changed code · before: `L22593-L22599` → after: `L22619-L22625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22619-L22625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22619-L22625) · [Before (L22593-L22599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22593-L22599)

```diff
-           var dm = Um(135),
-             xm = Um(998),
-             Am = Um(483),
-             Dm = Um(945),
-             Bm = Um(25),
-             Pm = Um(977),
-             Lm = Um(1011);
+           var am = Qm(123),
+             Xm = Qm(1010),
+             Om = Qm(454),
+             nm = Qm(950),
+             gm = Qm(32),
+             Ym = Qm(989),
+             cm = Qm(1015);
```

#### 1054. `bundles/bloxd.io/main.js` (Changed code · before: `L22602` → after: `L22628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22628) · [Before (L22602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22602)

```diff
-             const mm = (0, Dm.b)();
+             const mm = (0, nm.c)();
```

#### 1055. `bundles/bloxd.io/main.js` (Changed code · before: `L22609` → after: `L22635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22635) · [Before (L22609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22609)

```diff
-             const Hm = (0, Pm.s)();
+             const xm = (0, Ym.r)();
```

#### 1056. `bundles/bloxd.io/main.js` (Changed code · before: `L22626-L22628` → after: `L22652-L22654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22652-L22654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22652-L22654) · [Before (L22626-L22628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22626-L22628)

```diff
-             const Um = (0, dm.c)(mm, (0, xm.h)(Hm, (0, Pm.d)())),
-               Dm = (0, Pm.s)();
-             return !(void 0 === Um || null !== Dm && Dm.at >= Um.at) && (null === Dm || !0 === Dm.causeSent || void 0 === Dm.reason && void 0 === Dm.message || (0, Lm.b)({
+             const Qm = (0, am.b)(mm, (0, Xm.j)(xm, (0, Ym.i)())),
+               nm = (0, Ym.r)();
+             return !(void 0 === Qm || null !== nm && nm.at >= Qm.at) && (null === nm || !0 === nm.causeSent || void 0 === nm.reason && void 0 === nm.message || (0, cm.c)({
```

#### 1057. `bundles/bloxd.io/main.js` (Changed code · before: `L22633` → after: `L22659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22659) · [Before (L22633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22633)

```diff
-             }), Bm.f.setItem(Am.Xc, Um), !0)
+             }), gm.f.setItem(Om.Wc, Qm), !0)
```

#### 1058. `bundles/bloxd.io/main.js` (Changed code · before: `L22635` → after: `L22661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22661) · [Before (L22635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22635)

```diff
-         }, , , , , , (mm, Hm, Um) => {
+         }, , , (mm, xm, Qm) => {
```

#### 1059. `bundles/bloxd.io/main.js` (Changed code · before: `L22639-L22640` → after: `L22664-L22666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22664-L22666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22664-L22666) · [Before (L22639-L22640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22639-L22640)

```diff
-             g: () => hm,
-             j: () => bm
+             d: () => cm,
+             f: () => ym,
+             g: () => em
```

#### 1060. `bundles/bloxd.io/main.js` (Changed code · before: `L22642-L22645` → after: `L22668-L22671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22668-L22671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22668-L22671) · [Before (L22642-L22645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22642-L22645)

```diff
-           var dm = Um(483),
-             xm = Um(998),
-             Am = Um(25),
-             Dm = Um(977);
+           var am = Qm(454),
+             Xm = Qm(1010),
+             Om = Qm(32),
+             nm = Qm(989);
```

#### 1061. `bundles/bloxd.io/main.js` (Changed code · before: `L22656` → after: `L22682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22682) · [Before (L22656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22656)

```diff
-               browser: (0, Dm.d)(),
+               browser: (0, nm.i)(),
```

#### 1062. `bundles/bloxd.io/main.js` (Changed code · before: `L22673` → after: `L22699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22699) · [Before (L22673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22673)

```diff
-             const mm = (0, Dm.s)(),
+             const mm = (0, nm.r)(),
```

#### 1063. `bundles/bloxd.io/main.js` (Changed code · before: `L22675` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22701) · [Before (L22675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22675)

```diff
-             null !== Hm && Am.f.setItem(dm.Xc, {
+             null !== xm && Om.f.setItem(am.Wc, {
```

#### 1064. `bundles/bloxd.io/main.js` (Changed code · before: `L22684-L22685` → after: `L22710-L22711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22710-L22711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22710-L22711) · [Before (L22684-L22685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22684-L22685)

```diff
-               if ("object" !== typeof mm || Hm.browser !== (0, Dm.d)() || "number" !== typeof Hm.at) return null;
-               return Date.now() - Hm.at < xm.e ? Hm : null
+               if ("object" !== typeof mm || xm.browser !== (0, nm.i)() || "number" !== typeof xm.at) return null;
+               return Date.now() - xm.at < Xm.d ? xm : null
```

#### 1065. `bundles/bloxd.io/main.js` (Changed code · before: `L22701` → after: `L22727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22727) · [Before (L22701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22701)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 1066. `bundles/bloxd.io/main.js` (Changed code · before: `L22703` → after: `L22729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22729) · [Before (L22703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22703)

```diff
-             d: () => Bm,
+             b: () => Ym,
```

#### 1067. `bundles/bloxd.io/main.js` (Changed code · before: `L22705` → after: `L22731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22731) · [Before (L22705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22705)

```diff
-             i: () => Lm
+             f: () => Km
```

#### 1068. `bundles/bloxd.io/main.js` (Changed code · before: `L22707-L22710` → after: `L22733-L22737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22733-L22737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22733-L22737) · [Before (L22707-L22710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22707-L22710)

```diff
-           var dm = Um(106),
-             xm = Um(996),
-             Am = Um(992);
-           const Dm = "loss" === (0, Am.g)();
+           var am = Qm(102),
+             Xm = Qm(1004),
+             Om = Qm(1e3);
+           const nm = "loss" === (0, Om.i)();
+           let gm = (0, Om.i)();
```

#### 1069. `bundles/bloxd.io/main.js` (Changed code · before: `L22713` → after: `L22740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22740) · [Before (L22713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22713)

```diff
-             if ("loss" === mm && Dm || null !== (0, Am.k)() && null === (0, Am.g)()) return !1;
+             if ("loss" === mm && nm || null !== (0, Om.m)() && null === (0, Om.i)()) return !1;
```

#### 1070. `bundles/bloxd.io/main.js` (Changed code · before: `L22719` → after: `L22746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22746) · [Before (L22719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22719)

```diff
-             return (0, Am.g)() === mm
+             return (0, Om.i)() === mm && (gm = mm, !0)
```

#### 1071. `bundles/bloxd.io/main.js` (Changed code · before: `L22723` → after: `L22750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22750) · [Before (L22723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22723)

```diff
-             if (null !== (0, Am.g)()) try {
+             if (gm = null, null !== (0, Om.i)()) try {
```

#### 1072. `bundles/bloxd.io/main.js` (Changed code · before: `L22730-L22731` → after: `L22757-L22759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22757-L22759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22757-L22759) · [Before (L22730-L22731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22730-L22731)

```diff
-               Um = Hm.searchParams.get(xm.e);
-             return null !== (0, Am.g)() || Um !== Am.e.setting && Um !== Am.e.loss ? mm : (Hm.searchParams.delete(xm.e), Hm.pathname + Hm.search + Hm.hash)
+               Qm = xm.searchParams.get(Xm.e),
+               am = gm && Om.e[gm];
+             return Qm === am || null !== Qm && Qm !== Om.e.setting && Qm !== Om.e.loss ? mm : (null === am ? xm.searchParams.delete(Xm.e) : xm.searchParams.set(Xm.e, am), xm.pathname + xm.search + xm.hash)
```

#### 1073. `bundles/bloxd.io/main.js` (Changed code · before: `L22733` → after: `L22761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22761) · [Before (L22733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22733)

```diff
-         }, , , , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 1074. `bundles/bloxd.io/main.js` (Changed code · before: `L22736` → after: `L22764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22764) · [Before (L22736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22736)

```diff
-             f: () => Fm,
+             d: () => Km,
```

#### 1075. `bundles/bloxd.io/main.js` (Changed code · before: `L22738` → after: `L22766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22766) · [Before (L22738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22738)

```diff
-             j: () => am
+             i: () => Fm
```

#### 1076. `bundles/bloxd.io/main.js` (Changed code · before: `L22740` → after: `L22768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22768) · [Before (L22740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22740)

```diff
-           var dm = Um(25);
+           var am = Qm(32);
```

#### 1077. `bundles/bloxd.io/main.js` (Changed code · before: `L22759` → after: `L22787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22787) · [Before (L22759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22759)

```diff
-               offReason: null !== Um && void 0 !== Um ? Um : "none"
+               offReason: null !== Qm && void 0 !== Qm ? Qm : "none"
```

#### 1078. `bundles/bloxd.io/main.js` (Changed code · before: `L22786-L22787` → after: `L22814-L22815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22814-L22815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22814-L22815) · [Before (L22786-L22787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22786-L22787)

```diff
-             const Fm = "string" === typeof Pm && Lm.test(Pm) ? Pm : "other";
-             return `${bm(Hm-Dm)}:${Bm}:${Fm}`
+             const Km = "string" === typeof Ym && cm.test(Ym) ? Ym : "other";
+             return `${em(xm-nm)}:${gm}:${Km}`
```

#### 1079. `bundles/bloxd.io/main.js` (Changed code · before: `L22793-L22794` → after: `L22822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22822) · [Before (L22793-L22794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22793-L22794)

```diff
-             h: () => Km,
-             l: () => pm,
+             i: () => Jm,
```

#### 1080. `bundles/bloxd.io/main.js` (Changed code · before: `L22797-L22803` → after: `L22825-L22831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22825-L22831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22825-L22831) · [Before (L22797-L22803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22797-L22803)

```diff
-           var dm = Um(483),
-             xm = Um(831),
-             Am = Um(1040),
-             Dm = Um(825),
-             Bm = Um(92),
-             Pm = Um(1042),
-             Lm = Um(1045),
+           var am = Qm(454),
+             Xm = Qm(811),
+             Om = Qm(1044),
+             nm = Qm(798),
+             gm = Qm(89),
+             Ym = Qm(1048),
+             cm = Qm(1051),
```

#### 1081. `bundles/bloxd.io/main.js` (Changed code · before: `L22805-L22812` → after: `L22833-L22840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22833-L22840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22833-L22840) · [Before (L22805-L22812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22805-L22812)

```diff
-             hm = Um(1052),
-             bm = Um(25),
-             am = Um(807),
-             km = Um(1083),
-             Rm = Um(1078),
-             lm = Um(1087);
-           (0, Fm.k)((0, Lm.i)() ? "guard" : (0, Lm.k)() ? "packsOnly" : null);
-           const Im = !0 === bm.f.getItem(Rm.d);
+             ym = Qm(1055),
+             em = Qm(32),
+             Fm = Qm(774),
+             bm = Qm(1073),
+             Vm = Qm(1070),
+             Dm = Qm(1078);
+           (0, Km.l)((0, cm.h)() ? "guard" : (0, cm.j)() ? "packsOnly" : null);
+           const um = !0 === em.f.getItem(Vm.e);
```

#### 1082. `bundles/bloxd.io/main.js` (Changed code · before: `L22817-L22821` → after: `L22845-L22849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22845-L22849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22845-L22849) · [Before (L22817-L22821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22817-L22821)

```diff
-           const sm = !km.b && Nm(Dm.d.webgl_holdback_v1, Im) && !0 !== bm.f.getItem(am.A),
-             pm = dm.Qc && !sm,
-             Mm = dm.Qc && !pm,
-             Km = Nm(Dm.d.intel_gen9_lite_v1, Im),
-             Qm = Nm(Dm.d.win_old_chromium_webgl_v1, Im, "old_chromium_webgl2") && (0, lm.c)(),
+           const tm = !bm.e && Pm(nm.e.webgl_holdback_v1, um) && !0 !== em.f.getItem(Fm.Q),
+             Jm = am.Rc && !tm,
+             Am = am.Rc && !Jm,
+             Zm = Pm(nm.e.intel_gen9_lite_v1, um),
+             km = Pm(nm.e.win_old_chromium_webgl_v1, um, "old_chromium_webgl2") && (0, Dm.e)(),
```

#### 1083. `bundles/bloxd.io/main.js` (Changed code · before: `L22828` → after: `L22856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22856) · [Before (L22828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22828)

```diff
-                 if ((0, Lm.e)(mm, Hm, Um, dm)) return !0;
+                 if ((0, cm.c)(mm, xm, Qm, am)) return !0;
```

#### 1084. `bundles/bloxd.io/main.js` (Changed code · before: `L22830-L22832` → after: `L22858-L22860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22858-L22860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22858-L22860) · [Before (L22830-L22832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22830-L22832)

```diff
-                 const xm = (0, Am.i)(Hm);
-                 return !(null !== xm && xm >= Pm.e) || xm >= qm
-               }((0, Bm.getOperatingSystem)(), navigator.userAgent, (0, Lm.r)(), hm.k)
+                 const Xm = (0, Om.j)(xm);
+                 return !(null !== Xm && Xm >= Ym.d) || Xm >= om
+               }((0, gm.getOperatingSystem)(), navigator.userAgent, (0, cm.r)(), ym.n)
```

#### 1085. `bundles/bloxd.io/main.js` (Changed code · before: `L22842-L22843` → after: `L22870-L22871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22870-L22871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22870-L22871) · [Before (L22842-L22843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22842-L22843)

```diff
-               const Hm = Xm.find((Hm => Object.hasOwn(xm.Cb[Hm].bucketWeights, mm)));
-               return Dm.d[null !== Hm && void 0 !== Hm ? Hm : "gpu_class_webgl_v1"]
+               const xm = Tm.find((xm => Object.hasOwn(Xm.Gb[xm].bucketWeights, mm)));
+               return nm.e[null !== xm && void 0 !== xm ? xm : "gpu_class_webgl_v1"]
```

#### 1086. `bundles/bloxd.io/main.js` (Changed code · before: `L22846` → after: `L22874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22874) · [Before (L22846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22846)

```diff
-         }, , , , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 1087. `bundles/bloxd.io/main.js` (Changed code · before: `L22850` → after: `L22877-L22878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22877-L22878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22877-L22878) · [Before (L22850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22850)

```diff
-             i: () => km
+             i: () => Fm,
+             j: () => bm
```

#### 1088. `bundles/bloxd.io/main.js` (Changed code · before: `L22854-L22856` → after: `L22882-L22884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22882-L22884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22882-L22884) · [Before (L22854-L22856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22854-L22856)

```diff
-             Am = new RegExp(`^${xm}$`);
-           new RegExp(`^(?:(?:ios_app_)?${xm}|webview|(?:${dm.join("|")})(?:_${xm})?)$`);
-           var Dm = Um(98),
+             Om = new RegExp(`^${Xm}$`);
+           new RegExp(`^(?:(?:ios_app_)?${Xm}|webview|(?:${am.join("|")})(?:_${Xm})?)$`);
+           var nm = Qm(96),
```

#### 1089. `bundles/bloxd.io/main.js` (Changed code · before: `L22876-L22877` → after: `L22904-L22905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22904-L22905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22904-L22905) · [Before (L22876-L22877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22876-L22877)

```diff
-               const dm = null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.split(".")[0]) && void 0 !== Um ? Um : "";
-               return Am.test(dm) ? `${mm}_${dm}` : mm
+               const am = null !== (Qm = null === xm || void 0 === xm ? void 0 : xm.split(".")[0]) && void 0 !== Qm ? Qm : "";
+               return Om.test(am) ? `${mm}_${am}` : mm
```

#### 1090. `bundles/bloxd.io/main.js` (Changed code · before: `L22881` → after: `L22909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22909) · [Before (L22881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22881)

```diff
-             return Am.test(xm) ? xm : null
+             return Om.test(Xm) ? Xm : null
```

#### 1091. `bundles/bloxd.io/main.js` (Changed code · before: `L22895` → after: `L22923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22923) · [Before (L22895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22895)

```diff
-         }, , (mm, Hm, Um) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 1092. `bundles/bloxd.io/main.js` (Changed code · before: `L22901-L22903` → after: `L22929-L22931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22929-L22931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22929-L22931) · [Before (L22901-L22903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22901-L22903)

```diff
-             e: () => xm,
-             g: () => dm,
-             h: () => Am
+             d: () => Xm,
+             f: () => am,
+             i: () => Om
```

#### 1093. `bundles/bloxd.io/main.js` (Changed code · before: `L22909` → after: `L22937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22937) · [Before (L22909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22909)

```diff
-             const Dm = null !== (Hm = null !== (Um = dm(mm)) && void 0 !== Um ? Um : null === (Am = /\bVersion\/(\d+)/.exec(mm)) || void 0 === Am ? void 0 : Am[1]) && void 0 !== Hm ? Hm : null,
+             const nm = null !== (xm = null !== (Qm = am(mm)) && void 0 !== Qm ? Qm : null === (Om = /\bVersion\/(\d+)/.exec(mm)) || void 0 === Om ? void 0 : Om[1]) && void 0 !== xm ? xm : null,
```

#### 1094. `bundles/bloxd.io/main.js` (Changed code · before: `L22915` → after: `L22943-L22944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22943-L22944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22943-L22944) · [Before (L22915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22915)

```diff
-             e: () => Lm,
+             c: () => cm,
+             g: () => em,
```

#### 1095. `bundles/bloxd.io/main.js` (Changed code · before: `L22917-L22919` → after: `L22946-L22947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22946-L22947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L22946-L22947) · [Before (L22917-L22919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/main.js#L22917-L22919)

```diff
-             i: () => am,
-             k: () => Rm,
-             o: () => km,
+             j: () => Vm,
+             n: () => bm,
```
