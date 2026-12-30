# Changed — Bundle Modifications Report (Part 008 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `8 / 182` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (146 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 46. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L629-L664` → after: `L1195-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1195-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1195-L1225) · [Before (L629-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L629-L664)

```diff
-       const Hm = mm.weeklyLeft < mm.minQuestionPoints ? 0 : mm.weeklyLeft;
-       return Math.round(Hm + mm.bonusUsage)
-     }
- 
-     function nm(mm) {
-       return `Usage left: ${Cm(mm)}`
-     }
- 
-     function om(mm, Hm) {
-       return mm <= Hm ? null : `Limit resets in ${(0,Dm.c)(Math.ceil((mm-Hm)/6e4))}`
-     }
- 
-     function zm(mm) {
-       const Hm = Math.max(1, Math.ceil(mm / xm.g));
-       return 1 === Hm ? "1 day" : `${Hm} days`
-     }
- ... (20 more removed lines; see GitHub link above)
+       let {
+         product: xm,
+         action: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)(), Xm = function(mm) {
+         return "approved" === mm.status ? null !== mm.draft ? null : (0, nm.p)(mm) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, nm.B)(mm) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === mm.status ? "creatorMonetis … [truncated]
+       }(xm), em = (0, nm.B)(xm);
+       return (0, cm.jsxs)("div", {
+         className: "CreatorProductStatusLine",
+         children: [(0, cm.jsx)(Km, {
+           product: xm,
+           inReviewQueue: !1
+         }), null !== Xm && (0, cm.jsxs)("span", {
+           className: "CreatorProductStatusLineText",
+ ... (15 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L667` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1228) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L667)

```diff
-   55569: (mm, Hm, Um) => {
+   10370: (mm, xm, Qm) => {
```

#### 48. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L669-L681` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1230) · [Before (L669-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L669-L681)

```diff
-       A: () => Lm,
-       D: () => Pm,
-       d: () => bm,
-       f: () => am,
-       h: () => Bm,
-       j: () => hm,
-       m: () => sm,
-       o: () => lm,
-       s: () => Nm,
-       t: () => Im,
-       u: () => Fm,
-       w: () => pm,
-       x: () => Rm
+       e: () => Ym
```

#### 49. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L683-L797` → after: `L1232-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1232-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1232-L1237) · [Before (L683-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L683-L797)

```diff
-     var dm = Um(55469),
-       xm = Um.n(dm);
-     const Am = 10,
-       Dm = 7;
- 
-     function Bm(mm, Hm) {
-       return xm().isCallExpression(mm) && xm().isPropertyAccessExpression(mm.expression) && "api" === mm.expression.expression.getText(Hm)
-     }
- 
-     function Pm(mm) {
-       return (null !== mm && void 0 !== mm && mm.isUnion() ? mm.types : mm ? [mm] : []).filter((mm => mm.isStringLiteral())).map((mm => mm.value))
-     }
- 
-     function Lm(mm, Hm) {
-       var Um;
-       const dm = mm.getPropertiesOfType(mm.getNonNullableType(Hm)),
- ... (99 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(1469),
+       Xm = Qm(2317),
+       Om = Qm(10316),
+       nm = Qm(1375);
+     const gm = "help@bloxd.io";
```

#### 50. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L800-L803` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1240-L1241) · [Before (L800-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L800-L803)

```diff
-       let Hm = mm;
-       for (; xm().isParenthesizedExpression(Hm.parent) || xm().isArrayLiteralExpression(Hm.parent) || xm().isSpreadElement(Hm.parent) || xm().isSpreadAssignment(Hm.parent) || xm().isShorthandPropertyAssignment(Hm.parent) || xm().isPropertyAssignment(Hm.parent) && Hm.parent.initia … [truncated]
-       const {
-         parent: Um
+       let {
+         translationKey: xm
```

#### 51. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L805-L832` → after: `L1243-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1243-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1243-L1255) · [Before (L805-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L805-L832)

```diff
-       return Im(Um) === Hm || (xm().isForOfStatement(Um) || xm().isForInStatement(Um)) && Um.initializer === Hm
-     }
- 
-     function sm(mm, Hm, Um, dm) {
-       var Am, Dm;
-       if (!Hm || "ItemAttributes" !== (null === (Am = dm.getNonNullableType(Hm).aliasSymbol) || void 0 === Am ? void 0 : Am.name)) return !1;
-       if (lm(mm, Um)) return !0;
-       const Bm = xm().isIdentifier(mm) ? dm.getSymbolAtLocation(mm) : void 0,
-         Pm = 1 === (null === Bm || void 0 === Bm || null === (Dm = Bm.declarations) || void 0 === Dm ? void 0 : Dm.length) ? Bm.declarations[0] : void 0;
-       if (!Pm || !xm().isVariableDeclaration(Pm) || !lm(Pm.initializer, Um)) return !1;
-       const Lm = mm => xm().isIdentifier(mm) && Nm(mm) && dm.getSymbolAtLocation(mm) === Bm || !0 === xm().forEachChild(mm, Lm);
-       return 0 !== (Pm.parent.flags & xm().NodeFlags.Const) || !Lm(Um)
-     }
- 
-     function pm(mm, Hm) {
-       const Um = new Set,
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: Qm
+       } = (0, am.A)(), Ym = (0, Om.p)(), [cm, Km] = (0, Xm.d)(Qm, xm, "email");
+       return (0, nm.jsxs)(nm.Fragment, {
+         children: [cm, Ym && (0, nm.jsx)("span", {
+           className: "StudioMonetiseLink StudioMonetiseLinkOff",
+           children: gm
+         }), !Ym && (0, nm.jsx)("a", {
+           className: "StudioMonetiseLink",
+           href: `mailto:${gm}`,
+           children: gm
+         }), Km]
+       })
```

#### 52. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L835` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1258) · [Before (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L835)

```diff
-   55548: (mm, Hm, Um) => {
+   10612: (mm, xm, Qm) => {
```

#### 53. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L850-L859` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1261) · [Before (L850-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L850-L859)

```diff
-       g: () => Pm,
-       h: () => gm,
-       i: () => bm,
-       m: () => Zm,
-       q: () => rm,
-       u: () => qm,
-       v: () => Sm,
-       w: () => zm,
-       y: () => cm,
-       z: () => Tm
+       g: () => em
```

#### 54. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L861-L954` → after: `L1263-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1263-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1263-L1268) · [Before (L861-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L861-L954)

```diff
-     var dm = Um(55469),
-       xm = Um.n(dm),
-       Am = Um(55552),
-       Dm = Um(55560),
-       Bm = Um(55569);
- 
-     function Pm(mm, Hm) {
-       const Um = [],
-         dm = Am => {
-           xm().isCallExpression(Am) && Am.expression.getText(mm) === Hm && Um.push(Am), xm().forEachChild(Am, dm)
-         };
-       return dm(mm), Um
-     }
- 
-     function Lm(mm, Hm, Um) {
-       const dm = xm().isStringLiteral(mm) ? mm.getText(Um)[0] : "";
- ... (78 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(10392),
+       Om = Qm(1394),
+       nm = Qm(10378);
+     const gm = 3e4,
+       Ym = 3e5;
```

#### 55. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L957-L1004` → after: `L1271-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1271-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1271-L1273) · [Before (L957-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L957-L1004)

```diff
-       return mm.elements.length > 0 && mm.elements.every(Im)
-     }
- 
-     function Im(mm) {
-       if (xm().isStringLiteralLike(mm)) return !0;
-       if (!xm().isObjectLiteralExpression(mm)) return !1;
-       const Hm = mm.properties.map(Dm.o);
-       return (Hm.includes("str") || Hm.includes("icon")) && Hm.every((mm => "str" === mm || "icon" === mm || "style" === mm))
-     }
- 
-     function Nm(mm, Hm, Um) {
-       const dm = (0, Dm.n)(mm).file,
-         Am = Pm(dm, Hm).flatMap((mm => mm.arguments.flatMap((Hm => xm().isArrayLiteralExpression(Hm) && Rm(mm, Hm) && (0, Bm.u)(Hm.getText(dm)) === Um ? [Hm] : []))));
-       return Am.every(lm) ? (0, Dm.e)(mm, Am.map((mm => ({
-         from: mm.getStart(dm),
-         to: mm.getEnd(),
- ... (32 more removed lines; see GitHub link above)
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Xm.d) xm.push(mm.slice(Qm, Qm + Xm.d));
+       return xm
```

#### 56. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1006-L1022` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1275-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1275-L1280) · [Before (L1006-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1006-L1022)

```diff
- 
-     function Xm(mm, Hm, Um) {
-       if (!cm(Hm, Um)) return mm;
-       const dm = (0, Dm.n)(mm).file,
-         Am = [];
-       for (const Dm of Pm(dm, Hm))
-         for (const Hm of Dm.arguments) {
-           if (!Rm(Dm, Hm)) continue;
-           if (!xm().isObjectLiteralExpression(Hm)) {
-             if (qm(Hm, Um)) return mm;
-             continue
-           }
-           const Bm = Qm(Hm, Um, dm);
-           if (!Bm) return mm;
-           Am.push(...Bm)
-         }
- ... (1 more removed lines; see GitHub link above)
+     const Km = new WeakMap;
+     async function ym(mm, xm, Qm) {
+       var am, Xm;
+       const Om = Km.get(mm),
+         nm = await (null === Om || void 0 === Om || null === (am = Om.get(xm)) || void 0 === am ? void 0 : am.answer);
+       (null === nm || void 0 === nm || null === (Xm = nm.get(xm)) || void 0 === Xm ? void 0 : Xm.sold) !== Qm && (null === Om || void 0 === Om || Om.delete(xm))
```

#### 57. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1026-L1031` → after: `L1284-L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1284-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1284-L1296) · [Before (L1026-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1026-L1031)

```diff
-       return sm.flatMap((Hm => Pm(mm, Hm).flatMap((mm => mm.arguments.flatMap((Hm => {
-         if (!Rm(mm, Hm)) return [];
-         const Um = xm().isObjectLiteralExpression(Hm) ? Hm.properties.filter(xm().isPropertyAssignment) : [];
-         return [{
-           value: Hm,
-           texts: Um.filter((mm => {
+       const {
+         userContext: xm
+       } = (0, Om.d)(), [Qm, Xm] = (0, am.useState)(new Map), [ym, em] = (0, am.useState)(new Map), Fm = mm.map((mm => {
+         let {
+           schematicId: xm
+         } = mm;
+         return xm
+       })).join(",");
+       return (0, am.useEffect)((() => {
+         if ("" === Fm) return;
+         const mm = Fm.split(",");
+         let Qm = !1;
+         for (const gm of function(mm, xm) {
```

#### 58. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1033` → after: `L1298-L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1298-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1298-L1338) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1033)

```diff
-             return ["content", "subtitle"].includes(null !== (Hm = (0, Dm.o)(mm)) && void 0 !== Hm ? Hm : "")
+             const am = Date.now(),
+               Xm = null !== (Qm = Km.get(mm)) && void 0 !== Qm ? Qm : new Map;
+             Km.set(mm, Xm);
+             const Om = async xm => {
+               const Qm = new Map;
+               try {
+                 for (const am of await (0, nm.n)(mm, xm)) Qm.set(am.schematicId, am)
+               } catch (am) {
+                 console.error("Failed to load games' sales counts", am)
+               }
+               for (const mm of xm) Qm.has(mm) || Xm.delete(mm);
+               return Qm
+             }, gm = xm.filter((mm => {
+               var xm, Qm;
+               return am - (null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.readAt) && void 0 !== xm ? xm : -1 / 0) >= Ym
+             }));
+ ... (25 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1079-L1133` → after: `L1341-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1341-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1341-L1344) · [Before (L1079-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1079-L1133)

```diff
-       for (const xm of Pm(dm, Hm)) xm.arguments.forEach(Lm);
-       const Fm = [...Am],
-         hm = Fm.every((mm => lm(mm) && function(mm, Hm, Um) {
-           const dm = mm.parent;
-           if (!xm().isArrayLiteralExpression(dm) || 1 !== dm.elements.length) return !1;
-           let Am = dm;
-           if (xm().isPropertyAssignment(dm.parent)) {
-             if ("content" !== (0, Dm.o)(dm.parent)) return !1;
-             Am = dm.parent.parent
-           }
-           const Bm = Am.parent;
-           return !(!xm().isCallExpression(Bm) || Bm.expression.getText(Hm) !== Um) && (Am === dm ? !sm.includes(Um) : Rm(Bm, Am))
-         }(mm, dm, Hm)));
-       return hm ? (0, Dm.e)(mm, Fm.map((mm => ({
-         from: mm.parent.getStart(dm),
-         to: mm.parent.getEnd(),
- ... (39 more removed lines; see GitHub link above)
+         am();
+         const Om = setInterval(am, gm);
+         return () => {
+           Qm = !0, clearInterval(Om)
```

#### 60. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1135-L1170` → after: `L1346-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1346-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1346-L1350) · [Before (L1135-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1135-L1170)

```diff
-       }
-       const Bm = Dm;
-       if (!Am || !Bm) return;
-       const Pm = Bm.initializer;
-       if (!(xm().isVariableDeclarationList(Bm.parent) && 0 !== (Bm.parent.flags & xm().NodeFlags.Const)) || Bm.type || !Pm || !xm().isArrayLiteralExpression(Pm) || 1 !== Pm.elements.length) return;
-       const Lm = Pm.elements[0];
-       if (!xm().isIdentifier(Lm)) return;
-       const Fm = om(Am.statements, Lm.text),
-         hm = "other" === Fm ? void 0 : Fm,
-         bm = null === hm || void 0 === hm ? void 0 : hm.initializer;
-       if (!hm || 0 === (hm.parent.flags & xm().NodeFlags.BlockScoped) || hm.end > Bm.getStart(Hm) || !bm || !xm().isArrayLiteralExpression(bm) || 0 !== bm.elements.length && !lm(bm)) return;
-       let am = !0;
-       const km = Am => {
-         xm().isIdentifier(Am) && !zm(Am) && (Am.text !== mm.text || Am === Bm.name || (mm => {
-           const Am = mm.parent;
-           return xm().isCallExpression(Am) && Am.arguments[dm] === mm && Am.expression.getText(Hm) === Um
- ... (20 more removed lines; see GitHub link above)
+       }), [xm, Fm]), mm => {
+         var xm, am;
+         return {
+           counts: null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : null,
+           players: null !== (am = ym.get(mm)) && void 0 !== am ? am : null
```

#### 61. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1244` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1355) · [Before (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1244)

```diff
-   55598: (mm, Hm, Um) => {
+   10637: (mm, xm, Qm) => {
```

#### 62. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1246-L1247` → after: `L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1357) · [Before (L1246-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1246-L1247)

```diff
-       b: () => Ym,
-       e: () => mH,
+       d: () => Vm,
```

#### 63. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1249-L1622` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1359-L1360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1359-L1360) · [Before (L1249-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1249-L1622)

```diff
-       j: () => UH,
-       m: () => dH,
-       o: () => HH,
-       q: () => wm
-     });
-     var dm = Um(793),
-       xm = Um(55469),
-       Am = Um.n(xm),
-       Dm = Um(55552),
-       Bm = Um(55560),
-       Pm = Um(55548),
-       Lm = Um(911);
-     const Fm = "inbuiltLevel",
-       hm = new Set(["magnitude", "strength", "power", "potency"]),
-       bm = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
- 
- ... (358 more removed lines; see GitHub link above)
+       g: () => Km,
+       i: () => bm,
```

#### 64. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1627-L1629` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1365) · [Before (L1627-L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1627-L1629)

```diff
-       v: () => Cm,
-       x: () => Om,
-       y: () => nm
+       w: () => gm
```

#### 65. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1631-L1920` → after: `L1367-L1380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1367-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1367-L1380) · [Before (L1631-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1631-L1920)

```diff
-     var dm = Um(55456),
-       xm = Um(55469),
-       Am = Um.n(xm),
-       Dm = Um(135),
-       Bm = Um(8532),
-       Pm = Um(55439),
-       Lm = Um(55447),
-       Fm = Um(55441),
-       hm = Um(55552),
-       bm = Um(43397),
-       am = Um(55586),
-       km = Um(55569),
-       Rm = Um(55548);
- 
-     function lm(mm) {
-       return mm ? "/worldCodeAiCheck.ts" : "/worldCodeAiCheck.js"
- ... (274 more removed lines; see GitHub link above)
+     var am = Qm(1805),
+       Xm = Qm(10401),
+       Om = Qm(10378);
+     async function nm(mm, xm, Qm) {
+       try {
+         const mm = await Qm();
+         return "saved" === mm.outcome ? {
+           product: mm.product,
+           problemKey: null
+         } : "deleted" === mm.outcome || "conflict" === mm.outcome && null === mm.product ? {
+           deleted: xm
+         } : {
+           product: "conflict" === mm.outcome ? mm.product : null,
+           problemKey: (0, Xm.o)(mm, !1).key
```

#### 66. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1922-L1926` → after: `L1382-L1385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1382-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1382-L1385) · [Before (L1922-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L1922-L1926)

```diff
-         const AH = im && Bm.getNonNullableType(im);
-         if (AH && (0, km.j)(AH) && !Bm.isArrayType(AH) && !Bm.isTupleType(AH)) {
-           const mm = (0, km.A)(Bm, im);
-           Pm.add(`${hm} needs settings in { } there${mm?`, like ${mm}`:""}, not ${wm}.`);
-           continue
+       } catch (am) {
+         return console.error(`Failed to ${mm} a creator product`, am), {
+           product: null,
+           problemKey: "creatorMonetise:saveFailed"
```

#### 67. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2172-L17719` → after: `L1389-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1389-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1389-L1422) · [Before (L2172-L17719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L2172-L17719)

```diff
- 
-     function pm(mm) {
-       let {
-         keyName: Hm,
-         placeholder: Um,
-         onDone: xm
-       } = mm;
-       const [Am, Dm] = (0, dm.useState)(Hm);
-       return (0, km.jsxs)("form", {
-         className: "WorldCodeAiKeyRename",
-         onSubmit: mm => {
-           mm.preventDefault(), xm(Am)
-         },
-         children: [(0, km.jsx)("input", {
-           className: "WorldCodeAiAddKeyInput",
-           "aria-label": "Name for this key",
- ... (15532 more removed lines; see GitHub link above)
+     async function gm(mm, xm, Qm) {
+       return await nm("turn on or off", xm, (() => (0, Om.E)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         enabled: Qm,
+         expectedVersion: xm.version
+       })))
+     }
+     async function Ym(mm, xm) {
+       return await nm("delete", xm, (() => (0, Om.d)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         expectedVersion: xm.version,
+         submittedAt: xm.submittedAt,
+         reviewedAt: xm.reviewedAt
+       })))
+ ... (18 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17722-L17737` → after: `L1425-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1425-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1425-L1447) · [Before (L17722-L17737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17722-L17737)

```diff
-         required: ["words"]
-       },
-       annotations: Bm,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function ym(mm, xm, Qm, am) {
+       return await nm(Qm, xm, (() => (0, Om.D)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         decision: Qm,
+         reason: am,
+         expectedVersion: xm.version,
+         submittedAt: xm.submittedAt
+       })))
+     }
+     async function em(mm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17740-L17755` → after: `L1450-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1450-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1450-L1467) · [Before (L17740-L17755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17740-L17755)

```diff
-         required: []
-       },
-       annotations: Bm,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+       }).getResult();
+       return "object" === typeof Xm && "submit" === (null === Xm || void 0 === Xm ? void 0 : Xm.type) ? Xm.value.trim() : null
+     }
+ 
+     function Fm(mm, xm) {
+       var Qm, am;
+       return {
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:${xm?"stopLineDev":"stopLine"}_${mm.kind}`,
+         textOpts: {
+ ... (2 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17758-L17762` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1470-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1470-L1472) · [Before (L17758-L17762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17758-L17762)

```diff
-         required: ["name"]
-       },
-       annotations: Bm,
-       _meta: {
-         isLookup: !0
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 71. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17764-L17771` → after: `L1474-L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1474-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1474-L1510) · [Before (L17764-L17771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17764-L17771)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+     }
+     async function bm(mm) {
+       return !0 === await am.NotificationProvider.showPromptPopup(Fm(mm, !0)).getResult()
+     }
+ 
+     function Vm(mm) {
+       am.NotificationProvider.showAlertPopup({
+         title: mm
+       })
+     }
+   },
+   10401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => em,
+       d: () => gm,
+       g: () => Dm,
+ ... (21 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17773-L17777` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1512-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1512-L1515) · [Before (L17773-L17777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17773-L17777)

```diff
-       annotations: Bm,
-       _meta: {
-         isLookup: !0
-       }
-     }];
+       Ym = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 73. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17779-L17781` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1517-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1517-L1520) · [Before (L17779-L17781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17779-L17781)

```diff
-   function Lm(mm) {
-     return Pm.some((Hm => Hm.name === mm))
-   }
+     function cm(mm, xm) {
+       var Qm;
+       return null !== (Qm = (0, Om.m)(xm)) && void 0 !== Qm ? Qm : Ym[mm]
+     }
```

#### 74. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17783-L17786` → after: `L1522-L1530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1522-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1522-L1530) · [Before (L17783-L17786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17783-L17786)

```diff
-   function Fm(mm) {
-     var Hm;
-     return !0 === (null === (Hm = hm(mm)._meta) || void 0 === Hm ? void 0 : Hm.isLookup)
-   }
+     function Km(mm) {
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: Ym[mm],
+         price: String(am.y[mm].min)
+       }
+     }
```

#### 75. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17788-L17813` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1532-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1532-L1534) · [Before (L17788-L17813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17788-L17813)

```diff
-   function hm(mm) {
-     const Hm = Pm.find((Hm => Hm.name === mm));
-     if (!Hm) throw new Error(`No AI Helper tool ${mm}`);
-     return Hm
-   }
- }, 55683: (mm, Hm, Um) => {
-   Um.d(Hm, {
-     d: () => Bm,
-     g: () => am,
-     h: () => Mm,
-     i: () => Km,
-     k: () => lm,
-     o: () => Rm,
-     q: () => Nm,
-     s: () => Im,
-     t: () => Lm,
- ... (10 more removed lines; see GitHub link above)
+     function ym(mm) {
+       var xm;
+       return null !== (xm = mm.draft) && void 0 !== xm ? xm : mm.live
```

#### 76. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17817-L17819` → after: `L1537-L1549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1537-L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1537-L1549) · [Before (L17817-L17819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17817-L17819)

```diff
-   function Pm(mm, Hm) {
-     return ("" === Hm ? mm : mm.split(Hm).join("\u2026")).replace(/[\w-]{24,}/g, "\u2026")
-   }
+     function em(mm) {
+       const xm = ym(mm);
+       return null === xm ? {
+         ...Km(mm.kind),
+         sku: mm.sku
+       } : {
+         sku: mm.sku,
+         name: xm.name,
+         description: xm.description,
+         icon: xm.icon,
+         price: String(xm.price)
+       }
+     }
```

#### 77. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17821-L17839` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1551-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1551-L1552) · [Before (L17821-L17839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17821-L17839)

```diff
-   function Lm(mm, Hm) {
-     const Um = "custom" === Hm ? "That server" : Am.w[Hm].shortName;
-     switch (mm) {
-       case "badKey":
-         return `${Um} didn't accept your key: it may be wrong or deleted. Check you copied all of it.`;
-       case "busy":
-         return "Too many requests right now. Wait a minute and try again.";
-       case "noModel":
-         return `${Um} can't find that model. Check its name.`;
-       case "unreachable":
-         return "anthropic" === Hm ? "Claude didn't accept your key: check it, or make a new one." : "custom" === Hm ? "Couldn't reach that address. Check it's typed right and the server is running. Your server must allow web pages to use it. In LM Studio turn on CORS; for Ollama  … [truncated]
-       case "noCredit":
-         return "custom" === Hm ? "That server stopped your key for now: it has used all it can." : `${Um} stopped your key for now: it has used all it can. Check it on ${Um}'s website.`;
-       case "blocked":
-         return `${Um} doesn't work from where you are.`;
-       case "timeout":
- ... (3 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       return mm.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, am.z).replace(/_+$/, "")
```

#### 78. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17846-L17848` → after: `L1555-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1555-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1555-L1558) · [Before (L17846-L17848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17846-L17848)

```diff
-   function am(mm) {
-     return `Your answer was cut short. Continue exactly where you stopped, from the next character: don't repeat anything or start again, and add nothing before it.${mm?` Your ${mm.name} call${mm.path?` for ${mm.path}`:""} was cut off part way and didn't come through: make that c … [truncated]
-   }
+     function bm(mm) {
+       const xm = mm.replace(/\s/g, "");
+       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(xm) ? Number(xm.replace(/[,.']/g, "")) : NaN
+     }
```

#### 79. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17850-L17863` → after: `L1560-L1566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1560-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1560-L1566) · [Before (L17850-L17863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17850-L17863)

```diff
-   function km(mm) {
-     var Hm;
-     const Um = mm.at(-1);
-     if (!Um || null !== (0, Dm.h)(Um.name, Um.args) || function(mm) {
-         try {
-           return JSON.parse(mm), !0
-         } catch {
-           return !1
-         }
-       }(Um.args)) return;
-     const dm = null === (Hm = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(Um.args)) || void 0 === Hm ? void 0 : Hm[1];
-     return {
-       name: Um.name || "write_file",
-       path: dm
+     function Vm(mm) {
+       return {
+         name: mm.name.trim(),
+         description: mm.description.trim(),
+         icon: mm.icon,
+         price: bm(mm.price)
+       }
```

#### 80. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17865-L17902` → after: `L1568-L1578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1568-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1568-L1578) · [Before (L17865-L17902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17865-L17902)

```diff
-   }
-   const Rm = 1e4,
-     lm = 3e5,
-     Im = 16e3;
-   async function Nm(mm, Hm, Um, dm) {
-     if ("custom" !== mm && !(0, Am.j)(Hm)) throw new Error(`AI key request to an unknown host for ${mm}`);
-     const xm = await fetch(Hm, {
-       ...Um,
-       credentials: "omit",
-       referrerPolicy: "no-referrer",
-       signal: dm
-     });
-     if (!xm.ok) {
-       const Hm = await xm.text().catch((() => ""));
-       throw console.warn(`AI key request: ${mm} answered ${xm.status}`), new Bm(function(mm, Hm, Um) {
-         const dm = !("gemini" === mm && 429 === Hm) && /credit|quota|billing|balance|payment|spend|budget|limit[ _]exceeded|key limit/i.test(Um);
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Dm(mm, xm, Qm) {
+       const Om = {};
+       null !== Qm && ((0, am.C)(xm.sku) ? Qm.some((mm => mm.sku === xm.sku)) && (Om.sku = "creatorMonetise:skuTaken") : Om.sku = "" === xm.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
+       const nm = xm.name.trim();
+       "" === nm ? Om.name = "creatorMonetise:nameMissing" : nm.length > am.u && (Om.name = "creatorMonetise:nameTooLong"), xm.description.trim().length > am.l && (Om.description = "creatorMonetise:descriptionTooLong");
+       const {
+         min: gm,
+         max: Ym
+       } = am.y[mm], cm = bm(xm.price);
+       return cm >= gm && cm <= Ym || (Om.price = `creatorMonetise:priceRange_${mm}`), (0, Xm.k)(xm.icon) || (Om.icon = "creatorMonetise:iconMissing"), Om
```

#### 81. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17904-L17914` → after: `L1580-L1583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1580-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1580-L1583) · [Before (L17904-L17914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17904-L17914)

```diff
-     return xm
-   }
-   async function sm(mm, Hm, Um) {
-     const xm = (0, dm.k)(mm, Hm);
-     try {
-       return await Um(xm.signal)
-     } catch (Am) {
-       if (Am instanceof Bm || null !== Hm && void 0 !== Hm && Hm.aborted) throw Am;
-       throw xm.signal.aborted || console.warn("AI key request couldn't be read", Am), new Bm(xm.signal.aborted ? "timeout" : "unreachable")
-     } finally {
-       xm.clear()
+ 
+     function um(mm, xm) {
+       const Qm = ym(mm);
+       return null !== Qm && 0 === (0, nm.g)(Qm, xm).length
```

#### 82. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17918-L17934` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1586-L1588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1586-L1588) · [Before (L17918-L17934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17918-L17934)

```diff
-   function pm(mm) {
-     let Hm = mm.length;
-     const Um = mm.lastIndexOf("<tool_call"); - 1 === Um || mm.includes("</tool_call>", Um) || (Hm = Um);
-     const dm = [...mm.matchAll(/\{\s*"(?:jsonrpc|name|tool|method|function)"/g)].find((Hm => null === function(mm, Hm) {
-       let Um = 0,
-         dm = !1;
-       for (let xm = Hm; xm < mm.length; xm++) {
-         const Hm = mm[xm];
-         if (dm) "\\" === Hm ? xm++ : '"' === Hm && (dm = !1);
-         else if ('"' === Hm) dm = !0;
-         else if ("{" === Hm) Um++;
-         else if ("}" === Hm && (Um--, 0 === Um)) return xm + 1
-       }
-       return null
-     }(mm, Hm.index)));
-     return dm && dm.index < Hm && (Hm = dm.index), mm.slice(0, Hm).replace(/```[\w-]*\s*$/, "").trim()
- ... (1 more removed lines; see GitHub link above)
+     function Pm(mm, xm) {
+       return null !== mm && um(mm, Vm(xm))
+     }
```

#### 83. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17936-L17964` → after: `L1590-L1601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1590-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1590-L1601) · [Before (L17936-L17964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17936-L17964)

```diff
-   function Mm(mm, Hm) {
-     let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "simple",
-       dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
-     const {
-       answer: Am,
-       reasoning: Dm,
-       RHm: Pm,
-       isCutShort: Lm,
-       nativeCalls: am = []
-     } = Hm, Rm = Am.replace(/<think>[\s\S]*?<\/think>/g, ""), lm = "" === dm ? Rm.trim() : function(mm, Hm) {
-       var Um, dm;
-       const xm = Hm.trimStart(),
-         Am = mm.trimStart();
-       if (Am.length >= Fm && xm.startsWith(Am.slice(0, bm))) return xm;
-       const Dm = null !== (Um = null === (dm = mm.match(/```/g)) || void 0 === dm ? void 0 : dm.length) && void 0 !== Um ? Um : 0,
-         Bm = pm(mm) !== mm.trim() || Dm % 2 === 1 ? hm : Fm;
- ... (13 more removed lines; see GitHub link above)
+     function tm(mm) {
+       switch (mm.outcome) {
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${mm.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", mm), "creatorMonetise:saveFailed"
```

#### 84. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L17968-L18087` → after: `L1604-L1628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1604-L1628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1604-L1628) · [Before (L17968-L18087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L17968-L18087)

```diff
-   function Km(mm) {
-     const Hm = mm.findIndex((mm => "user" === mm.role));
-     return -1 === Hm ? [] : mm.slice(Hm)
-   }
- }, 55697: (mm, Hm, Um) => {
-   Um.d(Hm, {
-     b: () => Fm,
-     f: () => Pm,
-     g: () => Lm,
-     h: () => dm
-   });
-   const dm = {
-       fast: "Fast",
-       smart: "Smart",
-       smartest: "Smartest"
-     },
- ... (104 more removed lines; see GitHub link above)
+     function Jm(mm, xm) {
+       if ("invalid" === mm.outcome) switch (mm.problem) {
+         case "name":
+         case "description":
+         case "price":
+         case "icon":
+         case "sku":
+           return {
+             field: mm.problem, key: `creatorMonetise:invalid_${mm.problem}`
+           };
+         case "membershipPrice":
+           return {
+             field: "price", key: "creatorMonetise:membershipPriceLocked"
+           };
+         case "kindChange":
+           return {
+ ... (9 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18089-L18090` → after: `L1630-L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1630-L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1630-L1637) · [Before (L18089-L18090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18089-L18090)

```diff
-     },
-     Am = 20;
+     }
+   },
+   10383: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       f: () => Xm
+     });
+     var am = Qm(10392);
```

#### 86. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18092-L18094` → after: `L1639-L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1639-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1639-L1641) · [Before (L18092-L18094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18092-L18094)

```diff
-   function Dm(mm) {
-     return /claude-(sonnet|opus|fable)|gpt-5(\.\d+)?($|-codex|-pro|-sol)|gpt-6(\.\d+)?-(sol|astra)|gemini-[\d.]+-pro|gemini-4/.test(mm) ? "mcp" : "simple"
-   }
+     function Xm(mm, xm) {
+       return mm.some((mm => mm.sku === xm.sku)) ? mm.map((mm => mm.sku === xm.sku ? xm : mm)) : [...mm, xm]
+     }
```

#### 87. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18096-L18098` → after: `L1643-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1643-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1643-L1658) · [Before (L18096-L18098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18096-L18098)

```diff
-   function Bm(mm, Hm) {
-     return "custom" !== mm && /claude-|gpt-|gemini-/.test(Hm)
-   }
+     function Om(mm) {
+       return mm.reduce(((mm, xm) => mm + xm.products.filter(am.h).length), 0)
+     }
+   },
+   10408: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km,
+       e: () => Vm,
+       h: () => gm,
+       j: () => Ym,
+       m: () => um
+     });
+     var am = Qm(10417),
+       Xm = Qm(10422),
+       Om = Qm(10237);
+     const nm = 120;
```

#### 88. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18100-L18107` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1660-L1661) · [Before (L18100-L18107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18100-L18107)

```diff
-   function Pm(mm, Hm, Um) {
-     var dm;
-     const xm = Um.find((mm => mm.id === Hm));
-     return {
-       id: Hm,
-       name: null !== (dm = null === xm || void 0 === xm ? void 0 : xm.name) && void 0 !== dm ? dm : Hm,
-       callFormat: Dm(Hm),
-       nativeTools: Bm(mm, Hm)
+     function gm(mm) {
+       return mm.replace(/-/g, " ")
```

#### 89. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18111-L18125` → after: `L1664-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1664-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1664-L1666) · [Before (L18111-L18125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18111-L18125)

```diff
-   function Lm(mm, Hm) {
-     return "custom" !== mm ? function(mm, Hm) {
-       if ("custom" === mm) return [];
-       const Um = new Set(Hm.map((mm => mm.id))),
-         dm = xm[mm];
-       return Object.keys(dm).flatMap((xm => {
-         const Am = dm[xm].find((mm => Um.has(mm.id)));
-         return Am ? [{
-           ...Pm(mm, Am.id, Hm),
-           name: Am.name,
-           tier: xm
-         }] : []
-       }))
-     }(mm, Hm) : Hm.slice(0, Am).map((Um => Pm(mm, Um.id, Hm)))
-   }
+     function Ym(mm) {
+       return gm(mm.toLowerCase()).replace(/\s+/g, " ").trim()
+     }
```

#### 90. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18127-L18176` → after: `L1668-L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1668-L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1668-L1676) · [Before (L18127-L18176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18127-L18176)

```diff
-   function Fm(mm) {
-     var Hm;
-     return null !== (Hm = mm.find((mm => "smart" === mm.tier))) && void 0 !== Hm ? Hm : mm[0]
-   }
- }, 55690: (mm, Hm, Um) => {
-   Um.d(Hm, {
-     d: () => Bm,
-     g: () => Pm,
-     j: () => Dm,
-     n: () => hm,
-     o: () => Lm,
-     r: () => Fm,
-     s: () => xm,
-     w: () => dm
-   });
-   const dm = {
- ... (34 more removed lines; see GitHub link above)
+     function cm(mm, xm) {
+       const Qm = [
+         [],
+         [],
+         []
+       ];
+       for (const am of mm) {
+         const mm = gm(am.toLowerCase()),
+           Xm = mm.indexOf(xm); - 1 !== Xm && Qm[mm === xm ? 0 : 0 === Xm || " " === mm[Xm - 1] ? 1 : 2].push(am)
```

#### 91. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18178-L18188` → after: `L1678-L1679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1678-L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1678-L1679) · [Before (L18178-L18188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18178-L18188)

```diff
-     },
-     xm = ["openrouter", "anthropic", "openai", "gemini", "custom"],
-     Am = new Set(Object.values(dm).flatMap((mm => "" === mm.baseUrl ? [] : [new URL(mm.baseUrl).host])));
- 
-   function Dm(mm) {
-     return Am.has(new URL(mm).host)
-   }
- 
-   function Bm(mm) {
-     return mm.trim().replace(/^[A-Z_]+\s*=\s*/, "").replace(/^["'`]+|["'`]+$/g, "").replace(/^Bearer\s+/i, "").replace(/\s+/g, "")
-   }
+       return Qm
+     }
```

#### 92. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18190-L18192` → after: `L1681-L1701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1681-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1681-L1701) · [Before (L18190-L18192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18190-L18192)

```diff
-   function Pm(mm) {
-     return mm.startsWith("sk-or-") ? "openrouter" : mm.startsWith("sk-ant-") ? "anthropic" : mm.startsWith("AIza") ? "gemini" : mm.startsWith("sk-") ? "openai" : null
-   }
+     function Km(mm, xm) {
+       if ("" === xm) {
+         const xm = "items" === mm ? (0, am.b)() : Xm.f;
+         return {
+           shown: "items" === mm ? xm.slice(0, nm) : xm,
+           total: xm.length
+         }
+       }
+       const Qm = cm((0, am.b)(), xm),
+         Om = cm(Xm.f, xm),
+         gm = [];
+       let Ym = nm;
+       for (let am = 0; am < Qm.length; am++) {
+         const mm = Qm[am].slice(0, Ym);
+         Ym -= mm.length, gm.push(...Om[am], ...mm)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18194-L18200` → after: `L1703-L1706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1703-L1706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1703-L1706) · [Before (L18194-L18200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18194-L18200)

```diff
-   function Lm(mm, Hm) {
-     var Um, dm;
-     if ("" === mm) return "no key needed";
-     if (mm.length <= 12) return "\u2022\u2022\u2022\u2022";
-     if ("custom" === Hm) return `key \u2026${mm.slice(-4)}`;
-     return `${(null!==(Um=null===(dm=/^[a-zA-Z]+-/.exec(mm))||void 0===dm?void 0:dm[0])&&void 0!==Um?Um:mm.slice(0,4)).slice(0,6)}\u2026${mm.slice(-4)}`
-   }
+     function ym(mm) {
+       return Ym(mm).split(" ").map((mm => mm.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
+     }
+     const em = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18202-L18207` → after: `L1708-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1708-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1708-L1714) · [Before (L18202-L18207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18202-L18207)

```diff
-   function Fm(mm) {
-     let Hm;
-     try {
-       Hm = new URL(mm.trim())
-     } catch {
-       return null
+     function Fm(mm) {
+       const xm = new Map;
+       for (const Qm of mm) {
+         const mm = ym(Qm).join(" ");
+         xm.has(mm) || xm.set(mm, Qm)
+       }
+       return xm
```

#### 95. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18209-L18211` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1716) · [Before (L18209-L18211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18209-L18211)

```diff
-     const Um = "localhost" === Hm.hostname || "127.0.0.1" === Hm.hostname;
-     return "https:" !== Hm.protocol && ("http:" !== Hm.protocol || !Um) || Hm.username || Hm.password || Hm.search ? null : `${Hm.origin}${Hm.pathname}`.replace(/\/chat\/completions\/?$/, "").replace(/\/+$/, "")
-   }
+     let bm = null;
```

#### 96. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18213-L18229` → after: `L1718-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1718-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1718-L1723) · [Before (L18213-L18229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18213-L18229)

```diff
-   function hm(mm, Hm) {
-     let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-     return "custom" === mm && Hm ? new URL(Hm).host : Um ? dm[mm].shortName : dm[mm].name
-   }
- }, 55681: (mm, Hm, Um) => {
-   Um.d(Hm, {
-     d: () => cm,
-     e: () => km,
-     f: () => Rm,
-     h: () => Qm,
-     k: () => Km,
-     l: () => Mm
-   });
-   var dm = Um(50),
-     xm = Um(55658),
-     Am = Um(55683),
- ... (1 more removed lines; see GitHub link above)
+     function Vm() {
+       return bm ??= {
+         items: Fm((0, am.b)()),
+         symbols: Fm(Xm.f.filter((mm => em.has(mm))))
+       }, bm
+     }
```

#### 97. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18231-L18269` → after: `L1725-L1733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1725-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1725-L1733) · [Before (L18231-L18269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18231-L18269)

```diff
-   function Bm(mm, Hm) {
-     var Um;
-     const dm = null !== (Um = Hm.tools) && void 0 !== Um ? Um : [];
-     if (0 === dm.length) return {};
-     switch (mm) {
-       case "openai":
-         return {
-           tools: (0, xm.w)(dm)
-         };
-       case "anthropic":
-         return {
-           tools: dm.map((mm => ({
-             name: mm.name,
-             description: mm.description,
-             input_schema: mm.inputSchema
-           })))
- ... (23 more removed lines; see GitHub link above)
+     function Dm(mm, xm) {
+       for (let Qm = mm.length; Qm > 0; Qm--)
+         for (let am = mm.length - Qm; am >= 0; am--) {
+           const Xm = mm.slice(am, am + Qm),
+             nm = Xm[Qm - 1];
+           for (const mm of new Set([(0, Om.l)(nm), nm])) {
+             const Qm = xm.get([...Xm.slice(0, -1), mm].join(" "));
+             if (void 0 !== Qm) return Qm
+           }
```

#### 98. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18272-L18275` → after: `L1736-L1743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1736-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1736-L1743) · [Before (L18272-L18275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18272-L18275)

```diff
-   }
-   class Pm {
-     constructor(mm, Hm, Um) {
-       this.provider = mm, this.baseUrl = Hm, this.key = Um
+ 
+     function um(mm) {
+       var xm, Qm;
+       const {
+         items: am,
+         symbols: Xm
+       } = Vm(), Om = ym(mm);
+       return null !== (xm = null !== (Qm = Dm(Om, am)) && void 0 !== Qm ? Qm : Dm(Om, Xm)) && void 0 !== xm ? xm : null
```

#### 99. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18277-L18289` → after: `L1745-L1763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1745-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1745-L1763) · [Before (L18277-L18289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18277-L18289)

```diff
-     async check(mm) {
-       return (0, Am.u)(Am.o, mm, (async mm => {
-         var Hm;
-         const Um = await (0, Am.q)(this.provider, `${this.baseUrl}/models`, {
-           headers: this.headers()
-         }, mm);
-         return {
-           models: (null !== (Hm = (await Um.json()).data) && void 0 !== Hm ? Hm : []).map((mm => ({
-             id: mm.id,
-             name: mm.name
-           })))
-         }
-       }))
+   },
+   10607: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => Ym,
+       D: () => Fm,
+       e: () => cm,
+       g: () => Vm,
+       j: () => Xm,
+       n: () => ym,
+       p: () => Om,
+       t: () => Km,
+       w: () => gm,
+       x: () => nm
+     });
+     var am = Qm(10392);
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18291-L18333` → after: `L1765-L1767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1765-L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1765-L1767) · [Before (L18291-L18333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18291-L18333)

```diff
-     async ask(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       return (0, Am.u)(Am.k, Um.signal, (async dm => {
-         var Dm;
-         const Pm = await (0, Am.q)(this.provider, `${this.baseUrl}/chat/completions`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: mm,
-             messages: Hm,
-             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: Am.s,
-             stream: !0,
-             ...Bm("openai", Um)
-           })
-         }, dm);
-         let Lm = "",
- ... (27 more removed lines; see GitHub link above)
+ 
+     function Om(mm) {
+       return ("approved" === mm.status || "disabled" === mm.status) && null !== mm.rejectionReason
```

#### 101. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18335-L18341` → after: `L1769-L1771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1769-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1769-L1771) · [Before (L18335-L18341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18335-L18341)

```diff
-     headers() {
-       return "" === this.key ? {
-         "Content-Type": "application/json"
-       } : {
-         Authorization: `Bearer ${this.key}`,
-         "Content-Type": "application/json"
-       }
+ 
+     function nm(mm) {
+       return null !== mm.rejectionReason
```

#### 102. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18343-L18346` → after: `L1773-L1775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1773-L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1773-L1775) · [Before (L18343-L18346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18343-L18346)

```diff
-   }
-   class Lm {
-     constructor(mm) {
-       this.key = mm, this.chat = void 0, this.chat = new Pm("openrouter", Dm.w.openrouter.baseUrl, mm)
+ 
+     function gm(mm) {
+       return "disabled" === mm.status && !mm.disabledByDeveloper
```

#### 103. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18348-L18353` → after: `L1777-L1779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1777-L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1777-L1779) · [Before (L18348-L18353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18348-L18353)

```diff
-     async check(mm) {
-       return await (0, Am.u)(Am.o, mm, (async mm => (0, Am.q)("openrouter", `${Dm.w.openrouter.baseUrl}/key`, {
-         headers: {
-           Authorization: `Bearer ${this.key}`
-         }
-       }, mm))), this.chat.check(mm)
+ 
+     function Ym(mm) {
+       return "disabled" === mm.status && mm.disabledByDeveloper
```

#### 104. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18355-L18356` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1781-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1781-L1783) · [Before (L18355-L18356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18355-L18356)

```diff
-     ask(mm, Hm, Um) {
-       return this.chat.ask(mm, Hm, Um)
+ 
+     function cm(mm, xm) {
+       return xm ? Ym(mm) : gm(mm)
```

#### 105. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18358-L18361` → after: `L1785-L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1785-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1785-L1787) · [Before (L18358-L18361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18358-L18361)

```diff
-   }
-   class Fm {
-     constructor(mm) {
-       this.key = mm, this.baseUrl = Dm.w.anthropic.baseUrl
+ 
+     function Km(mm, xm) {
+       return "approved" === mm.status || cm(mm, xm) || xm && gm(mm)
```

#### 106. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18363-L18375` → after: `L1789-L1791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1789-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1789-L1791) · [Before (L18363-L18375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18363-L18375)

```diff
-     async check(mm) {
-       return (0, Am.u)(Am.o, mm, (async mm => {
-         var Hm;
-         const Um = await (0, Am.q)("anthropic", `${this.baseUrl}/models?limit=1000`, {
-           headers: this.headers()
-         }, mm);
-         return {
-           models: (null !== (Hm = (await Um.json()).data) && void 0 !== Hm ? Hm : []).map((mm => ({
-             id: mm.id,
-             name: mm.display_name
-           })))
-         }
-       }))
+ 
+     function ym(mm) {
+       return (0, am.h)(mm) || Km(mm, !0)
```

#### 107. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18377-L18435` → after: `L1793-L1806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1793-L1806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1793-L1806) · [Before (L18377-L18435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18377-L18435)

```diff
-     async ask(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const dm = Hm.filter((mm => "system" === mm.role)).map((mm => mm.content)).join("\n\n"),
-         Dm = (0, Am.i)(Hm).map((mm => ({
-           role: mm.role,
-           content: mm.content
-         })));
-       return (0, Am.u)(Am.k, Um.signal, (async Hm => {
-         var Pm;
-         const Lm = await (0, Am.q)("anthropic", `${this.baseUrl}/messages`, {
-           method: "POST",
-           headers: this.headers(),
-           body: JSON.stringify({
-             model: mm,
-             max_tokens: Am.s,
-             system: dm,
- ... (43 more removed lines; see GitHub link above)
+     const em = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ 
+     function Fm(mm) {
+       return [...mm].sort(((mm, xm) => {
+         const Qm = nm(mm) ? 0 : 1,
+           Xm = nm(xm) ? 0 : 1,
+           Om = (0, am.h)(mm) ? 0 : 1,
+           gm = (0, am.h)(xm) ? 0 : 1;
+         return Qm - Xm || em[mm.status] - em[xm.status] || Om - gm || (mm.sku < xm.sku ? -1 : mm.sku > xm.sku ? 1 : 0)
```

#### 108. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18438-L18444` → after: `L1809-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1809-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1809-L1817) · [Before (L18438-L18444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18438-L18444)

```diff
-     headers() {
-       return {
-         "x-api-key": this.key,
-         "anthropic-version": "2023-06-01",
-         "anthropic-dangerous-direct-browser-access": "true",
-         "Content-Type": "application/json"
-       }
+     const bm = Object.keys({
+       name: !0,
+       description: !0,
+       icon: !0,
+       price: !0
+     });
+ 
+     function Vm(mm, xm) {
+       return bm.filter((Qm => mm[Qm] !== xm[Qm]))
```

#### 109. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18446-L18449` → after: `L1819-L1845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1819-L1845) · [Before (L18446-L18449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18446-L18449)

```diff
-   }
-   class hm {
-     constructor(mm) {
-       this.key = mm, this.baseUrl = Dm.w.gemini.baseUrl
+   },
+   10378: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => Dm,
+       D: () => ym,
+       E: () => cm,
+       G: () => Ym,
+       H: () => km,
+       J: () => om,
+       K: () => Am,
+       L: () => bm,
+       d: () => Km,
+       g: () => Zm,
+       j: () => Pm,
+       k: () => Jm,
+       n: () => tm,
+ ... (11 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18451-L18466` → after: `L1847-L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1847-L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1847-L1848) · [Before (L18451-L18466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18451-L18466)

```diff
-     async check(mm) {
-       return (0, Am.u)(Am.o, mm, (async mm => {
-         var Hm;
-         const Um = await (0, Am.q)("gemini", `${this.baseUrl}/models?pageSize=1000`, {
-           headers: this.headers()
-         }, mm);
-         return {
-           models: (null !== (Hm = (await Um.json()).models) && void 0 !== Hm ? Hm : []).filter((mm => {
-             var Hm, Um;
-             return null === (Hm = null === (Um = mm.supportedGenerationMethods) || void 0 === Um ? void 0 : Um.includes("generateContent")) || void 0 === Hm || Hm
-           })).map((mm => ({
-             id: mm.name.replace(/^models\//, ""),
-             name: mm.displayName
-           })))
-         }
-       }))
+     async function cm(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/set-enabled", mm, xm)
```

#### 111. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18468-L18530` → after: `L1850-L1854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1850-L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1850-L1854) · [Before (L18468-L18530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18468-L18530)

```diff
-     async ask(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const dm = Hm.filter((mm => "system" === mm.role)).map((mm => ({
-           text: mm.content
-         }))),
-         Dm = (0, Am.i)(Hm).map((mm => ({
-           role: "assistant" === mm.role ? "model" : "user",
-           parts: [{
-             text: mm.content
-           }]
-         })));
-       return (0, Am.u)(Am.k, Um.signal, (async Hm => {
-         var Pm;
-         const Lm = await (0, Am.q)("gemini", `${this.baseUrl}/models/${encodeURIComponent(mm)}:streamGenerateContent?alt=sse`, {
-           method: "POST",
-           headers: this.headers(),
- ... (47 more removed lines; see GitHub link above)
+     async function Km(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/delete", mm, xm)
+     }
+     async function ym(mm, xm) {
+       return await Xm.b.makeSocialApiRequest("/social/creator-products/review", mm, xm)
```

#### 112. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18532` → after: `L1856-L1862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1856-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1856-L1862) · [Before (L18532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18532)

```diff
-     headers() {
+     async function em(mm, xm) {
+       const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/review-queue", mm, {
+         cursor: xm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Qm.outcome) throw new Error(`Creator product review queue answered ${Qm.outcome}`);
```

#### 113. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18534-L18535` → after: `L1864-L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1864-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1864-L1865) · [Before (L18534-L18535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18534-L18535)

```diff
-         "x-goog-api-key": this.key,
-         "Content-Type": "application/json"
+         items: Qm.items,
+         cursor: Qm.cursor
```

#### 114. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18538-L18551` → after: `L1868-L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1868-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1868-L1882) · [Before (L18538-L18551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18538-L18551)

```diff
-   }
- 
-   function bm(mm, Hm, Um) {
-     switch (mm) {
-       case "openrouter":
-         return new Lm(Hm);
-       case "anthropic":
-         return new Fm(Hm);
-       case "gemini":
-         return new hm(Hm);
-       case "openai":
-         return new Pm("openai", Dm.w.openai.baseUrl, Hm);
-       case "custom":
-         return new Pm("custom", null !== Um && void 0 !== Um ? Um : "", Hm)
+     async function Fm(mm, xm, Qm) {
+       const am = await Xm.b.makeSocialApiRequest("/social/creator-products/on-sale", mm, void 0 === Qm ? {
+         cursor: xm
+       } : {
+         cursor: xm,
+         schematicId: Qm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== am.outcome) throw new Error(`Creator products on sale answered ${am.outcome}`);
+       return {
+         items: am.items,
+         gamesWithMore: am.gamesWithMore,
+         cursor: am.cursor
+       }
```

#### 115. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18573-L18579` → after: `L1885-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1885-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1885-L1898) · [Before (L18573-L18579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18573-L18579)

```diff
-   function sm(mm) {
-     if ("custom" !== mm.provider) return !0;
-     try {
-       var Hm;
-       return new URL(null !== (Hm = mm.baseUrl) && void 0 !== Hm ? Hm : "").protocol.startsWith("http")
-     } catch {
-       return !1
+     function bm(mm) {
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Om.d)();
+       return (0, nm.f)((async () => {
+         const Qm = await Xm.b.makeSocialApiRequest("/social/creator-sales/summary", xm, {
+           schematicId: mm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Qm.outcome) throw new Error(`Creator sales summary answered ${Qm.outcome}`);
+         return Qm.summary
+       }), [xm, mm], !Qm, "Failed to load creator sales")
```

#### 116. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18581-L18587` → after: `L1900-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1900-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1900-L1919) · [Before (L18581-L18587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18581-L18587)

```diff
-   }
- 
-   function pm(mm) {
-     try {
-       return "undefined" === typeof window ? null : window[mm]
-     } catch (Hm) {
-       return console.warn(`AI Helper: no ${mm}`, Hm), null
+     async function Vm(mm, xm, Qm) {
+       const am = await Xm.b.makeSocialApiRequest("/social/creator-sales/members", mm, {
+         schematicId: xm,
+         sku: Qm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== am.outcome) throw new Error(`Creator membership members answered ${am.outcome}`);
+       return am.members
+     }
+     async function Dm(mm, xm, Qm, am) {
+       const Om = await Xm.b.makeSocialApiRequest("/social/creator-sales/of-sku", mm, {
+         schematicId: xm,
+         sku: Qm,
+         before: am
+       }, {
+ ... (4 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18589-L18594` → after: `L1921-L1923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1921-L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1921-L1923) · [Before (L18589-L18594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18589-L18594)

```diff
-   }
-   const Mm = new class {
-     constructor(mm, Hm) {
-       var Um;
-       this.session = mm, this.local = Hm, this.state = void 0, this.listeners = new Set, this.ownsRemembered = !1, this.lastUsedAt = 0, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), () => {
-         this.listeners.delete(mm)
+     async function um(mm, xm, Qm, am) {
+       const Om = await Xm.b.makeSocialApiRequest(xm, mm, Qm, {
+         retries: am
```

#### 118. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18596-L18602` → after: `L1925-L1926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1925-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1925-L1926) · [Before (L18596-L18602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18596-L18602)

```diff
-       for (const Am of [mm, Hm]) null !== Am && void 0 !== Am && Am.getItem(lm) && !this.read(Am) && Am.removeItem(lm);
-       const dm = this.read(mm),
-         xm = this.read(Hm);
-       this.state = null !== dm && void 0 !== dm && dm.remember ? null !== xm && void 0 !== xm && xm.remember ? xm : {
-         ...dm,
-         remember: !1
-       } : null !== (Um = null !== dm && void 0 !== dm ? dm : xm) && void 0 !== Um ? Um : Im, this.ownsRemembered = this.state.remember && null !== xm
+       if ("ok" !== Om.outcome) throw new Error(`${xm} answered ${Om.outcome}`);
+       return Om
```

#### 119. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18604-L18605` → after: `L1928-L1932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1928-L1932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1928-L1932) · [Before (L18604-L18605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18604-L18605)

```diff
-     nextUsedAt() {
-       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
+     async function Pm(mm, xm, Qm) {
+       return (await um(mm, "/social/creator-sales/of-game", {
+         schematicId: xm,
+         before: Qm
+       }, 2)).page
```

#### 120. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18607-L18614` → after: `L1934-L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1934-L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1934-L1937) · [Before (L18607-L18614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18607-L18614)

```diff
-     activeKey() {
-       const mm = this.state.selected,
-         Hm = mm ? this.state.keys.find((Hm => Hm.id === mm.keyId)) : void 0,
-         Um = null === Hm || void 0 === Hm ? void 0 : Hm.models.find((Hm => Hm.id === (null === mm || void 0 === mm ? void 0 : mm.modelId)));
-       return Hm && Um ? {
-         ...Hm,
-         model: Um
-       } : null
+     async function tm(mm, xm) {
+       return (await um(mm, "/social/creator-sales/counts", {
+         schematicIds: xm
+       }, 2)).games
```

#### 121. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18616-L18643` → after: `L1939-L1942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1939-L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1939-L1942) · [Before (L18616-L18643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18616-L18643)

```diff
-     addKey(mm, Hm, Um) {
-       var dm, xm, Am;
-       const Dm = this.state.keys.find((Hm => "custom" === Hm.provider && Hm.baseUrl === mm.baseUrl)),
-         Bm = "custom" !== mm.provider ? mm.provider : null !== (dm = null === Dm || void 0 === Dm ? void 0 : Dm.id) && void 0 !== dm ? dm : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
-         Pm = void 0 === Hm ? (0, am.b)(mm.models) : null !== (xm = mm.models.find((mm => mm.id === Hm))) && void 0 !== xm ? xm : mm.models[0],
-         Lm = this.state.keys.find((mm => mm.id === Bm)),
-         Fm = {
-           ...mm,
-           id: Bm,
-           usedAt: this.nextUsedAt(),
-           ...Pm ? {
-             usedModelId: Pm.id
-           } : {},
-           ...null !== Lm && void 0 !== Lm && Lm.name && !mm.name ? {
-             name: Lm.name
-           } : {}
- ... (12 more removed lines; see GitHub link above)
+     async function Jm(mm, xm) {
+       return (await um(mm, "/social/creator-products/live-players", {
+         schematicIds: xm
+       }, 0)).games
```

#### 122. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18645-L18659` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1944-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1944-L1958) · [Before (L18645-L18659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18645-L18659)

```diff
-     renameKey(mm, Hm) {
-       const Um = Hm.replace(/\s+/g, " ").trim().slice(0, km);
-       this.update({
-         keys: this.state.keys.map((Hm => {
-           if (Hm.id !== mm) return Hm;
-           const {
-             name: dm,
-             ...xm
-           } = Hm;
-           return "" === Um ? xm : {
-             ...xm,
-             name: Um
-           }
-         }))
-       })
+ 
+     function Am(mm, xm) {
+       const {
+         userContext: Qm,
+         isUserContextUpdating: am
+       } = (0, Om.d)();
+       return (0, nm.f)((async () => {
+         const xm = await Xm.b.makeSocialApiRequest("/social/creator-payout/progress", Qm, void 0 === mm ? {} : {
+           ownerDbId: mm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== xm.outcome) throw new Error(`Creator payout progress answered ${xm.outcome}`);
+         return xm.progress
+       }), [Qm, mm], xm && !am, "Failed to load creator payout progress")
```

#### 123. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18661-L18671` → after: `L1960-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1960-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1960-L1971) · [Before (L18661-L18671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18661-L18671)

```diff
-     select(mm) {
-       const Hm = this.nextUsedAt(),
-         Um = null === mm ? this.state.keys : this.state.keys.map((Um => Um.id === mm.keyId ? {
-           ...Um,
-           usedAt: Hm,
-           usedModelId: mm.modelId
-         } : Um));
-       this.update({
-         keys: Um,
-         selected: mm
-       })
+     async function Zm(mm, xm) {
+       const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/list", mm, {
+         schematicId: xm
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Qm.outcome) throw new Error(`Creator products answered ${Qm.outcome}`);
+       return {
+         schematicId: xm,
+         ownerDbId: Qm.ownerDbId,
+         products: Qm.products
+       }
```

#### 124. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18673-L18678` → after: `L1973-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1973-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1973-L1984) · [Before (L18673-L18678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18673-L18678)

```diff
-     refreshModels(mm, Hm, Um) {
-       const dm = this.state.keys.find((Hm => Hm.id === mm));
-       if (!dm || Um && (dm.key !== Um.key || dm.baseUrl !== Um.baseUrl)) return !1;
-       const xm = [...Hm.map((mm => {
-           const Hm = dm.models.find((Hm => Hm.id === mm.id));
-           return {
+ 
+     function km(mm) {
+       const {
+         userContext: xm,
+         isUserContextUpdating: Qm
+       } = (0, Om.d)(), [Xm, Ym] = (0, nm.g)((async () => await Zm(xm, mm)), [xm, mm], !Qm, "Failed to load creator products", {
+         keepOnReload: xm => xm.schematicId === mm
+       });
+       return {
+         state: Xm,
+         onProduct: (0, am.useCallback)((mm => {
+           Ym((xm => ({
```

#### 125. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18680-L18700` → after: `L1986-L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1986-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L1986-L1998) · [Before (L18680-L18700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18680-L18700)

```diff
-             ...!1 === (null === Hm || void 0 === Hm ? void 0 : Hm.nativeTools) ? {
-               nativeTools: !1
-             } : {},
-             ...null !== Hm && void 0 !== Hm && Hm.typed ? {
-               typed: !0
-             } : {}
-           }
-         })), ...dm.models.filter((mm => mm.typed && !Hm.some((Hm => Hm.id === mm.id))))],
-         Am = this.state.selected,
-         Dm = (null === Am || void 0 === Am ? void 0 : Am.keyId) === mm && !xm.some((mm => mm.id === Am.modelId)),
-         Bm = (0, am.b)(xm);
-       return this.update({
-         keys: this.state.keys.map((Hm => Hm.id === mm ? {
-           ...Hm,
-           models: xm
-         } : Hm)),
- ... (5 more removed lines; see GitHub link above)
+             products: (0, gm.f)(xm.products, mm)
+           })))
+         }), [Ym]),
+         onDeleted: (0, am.useCallback)((mm => {
+           Ym((xm => {
+             const Qm = xm.products.filter((xm => xm.sku !== mm.sku));
+             return {
+               ...xm,
+               products: Qm
+             }
+           }))
+         }), [Ym])
+       }
```

#### 126. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18702-L18710` → after: `L2000-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2000-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2000-L2017) · [Before (L18702-L18710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18702-L18710)

```diff
-     stopNativeTools(mm, Hm) {
-       this.update({
-         keys: this.state.keys.map((Um => {
-           if (Um.id !== mm) return Um;
-           const dm = Um.models.map((mm => mm.id === Hm ? {
-             ...mm,
-             nativeTools: !1
-           } : mm));
-           return {
+ 
+     function om(mm, xm) {
+       const {
+         userContext: Qm,
+         isUserContextUpdating: Ym
+       } = (0, Om.d)(), [cm, Km] = (0, nm.g)((async () => await async function(mm, xm) {
+         const Qm = await Xm.b.makeSocialApiRequest("/social/creator-products/games", mm, void 0 === xm ? {} : {
+           ownerDbId: xm
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Qm.outcome) throw new Error(`Creator product games answered ${Qm.outcome}`);
+         return Qm.games
+       }(Qm, mm)), [Qm, mm], xm && !Ym, "Failed to load creator products");
+       return {
+         state: cm,
+ ... (2 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18712-L18739` → after: `L2019-L2021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2019-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2019-L2021) · [Before (L18712-L18739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18712-L18739)

```diff
-             models: dm
-           }
-         }))
-       })
-     }
-     removeKey(mm) {
-       var Hm;
-       const Um = this.state,
-         dm = Um.keys.findIndex((Hm => Hm.id === mm)),
-         xm = Um.keys[dm];
-       if (!xm) return () => {};
-       const Am = Um.keys.filter((Hm => Hm.id !== mm)),
-         Dm = (null === (Hm = Um.selected) || void 0 === Hm ? void 0 : Hm.keyId) === mm ? null : Um.selected;
-       return this.update({
-         keys: Am,
-         selected: Dm,
- ... (12 more removed lines; see GitHub link above)
+             products: (0, gm.f)(xm.products, mm)
+           }))))
+         }), [Km])
```

#### 128. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18742-L18751` → after: `L2024-L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2024-L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2024-L2038) · [Before (L18742-L18751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18742-L18751)

```diff
-     removeAll() {
-       this.update(Im), this.local && null !== this.local.getItem(lm) && (this.local.setItem(lm, JSON.stringify(Im)), this.local.removeItem(lm))
-     }
-     setRemember(mm) {
-       var Hm;
-       const Um = mm && !this.ownsRemembered ? this.read(this.local) : null,
-         dm = (null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.keys) && void 0 !== Hm ? Hm : []).filter((mm => this.state.keys.every((Hm => !Nm(Hm, mm)))));
-       this.update({
-         remember: mm,
-         keys: [...dm, ...this.state.keys]
+   },
+   10653: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(1469);
+ 
+     function Xm(mm, xm) {
+       const Qm = new Date(xm).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, am.f)(mm, "creatorPayout:salesTitle", xm, {
+         day: "numeric",
+         month: "short",
+         year: Qm,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 129. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18754-L18780` → after: `L2041-L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2041-L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2041-L2044) · [Before (L18754-L18780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18754-L18780)

```diff
-     otherTabChanged(mm) {
-       var Hm;
-       if (!this.state.remember) return;
-       const Um = mm ? this.parse(mm) : null;
-       Um ? (this.state = Um, this.ownsRemembered = Um.remember) : (this.ownsRemembered = !1, this.state = {
-         ...this.state,
-         remember: !1
-       }), null === (Hm = this.session) || void 0 === Hm || Hm.setItem(lm, JSON.stringify(this.state)), this.notify()
-     }
-     notify() {
-       for (const mm of this.listeners) mm()
-     }
-     update(mm) {
-       var Hm;
-       this.state = {
-         ...this.state,
- ... (11 more removed lines; see GitHub link above)
+   },
+   10626: (mm, xm, Qm) => {
+     function am(mm, xm, Qm, am) {
+       return Qm && am ? mm("creatorPayout:buyerYou") : null !== xm && void 0 !== xm ? xm : mm("creatorPayout:buyerDeleted")
```

#### 130. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18782-L18784` → after: `L2046-L2068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2046-L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2046-L2068) · [Before (L18782-L18784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18782-L18784)

```diff
-     read(mm) {
-       const Hm = null === mm || void 0 === mm ? void 0 : mm.getItem(lm);
-       return Hm ? this.parse(Hm) : null
+     Qm.d(xm, {
+       b: () => am
+     })
+   },
+   8555: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(54);
+     let Xm = null;
+ 
+     function Om() {
+       const [mm, xm] = (0, am.useState)(null);
+       return (0, am.useEffect)((() => {
+         let mm = !1;
+         return Xm ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(39), Qm.e(180)]).then((() => Qm(43434))), Xm.then((Qm => {
+ ... (7 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18786-L18794` → after: `L2070-L2078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2070-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2070-L2078) · [Before (L18786-L18794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18786-L18794)

```diff
-     parse(mm) {
-       try {
-         const Hm = {
-           ...Im,
-           ...JSON.parse(mm)
-         };
-         return Array.isArray(Hm.keys) && Hm.keys.every(sm) ? Hm : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
-       } catch (Hm) {
-         return console.warn("AI Helper: saved keys couldn't be read", Hm instanceof Error ? Hm.name : "error"), null
+   },
+   10431: (mm, xm, Qm) => {
+     function am(mm) {
+       let xm = Om[mm];
+       const Qm = mm.split(" ");
+       if (Qm.splice(Qm.length - 2, 2), Qm.length > 0) {
+         const mm = Qm.join(" "),
+           am = Xm[mm];
+         am && (xm = am)
```

#### 132. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18797-L18819` → after: `L2082-L2102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2082-L2102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2082-L2102) · [Before (L18797-L18819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18797-L18819)

```diff
-   }(pm("sessionStorage"), pm("localStorage"));
- 
-   function Km() {
-     const mm = function() {
-         const [mm, Hm] = (0, dm.useState)(Mm.getState);
-         return (0, dm.useEffect)((() => (Hm(Mm.getState()), Mm.subscribe((() => {
-           Hm(Mm.getState())
-         })))), []), mm
-       }(),
-       Hm = Mm.activeKey();
-     return {
-       ...mm,
-       active: Hm,
-       isSelected: Um => {
-         return (dm = Hm ? mm.selected : null) === (xm = Um) || null !== dm && null !== xm && dm.keyId === xm.keyId && dm.modelId === xm.modelId;
-         var dm, xm
- ... (7 more removed lines; see GitHub link above)
+     Qm.d(xm, {
+       e: () => Om,
+       f: () => am
+     });
+     const Xm = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+ ... (5 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18821-L18822` → after: `L2104-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2104-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2104-L2109) · [Before (L18821-L18822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18821-L18822)

```diff
-       setRemember: mm => {
-         Mm.setRemember(mm)
+       Om = {
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
```

#### 134. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18824-L18872` → after: `L2111-L2272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2111-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2111-L2272) · [Before (L18824-L18872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18824-L18872)

```diff
-     }
-   }
-   async function Qm(mm, Hm) {
-     var Um;
-     let {
-       provider: dm,
-       key: xm,
-       baseUrl: Dm,
-       modelName: Bm
-     } = mm;
-     const Pm = null !== (Um = null === Bm || void 0 === Bm ? void 0 : Bm.trim()) && void 0 !== Um ? Um : "";
-     let Lm = [];
-     try {
-       Lm = (await bm(dm, xm, Dm).check(Hm)).models
-     } catch (Fm) {
-       if (!("custom" === dm && Fm instanceof Am.d && ("failed" === Fm.problem || "noModel" === Fm.problem))) throw Fm
- ... (33 more removed lines; see GitHub link above)
+   },
+   10594: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+ ... (146 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18890-L18902` → after: `L2275-L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2275-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2275-L2290) · [Before (L18890-L18902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18890-L18902)

```diff
-     var Lm, Fm, hm
-   }
- }, 10302: (mm, Hm, Um) => {
-   Um.d(Hm, {
-     d: () => hm,
-     e: () => Dm,
-     g: () => Bm
-   });
-   Um(10300);
-   var dm = Um(50),
-     xm = Um(8523),
-     Am = Um(1361);
-   const Dm = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+   },
+   10417: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Dm,
+       c: () => um,
+       g: () => bm,
+       h: () => ym,
+       k: () => em
+     });
+     var am = Qm(10422),
+       Xm = Qm(10439),
+       Om = Qm(10431),
+       nm = Qm(123);
+     const gm = new Set(["Air", "Unloaded", "temp"]),
+       Ym = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       cm = new Set(am.f);
```

#### 136. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18904-L18906` → after: `L2292-L2295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2292-L2295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2292-L2295) · [Before (L18904-L18906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18904-L18906)

```diff
-   function Bm(mm, Hm) {
-     return mm === Hm ? mm : `${mm} (${Hm})`
-   }
+     function Km(mm) {
+       var xm;
+       return !gm.has(mm) && !Ym.test(mm) && (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.name) === mm
+     }
```

#### 137. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18908-L18920` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2297-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2297-L2298) · [Before (L18908-L18920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18908-L18920)

```diff
-   function Pm(mm) {
-     const Hm = [];
-     let Um = 0;
-     for (const dm of mm.matchAll(Dm)) {
-       dm.index > Um && Hm.push(mm.slice(Um, dm.index));
-       const [, xm, Dm, Pm, Lm, Fm, hm] = dm;
-       void 0 !== xm ? Hm.push(Bm(xm, Dm)) : void 0 !== Pm || void 0 !== Lm ? Hm.push((0, Am.jsx)("strong", {
-         children: null !== Pm && void 0 !== Pm ? Pm : Lm
-       }, dm.index)) : void 0 !== Fm ? Hm.push((0, Am.jsx)("em", {
-         children: Fm
-       }, dm.index)) : Hm.push((0, Am.jsx)("code", {
-         children: hm
-       }, dm.index)), Um = dm.index + dm[0].length
+     function ym(mm) {
+       return cm.has(mm)
```

#### 138. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18925-L18936` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2301-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2301-L2304) · [Before (L18925-L18936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18925-L18936)

```diff
-   function Lm(mm, Hm) {
-     let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-     const dm = mm.map(((mm, Hm) => (0, Am.jsxs)("li", {
-       children: [Pm(mm.text), mm.children.length > 0 && Lm(mm.children, !1)]
-     }, Hm)));
-     return Hm ? (0, Am.jsx)("ol", {
-       start: Um,
-       children: dm
-     }) : (0, Am.jsx)("ul", {
-       children: dm
-     })
-   }
+     function em(mm) {
+       return Km(mm) || ym(mm)
+     }
+     const Fm = ["SuperGem", "MemberCore"];
```

#### 139. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18938-L18985` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2306-L2307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2306-L2307) · [Before (L18938-L18985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18938-L18985)

```diff
-   function Fm(mm, Hm) {
-     switch (mm.kind) {
-       case "heading":
-         return mm.level <= 2 ? (0, Am.jsx)("h3", {
-           children: Pm(mm.text)
-         }, Hm) : (0, Am.jsx)("h4", {
-           children: Pm(mm.text)
-         }, Hm);
-       case "paragraph":
-         return (0, Am.jsx)("p", {
-           children: Pm(mm.text)
-         }, Hm);
-       case "list":
-         return (0, Am.jsx)(dm.Fragment, {
-           children: Lm(mm.items, mm.ordered)
-         }, Hm);
- ... (32 more removed lines; see GitHub link above)
+     function bm(mm) {
+       return Fm.includes(mm)
```

#### 140. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18987` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2309) · [Before (L18987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18987)

```diff
-   }
+     let Vm = null;
```

#### 141. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L18989-L19021` → after: `L2311-L2313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2311-L2313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2311-L2313) · [Before (L18989-L19021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L18989-L19021)

```diff
-   function hm(mm) {
-     let {
-       markdown: Hm
-     } = mm, Um = 0;
-     return (0, Am.jsx)("div", {
-       className: "StudioAiAnswerText",
-       children: (0, xm.G)(Hm).map(((mm, Hm) => {
-         if ("list" !== mm.kind || !mm.ordered) return Um = 0, Fm(mm, Hm);
-         const xm = Um + 1;
-         return Um += mm.items.length, (0, Am.jsx)(dm.Fragment, {
-           children: Lm(mm.items, !0, xm)
-         }, Hm)
-       }))
-     })
-   }
- }, 8601: (mm, Hm, Um) => {
- ... (17 more removed lines; see GitHub link above)
+     function Dm() {
+       return null === Vm && (Xm.e.finish(), Vm = Object.keys(Xm.f).filter(Km).sort(((mm, xm) => Number(void 0 === Xm.f[mm].type) - Number(void 0 === Xm.f[xm].type)))), Vm
+     }
```

#### 142. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L19023-L19025` → after: `L2315-L2336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2315-L2336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2315-L2336) · [Before (L19023-L19025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L19023-L19025)

```diff
-   function Bm(mm, Hm) {
-     return `${mm.url}${encodeURIComponent(Hm.toWellFormed())}`
-   }
+     function um(mm) {
+       var xm, Qm;
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
+     }
+   },
+   10392: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => bm,
+       C: () => Om,
+       c: () => Fm,
+       d: () => Vm,
+       h: () => em,
+       l: () => gm,
+       m: () => ym,
+       q: () => cm,
+       s: () => Km,
+ ... (6 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L19027-L19034` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2338-L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2338-L2339) · [Before (L19027-L19034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L19027-L19034)

```diff
-   function Pm(mm) {
-     const Hm = Bm(xm, mm);
-     return Hm.length <= 3e4 ? {
-       url: Hm,
-       sendsPrompt: !0
-     } : {
-       url: new URL(xm.url).origin,
-       sendsPrompt: !1
+     function Om(mm) {
+       return "string" === typeof mm && Xm.test(mm)
```

#### 144. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L19036-L19040` → after: `L2341-L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2341-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2341-L2358) · [Before (L19036-L19040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L19036-L19040)

```diff
-   }
- }, 8607: (mm, Hm, Um) => {
-   function dm(mm) {
-     return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
-   }
+     const nm = 40,
+       gm = 200,
+       Ym = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       cm = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L19042-L19062` → after: `L2360-L2362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2360-L2362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2360-L2362) · [Before (L19042-L19062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L19042-L19062)

```diff
-   function xm(mm) {
-     return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
-   }
-   Um.d(Hm, {
-     d: () => xm,
-     h: () => dm
-   })
- }, 55676: (mm, Hm, Um) => {
-   Um.d(Hm, {
-     b: () => Fm,
-     f: () => Bm,
-     j: () => xm,
-     l: () => dm,
-     m: () => Lm
-   });
-   const dm = 10,
- ... (5 more removed lines; see GitHub link above)
+     function em(mm) {
+       return void 0 !== mm.draft && null !== mm.draft && "rejected" !== mm.status
+     }
```

#### 146. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L19064-L19066` → after: `L2364-L2385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2364-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/129.js#L2364-L2385) · [Before (L19064-L19066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/129.js#L19064-L19066)

```diff
-   function Lm(mm) {
-     var Hm, Um, dm, xm, Lm, Fm, hm;
-     return mm.messages.length > Dm || mm.messages.some((mm => mm.content.length > Bm)) || (null !== (Hm = null === (Um = mm.toolsJson) || void 0 === Um ? void 0 : Um.length) && void 0 !== Hm ? Hm : 0) > Pm || (null !== (dm = null === (xm = mm.request) || void 0 === xm ? void 0 :  … [truncated]
+     function Fm(mm) {
+       return void 0 === mm.live || null === mm.live
+     }
+     const bm = 50,
+       Vm = 50
+   },
+   10422: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       f: () => Xm
+     });
+     const am = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10575: (mm, xm, Qm) => {
+     Qm.d(xm, {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130, 150];
+ export const ids = [130, 714];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   14025: (mm, Hm, Um) => {
+   55420: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L6)

```diff
-       d: () => pm
+       e: () => Fm,
+       f: () => em,
+       i: () => ym,
+       l: () => cm,
+       m: () => nm,
+       q: () => Km,
+       u: () => gm
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L8-L240` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L14-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L14-L24) · [Before (L8-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L8-L240)

```diff
-     var dm = Um(1544),
-       xm = Um(1314),
-       Am = Um(1319),
-       Dm = Um.n(Am),
-       Bm = Um(50),
-       Pm = Um(1988),
-       Lm = Um(5682),
-       Fm = Um(1471),
-       hm = Um(3431),
-       bm = Um(1957),
-       am = Um(3420),
-       km = Um(5346),
-       Rm = Um(5755),
-       lm = Um(1376),
-       Im = Um(1361);
-     const Nm = 15e3,
- ... (217 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(55384),
+       Om = Qm(55395);
+     const nm = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Xm.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (mm => {
+           this.setStatus(mm)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = mm => (this.listeners.add(mm), () => {
+           this.listeners.delete(mm)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L242-L243` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L26-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L26-L34) · [Before (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L242-L243)

```diff
-       })
-     }
+       }
+       setStatus(mm) {
+         this.status = mm;
+         for (const xm of this.listeners) xm()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L245-L290` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L36-L40) · [Before (L245-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L245-L290)

```diff
-     function Mm(mm) {
-       let {
-         event: Hm,
-         progress: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Fm.I)(), xm = null !== Um && Hm.prizeGoals.some(((mm, Hm) => Um[Hm] >= mm.target));
-       let Am = 1 === Hm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return xm && (Am = "gameEvents:prizeEarned"), (0, Im.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, Im.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: dm(Am)
-         }), (0, Im.jsx)("div", {
-           className: "GameEventPanelGoalRow",
- ... (30 more removed lines; see GitHub link above)
+     function gm() {
+       const [mm, xm] = (0, am.useState)(nm.getStatus);
+       return (0, am.useEffect)((() => (xm(nm.getStatus()), nm.subscribe((() => {
+         xm(nm.getStatus())
+       })))), []), mm
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L331-L426` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L43-L45) · [Before (L331-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L331-L426)

```diff
-     function Tm(mm) {
-       let {
-         gameNameWithVariation: Hm
-       } = mm;
-       const Um = (0, Zm.E)(Hm),
-         [dm, xm] = (0, Im.useState)(null);
-       if ((0, Im.useEffect)((() => {
-           if (!Um) return;
-           let mm = !0;
-           return Promise.all([(0, Cm.h)(Um), (0, om.g)()]).then((Hm => {
-             let [Um] = Hm;
-             mm && xm(Um)
-           })).catch((mm => {
-             console.error(`Failed to load the page copy for ${Um.name}`, mm)
-           })), () => {
-             mm = !1
- ... (80 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       const Qm = (0, Om.P)(mm.resetsAt, xm);
+       return null === Qm ? "" : ` ${Qm}.`
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L490-L505` → after: `L48-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L48-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L48-L60) · [Before (L490-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L490-L505)

```diff
-     function gm() {
-       const mm = [...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sm].sort(((mm, Hm) => mm.mmr - Hm.mmr)),
-         Hm = [];
-       for (let Am = 0; Am < mm.length; Am++) {
-         var Um, dm, xm;
-         const Dm = null !== (Um = mm[Am].divisions) && void 0 !== Um ? Um : 1,
-           Bm = mm[Am].mmr,
-           Pm = null !== (dm = null === (xm = mm[Am + 1]) || void 0 === xm ? void 0 : xm.mmr) && void 0 !== dm ? dm : 1 / 0;
-         for (let Um = 0; Um < Dm; Um++) Hm.push({
-           name: 1 === Dm ? mm[Am].name : `${mm[Am].name} ${rm[Um]}`,
-           shorthand: 1 === Dm ? "" : rm[Um],
-           color: mm[Am].color,
-           icon: mm[Am].icon,
-           min: 1 === Dm ? Bm : Math.round(Bm + (Pm - Bm) * Um / Dm),
-           max: 1 === Dm ? Pm : Math.round(Bm + (Pm - Bm) * (Um + 1) / Dm)
-         })
+     function cm(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (mm.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,Om.g)((null!==(xm=mm.availableFrom)&&void 0!==xm?xm:Qm)-Qm)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Ym(mm,Qm)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 9. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L510-L519` → after: `L64-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L64-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L64-L76) · [Before (L510-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L510-L519)

```diff
-     function ym() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gm();
-       const Hm = [];
-       for (const Um of mm) {
-         const mm = "" === Um.shorthand ? Um.name : Um.name.slice(0, -(Um.shorthand.length + 1)),
-           dm = Hm[Hm.length - 1];
-         (null === dm || void 0 === dm ? void 0 : dm.name) === mm ? dm.tiers.push(Um) : Hm.push({
-           name: mm,
-           tiers: [Um]
-         })
+     function Km(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (mm.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (xm = mm.availableFrom) && void 0 !== xm ? xm : 0) > Qm;
+         case "noUsageLeft":
+           return mm.resetsAt > Qm;
+         case "ok":
+         case "unavailable":
+           return !1
```

#### 10. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L595-L602` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L81) · [Before (L595-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L595-L602)

```diff
-       let {
-         icon: Hm
-       } = mm;
-       return Object.hasOwn(FH, Hm) ? (0, um.jsx)(lH, {
-         icon: Hm
-       }, Hm) : (0, um.jsx)(IH, {
-         url: LH[Hm]
-       })
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Ym(mm,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 11. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L606-L632` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L85) · [Before (L606-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L606-L632)

```diff
-       let {
-         icon: Hm
-       } = mm;
-       const [Um, dm] = (0, Im.useState)(null), [xm, Am] = (0, Im.useState)(!1);
-       return (0, Im.useEffect)((() => {
-         let mm = !0;
-         return function(mm) {
-           let Hm = aH.get(mm);
-           return void 0 === Hm && (Hm = (0, Ym.c)().then((Hm => {
-             let {
-               drawBlockIcon: Um
-             } = Hm;
-             return Um(mm, hH, bH, (() => FH[mm]))
-           })).then((mm => mm.toDataURL())), aH.set(mm, Hm), Hm.catch((() => {
-             aH.delete(mm)
-           }))), Hm
- ... (11 more removed lines; see GitHub link above)
+       return "guest" === (null === mm || void 0 === mm ? void 0 : mm.availability) ? "Log in to use Bot.xd." : null
```

#### 12. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L636-L648` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L89-L91) · [Before (L636-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L636-L648)

```diff
-       let {
-         url: Hm,
-         smooth: Um = !1
-       } = mm;
-       return (0, um.jsx)("span", {
-         className: Rm()("RankedTierIcon", {
-           RankedTierIconSmooth: Um
-         }),
-         style: void 0 === Hm ? void 0 : {
-           backgroundImage: `url("${Hm}")`
-         },
-         "aria-hidden": "true"
-       })
+       var xm, Qm;
+       const am = null === mm ? "" : null !== (xm = cm(mm)) && void 0 !== xm ? xm : "ok" === mm.availability ? (0, Om.B)(mm) : "";
+       return null !== (Qm = em(mm)) && void 0 !== Qm ? Qm : `Bloxd's own AI. ${am}`.trim()
```

#### 13. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L652-L665` → after: `L151-L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L151-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L151-L157) · [Before (L652-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L652-L665)

```diff
-       let {
-         name: Hm,
-         color: Um
-       } = mm;
-       const dm = Hm === kH;
-       return (0, um.jsx)("span", {
-         className: Rm()("RankedTierName", {
-           RankedTierNameTop: dm
-         }),
-         style: dm ? void 0 : {
-           color: (0, wm.e)(Um)
-         },
-         children: Hm
-       })
+       return mm > 36e5
+     }
+ 
+     function nm(mm, xm) {
+       var Qm;
+       const am = null === (Qm = mm.headers.get(xm)) || void 0 === Qm ? void 0 : Qm.trim();
+       return void 0 !== am && /^\d+$/.test(am) ? Number(am) : null
```

#### 14. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L671-L675` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L161-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L161-L163) · [Before (L671-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L671-L675)

```diff
-       let {
-         min: Hm,
-         max: Um
-       } = mm;
-       return Um === 1 / 0 ? `${Hm}+` : `${Hm}\u2013${Um-1}`
+       var xm;
+       const Qm = null !== (xm = nm(mm, "retry-after")) && void 0 !== xm ? xm : nm(mm, "ratelimit-reset");
+       return null === Qm ? null : 1e3 * Qm
```

#### 15. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L678-L733` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L166-L167) · [Before (L678-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L678-L733)

```diff
-     function KH() {
-       const {
-         t: mm
-       } = (0, Lm.I)();
-       return (0, um.jsxs)(um.Fragment, {
-         children: [(0, um.jsx)(pH.b, {
-           children: mm("homePage:rankGuide")
-         }), (0, um.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, um.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, um.jsx)("thead", {
-               children: (0, um.jsxs)("tr", {
-                 children: [(0, um.jsx)("th", {
-                   scope: "col",
-                   children: mm("homePage:rankGuideRank")
- ... (40 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       return `${function(mm){var xm;if("string"===typeof mm)return mm;if(429!==mm.status)return`http-${mm.status}`;if(Om(null!==(xm=gm(mm))&&void 0!==xm?xm:0))return"yearly-limit";const Qm=nm(mm,"retry-after");return null===Qm?"busy":`busy-ra${Qm}`}(xm)}__${mm.replace(/[^A-Za-z0- … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L735` → after: `L169-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L169-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L169-L189) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L735)

```diff
-     let QH = !1;
+     new class {
+       constructor(mm) {
+         this.loadReporter = mm, this.reportedCodes = new Set
+       }
+       report(mm, xm) {
+         const Qm = Ym(mm, xm);
+         "undefined" === typeof window || this.reportedCodes.has(Qm) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Qm), this.loadReporter().then((xm => {
+           let {
+             reportCappedWasmFailure: am
+           } = xm;
+           am("ai_helper_failed", `World Code AI: ${mm} failed`, Qm)
+         })).catch((mm => {
+           console.error("World Code AI: couldn't report a failure", mm)
+         })))
+       }
+     }((() => Qm.e(306).then((() => Qm(41923)))));
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L737-L745` → after: `L191-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L191-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L191-L201) · [Before (L737-L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L737-L745)

```diff
-     function qH() {
-       if (QH) return;
-       QH = !0;
-       sH.NotificationProvider.showCustomPopup({
-         body: (0, um.jsx)(KH, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
-         QH = !1
-       }))
+     function bm(mm) {
+       var xm;
+       return {
+         format: null !== (xm = mm.callFormat) && void 0 !== xm ? xm : "simple",
+         nativeTools: !0 === mm.nativeTools
+       }
+     }
+     class Vm extends Error {
+       constructor(mm, xm) {
+         super(`World Code AI ${mm}`), this.reason = mm, this.why = xm
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L750` → after: `L205-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L205-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L205-L219) · [Before (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L750)

```diff
-       return `rankedStandingLines:${mm}`
+       switch (mm) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L754-L756` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L223-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L223-L228) · [Before (L754-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L754-L756)

```diff
-       try {
-         localStorage.setItem(vH(mm), String(Hm))
-       } catch {}
+       var Qm, am, Xm, Om, nm;
+       const gm = mm[null !== (Qm = xm.index) && void 0 !== Qm ? Qm : 0] ??= {
+         name: "",
+         args: ""
+       };
+       gm.name += null !== (am = null === (Xm = xm.function) || void 0 === Xm ? void 0 : Xm.name) && void 0 !== am ? am : "", gm.args += null !== (Om = null === (nm = xm.function) || void 0 === nm ? void 0 : nm.arguments) && void 0 !== Om ? Om : ""
```

#### 20. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L760-L770` → after: `L232-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L232-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L232-L244) · [Before (L760-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L760-L770)

```diff
-       var Hm;
-       let {
-         standing: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, Lm.I)(), xm = cH.find((mm => {
-         let {
-           name: Hm
-         } = mm;
-         return Hm === Um.tierName
+       return "mcp" === mm ? "simple" : mm
+     }
+ 
+     function tm(mm, xm, Qm, am) {
+       let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return Jm(mm, xm, Qm, Pm(am), Xm).answer
+     }
+ 
+     function Jm(mm, xm, Qm, Xm, Om) {
+       let nm = !1;
+       const gm = Qm.flatMap((mm => {
+         const xm = (0, em.l)(mm.name, mm.args);
+         return nm ||= null === xm && (0, em.t)(mm.name), null === xm ? [] : [(0, Fm.n)((0, am.b)(Xm), xm.name, xm.args)]
```

#### 21. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L772-L791` → after: `L246-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L246-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L246-L327) · [Before (L772-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L772-L791)

```diff
-       return (0, um.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, um.jsx)(Gm.d, {
-           name: "pc" === Um.inputClass ? "desktop" : "mobile-screen-button",
-           className: "RankedStandingDevice"
-         }), (0, um.jsx)("span", {
-           className: "RankedStandingDeviceName",
-           children: "pc" === Um.inputClass ? dm("homePage:rankedOnPc") : dm("homePage:rankedOnPhone")
-         }), xm && (0, um.jsx)(RH, {
-           icon: xm.icon
-         }), null !== Um.tierName && null !== Um.tierColor ? (0, um.jsx)(NH, {
-           name: Um.tierName,
-           color: Um.tierColor
-         }) : (0, um.jsx)("span", {
-           children: dm("homePage:rankedUnranked")
-         }), (0, um.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       let Ym = !1;
+       return 0 !== gm.length || 0 !== (0, em.m)(mm, Xm).length || mm.includes("```") || (gm.push(...Om ? [] : (0, em.e)(xm, Xm, cm.q)), Ym = gm.length > 0), {
+         answer: [mm, ...gm].join("\n\n").trim(),
+         hasCallsFromReasoning: Ym,
+         hasUnreadableEdit: nm
+       }
+     }
+     async function Am(mm, xm) {
+       const Qm = mm.getReader(),
+         am = new TextDecoder;
+       let Xm = "";
+       for (;;) {
+         const {
+           done: mm,
+           value: Om
+         } = await Qm.read();
+ ... (66 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L796` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L332-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L332-L335) · [Before (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L796)

```diff
-         gameNameWithVariation: Hm
+         words: xm,
+         isCutShort: Qm,
+         hasUnreadableEdit: am,
+         leavesCodeSame: Xm
```

#### 23. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L798-L849` → after: `L337-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L337-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L337-L371) · [Before (L798-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L798-L849)

```diff
-       const {
-         t: Um
-       } = (0, Lm.I)(), {
-         userContext: dm,
-         isUserContextUpdating: xm
-       } = (0, Km.e)(), Am = (0, Em.xb)(Hm), Dm = (0, Em.Db)(Hm) === Vm && function(mm) {
-         return Wm.includes(mm)
-       }(Am), [Bm, Pm] = (0, Im.useState)(null), Fm = `${dm.getPlayerName()}|${Hm}`;
-       (0, Im.useEffect)((() => {
-         let mm = !0;
-         return Dm && !xm && async function(mm, Hm) {
-           try {
-             const Um = await (0, fm.postJsonWithMetricsCookiesAndJsonResponse)(`${Om.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
-               variation: Hm
-             }, {
-               retries: 1
- ... (36 more removed lines; see GitHub link above)
+       return !Qm && (!0 === am || Xm || Gm(xm) && !xm.includes("?"))
+     }
+   },
+   55377: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Km
+     });
+     var am = Qm(55391),
+       Xm = Qm(55384);
+     const Om = 15e3,
+       nm = am.c;
+     let gm = [],
+       Ym = 0,
+       cm = null;
+ 
+     function Km() {
+ ... (19 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L851-L863` → after: `L373-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L373-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L373-L394) · [Before (L851-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L851-L863)

```diff
-       }
-       return 0 === hm.length ? null : (0, um.jsxs)("button", {
-         ref: bm,
-         type: "button",
-         className: "RankedStandings",
-         "aria-haspopup": "dialog",
-         onClick: qH,
-         children: [(0, um.jsx)("span", {
-           className: "RankedStandingsLabel",
-           children: Um("homePage:rankGuide")
-         }), hm.map((mm => (0, um.jsx)(tH, {
-           standing: mm
-         }, mm.inputClass)))]
+       } catch {}
+     }
+   },
+   55384: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ServerBotStatusRequest: () => Om,
+       postToGameServer: () => Xm
+     });
+     var am = Qm(23);
+     async function Xm(mm, xm, am) {
+       const [{
+         clientSideServerUrls: Xm
+       }, {
+         postJsonWithMetricsCookiesAndJsonResponse: Om
+       }, {
+         gameBridge: nm
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L866-L891` → after: `L397-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L397-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L397-L472) · [Before (L866-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L866-L891)

```diff
-     var ZH = Um(7897),
-       CH = Um(92),
-       nH = Um(1988),
-       oH = Um(7834),
-       zH = Um(2242),
-       JH = Um(2008),
-       uH = Um(1997),
-       TH = Um(2136),
-       eH = Um(1327),
-       SH = Um(3230),
-       rH = Um(3420),
-       gH = Um(785),
-       yH = Um(144),
-       EH = Um(1299),
-       VH = Um(2028),
-       WH = Um(1181),
- ... (10 more removed lines; see GitHub link above)
+     class Om {
+       constructor(mm, xm, Qm, Xm) {
+         let Om;
+         this.path = mm, this.botName = xm, this.onStatus = Qm, this.pending = null, am.k.subscribe("userContextUpdated", (mm => {
+           let {
+             whamm: xm
+           } = mm;
+           void 0 !== Om && xm !== Om && Xm(), Om = xm
+         }))
+       }
+       run() {
+         let {
+           fresh: mm
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+ ... (60 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L894-L905` → after: `L475-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L475-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L475-L523) · [Before (L894-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L894-L905)

```diff
-       let {
-         preview: Hm,
-         isBroken: Um
-       } = mm;
-       const dm = null === Hm ? null : (0, Dm.g)(Hm, "small"),
-         xm = (0, Am.e)(null !== dm && void 0 !== dm ? dm : Dm.n);
-       return null === Hm ? (0, um.jsx)("div", {
-         className: Rm()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: Um
-         }),
-         children: (0, um.jsx)(Gm.d, {
-           name: Um ? "triangle-exclamation" : "star"
+       if ("deepseek" !== mm) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(em)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function bm() {
+       try {
+         window.localStorage.setItem(em, "1")
+       } catch {}
+     }
+ 
+     function Vm() {
+       try {
+ ... (33 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L907-L913` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L525-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L525-L528) · [Before (L907-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L907-L913)

```diff
-       }) : (0, um.jsx)("div", {
-         className: Rm()("FeaturedGamesPopupSlotThumbnail", Pm.k),
-         style: (0, Pm.g)(xm),
-         role: "img",
-         "aria-label": Hm.name,
-         children: (0, um.jsx)(Pm.e, {
-           image: xm
+       }
+       unpick() {
+         this.update({
+           picked: !1
```

#### 28. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L915` → after: `L530-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L530-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L530-L579) · [Before (L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L915)

```diff
-       })
+       }
+       setStatus(mm) {
+         const xm = this.state.picked && km(mm, this.state) && Fm(mm.provider);
+         this.update({
+           status: mm,
+           picked: xm
+         })
+       }
+       setCanBuySuperRank(mm) {
+         this.updateBuying({
+           canBuySuperRank: mm
+         })
+       }
+       setHoldsSuperGems(mm) {
+         this.updateBuying({
+           holdsSuperGems: mm
+ ... (34 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L919-L1025` → after: `L584-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L584-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L584-L596) · [Before (L919-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L919-L1025)

```diff
-       let {
-         schematicId: Hm,
-         gameName: Um
-       } = mm;
-       const {
-         userContext: dm
-       } = (0, Km.e)(), Am = (0, UU.b)(), [Dm, Bm] = (0, Im.useState)(null), [Pm, Lm] = (0, Im.useState)(null), [Fm, hm] = (0, Im.useState)(!1), bm = (0, Im.useCallback)((() => {
-         Lm(null), nH.d.getFeaturedGames(dm).then((mm => {
-           Am.current && Bm(mm.slots)
-         })).catch((mm => {
-           console.error("Failed to get featured games", mm), Am.current && Lm("Failed to load featured games")
-         }))
-       }), [dm, Am]);
-       (0, Im.useEffect)((() => {
-         bm()
-       }), [bm]);
- ... (91 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === mm) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (mm.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return Pm;
+         case "noUsageLeft":
+           return mm.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(mm,xm){const Qm=Math.ceil((mm-xm)/36e5);if(Qm<=24)return Qm<=1?"within the hour":`in ${Qm} hours`;return`in ${Um(mm-xm)}`}(mm.resetsAt,xm)}.` : Pm;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1034-L1037` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L606-L607) · [Before (L1034-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1034-L1037)

```diff
-         customLobbies: Hm,
-         favouriteLobbies: Um,
-         toggleLikeLobby: dm,
-         showReport: xm
+         canBuySuperRank: am,
+         holdsSuperGems: Xm
```

#### 31. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1039-L1055` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L609) · [Before (L1039-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1039-L1055)

```diff
-       const [Am, Dm] = (0, Im.useState)(PU);
-       return (0, Im.useEffect)((() => {
-         if (Am >= Hm.length) return;
-         let mm = !0;
-         return (0, om.g)().then((() => {
-           mm && Dm(Am + LU)
-         })), () => {
-           mm = !1
-         }
-       }), [Am, Hm.length]), (0, um.jsx)(um.Fragment, {
-         children: Hm.slice(0, Am).map((mm => (0, um.jsx)(BU.f, {
-           customLobby: mm,
-           favouriteLobbies: Um,
-           toggleLikeLobby: dm,
-           showReport: xm
-         }, mm.name)))
- ... (1 more removed lines; see GitHub link above)
+       return (!1 !== am || !0 === Xm) && (null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.usagePointsPerGem) && void 0 !== Qm ? Qm : 0) > 0
```

#### 32. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1090-L1107` → after: `L613-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L613-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L613-L620) · [Before (L1090-L1107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1090-L1107)

```diff
-       const Um = YH.g[mm.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Dm.g)(mm, "large"),
-         badges: (0, hm.filterBadges)(null === Um || void 0 === Um ? void 0 : Um.badges),
-         category: mm.gameCategory,
-         title: void 0 !== (null === Um || void 0 === Um ? void 0 : Um.title) ? Hm(Um.title) : mm.name,
-         variationTitle: null,
-         description: void 0 !== (null === Um || void 0 === Um ? void 0 : Um.description) ? Hm(Um.description) : mm.description,
-         ownerSocialPreviewWithoutLocation: "owner" in mm ? mm.owner : null,
-         ccu: mm.ccu,
-         favourites: mm.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in mm ? mm.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       return Am(mm, xm) && ("noUsageLeft" === mm.availability || "guest" === mm.availability || "tooNew" === mm.availability)
+     }
+ 
+     function km(mm, xm) {
+       return "ok" === mm.availability || Zm(mm, {
+         ...xm,
+         holdsSuperGems: !1 !== xm.holdsSuperGems
+       }) || !1 !== xm.canBuySuperRank && Jm(mm)
```

#### 33. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1111-L1118` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L624) · [Before (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1111-L1118)

```diff
-       var Hm, Um, dm;
-       return null !== (Hm = null !== (Um = (0, pU.l)() ? function(mm) {
-         for (const [Hm, Um] of Object.entries(MU)) {
-           const dm = [Hm, ...Um.map((mm => (0, Em.zb)(Hm, mm)))];
-           if (dm.includes(mm)) return dm
-         }
-         return null
-       }(mm) : null) && void 0 !== Um ? Um : null === (dm = YH.b[mm]) || void 0 === dm ? void 0 : dm.listedVariations) && void 0 !== Hm ? Hm : null
+       return Zm(mm.status, mm) || !0 === mm.canBuySuperRank && Jm(mm.status)
```

#### 34. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1122-L1130` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L627-L628) · [Before (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1122-L1130)

```diff
-     function XU() {
-       const {
-         gameNameWithVariation: mm
-       } = (0, JH.A)();
-       if ((0, Im.useEffect)(kU.u, []), mm && (0, gH.r)(mm)) return (0, um.jsx)(tU, {
-         urlId: mm
-       }, mm);
-       const Hm = mm && (0, yH.i)(mm) ? mm : "firstParty";
-       return (0, um.jsx)(ZU, {}, Hm)
+     function Sm(mm) {
+       return om(mm) ? null : tm(mm.status)
```

#### 35. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1134-L1170` → after: `L632-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L632-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L632-L654) · [Before (L1134-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1134-L1170)

```diff
-       let {
-         urlId: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Lm.I)(), {
-         userContext: dm,
-         isUserContextUpdating: xm
-       } = (0, Km.e)(), Am = (0, Im.useMemo)((() => (0, zH.k)(Hm)), [Hm]);
-       (0, Im.useMemo)((() => {
-         if (null === Am) return;
-         const mm = fm.userContextManager.peekCurrentUserContext();
-         (null !== mm ? nH.d.getGame(mm, Am.schematicId) : fm.userContextManager.getCurrentUserContext().then((mm => nH.d.getGame(mm, Am.schematicId)))).catch((mm => {
-           null === (0, nH.h)(mm) && console.error(`Failed to get the custom game ${Am.schematicId}`, mm), (0, zH.h)(Hm)
-         }))
-       }), [Am, Hm]);
- ... (21 more removed lines; see GitHub link above)
+       const xm = Zm(mm.status, mm) ? null : tm(mm.status);
+       return null !== xm && void 0 !== xm ? xm : `Bloxd's better AI. ${mm.status?fm(mm.status):""}`.trim()
+     }
+ 
+     function rm(mm) {
+       return null === mm.status || null === Sm(mm) ? mm.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : mm.status.isSuper || "unavailable" === mm.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+     }
+ 
+     function dm(mm) {
+       return mm.picked && null === Sm(mm)
+     }
+ 
+     function sm(mm) {
+       return mm.picked && om(mm)
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1174` → after: `L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L658) · [Before (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1174)

```diff
-       (0, uH.navigateToHomePage)(), (0, sU.i)(mm, Hm)
+       return mm <= xm ? null : `Limit resets in ${(0,nm.c)(Math.ceil((mm-xm)/6e4))}`
```

#### 37. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1178-L1222` → after: `L662-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L662-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L662-L716) · [Before (L1178-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1178-L1222)

```diff
-       var Hm, Um, Bm, km, Cm, nm, om, zm;
-       let {
-         gameNameWithVariation: Jm,
-         knownCustomGame: em = null
-       } = mm;
-       const {
-         t: Sm
-       } = (0, Lm.I)();
-       (0, GH.g)();
-       const rm = (0, GH.j)(),
-         {
-           userContext: gm,
-           isUserContextUpdating: ym
-         } = (0, Km.e)(),
-         Vm = (0, aU.d)(),
-         Wm = (0, uH.useNavigatePreserveSearch)(),
- ... (29 more removed lines; see GitHub link above)
+       const xm = Math.max(1, Math.ceil(mm / Xm.e));
+       return 1 === xm ? "1 day" : `${xm} days`
+     }
+     const Nm = ["busy", "tooLong", "tooLarge"];
+ 
+     function wm(mm) {
+       return Nm.includes(mm)
+     }
+ 
+     function Im(mm) {
+       switch (mm) {
+         case "busy":
+           return "Super Bot.xd is busy right now.";
+         case "tooLong":
+           return "That message is too big for your Super Bot.xd usage.";
+         case "tooLarge":
+ ... (39 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1224-L1255` → after: `L718-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L718-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L718-L767) · [Before (L1224-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1224-L1255)

```diff
-       mH = wm.gameNameWithVariation, (0, Im.useEffect)((() => {
-         if (!IU.i.has(mH)) return NU.d.setViewingGame(mH), () => {
-           NU.d.setViewingGame(null)
-         }
-       }), [mH]);
-       const [HH, UH] = (0, Im.useState)(""), dH = Im.useRef(null), [xH, AH] = (0, Im.useState)(), DH = (0, yH.i)(Ym.gameNameWithVariation), BH = (0, Im.useMemo)((() => DH ? null : function(mm, Hm, Um) {
-         var dm, xm;
-         const Am = YH.b[mm];
-         return (0, KU.L)(Am) ? null : {
-           listedVariations: cU(mm),
-           backgroundImage: (0, Dm.k)(mm, (0, Dm.c)(Am)),
-           badges: (0, hm.filterBadges)(Am.badges),
-           category: Am.type,
-           title: Um(Am.title),
-           variationTitle: Am.variationTitle ? Um(Am.variationTitle) : null,
-           description: Um(Am.description),
- ... (16 more removed lines; see GitHub link above)
+       const am = mm.getPropertiesOfType(mm.getNonNullableType(xm)),
+         Xm = null !== (Qm = am.find((mm => "color" === mm.name))) && void 0 !== Qm ? Qm : am[0];
+       if (!Xm) return;
+       const Om = mm.typeToString(mm.getNonNullableType(mm.getTypeOfSymbol(Xm))),
+         nm = "color" === Xm.name ? '"red"' : Om.includes("number") ? "1" : "boolean" === Om ? "true" : '"..."';
+       return `{ ${Xm.name}: ${nm} }`
+     }
+ 
+     function Km(mm) {
+       const xm = mm.replace(/\s+/g, " ");
+       return xm.length > 40 ? `${xm.slice(0,37)}...` : xm
+     }
+ 
+     function ym(mm) {
+       return mm.isUnion() ? mm.types.every((mm => 0 !== (mm.flags & Xm().TypeFlags.Object))) : 0 !== (mm.flags & Xm().TypeFlags.Object)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1258-L1260` → after: `L1347-L17752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR1347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L1347-L17752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L1347-L17752) · [Before (L1258-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1258-L1260)

```diff
-             const Um = (0, yH.r)(mm),
-               dm = Hm.find((Hm => "custom" === Hm.type ? Hm.schematicId === Um : Hm.gameNameWithVariation === mm));
-             return dm ? [...dm.recentLobbies] : []
+           const Qm = Math.abs(xm - mm);
+           return Math.min(Qm, 360 - Qm)
+         };
+         return om.reduce(((mm, xm) => Qm(xm.hue) < Qm(mm.hue) ? xm : mm)).name
+       }(am) : Xm;
+       return void 0 !== Om && Object.hasOwn(Pm.y, Om) ? {
+         from: am,
+         to: Om,
+         method: Qm
+       } : void 0
+     }
+     const Tm = /^"([^"]+)" isn't an item or block name\b.*Did you mean "([^"]+)"\?$/,
+       rm = /^"([^"]+)" isn't a block or item name, so comparing with it\b.*Did you mean "([^"]+)"\?$/,
+       dm = /^"([^"]+)" (?:is an item, not a block|isn't a block or item name, so comparing a block with it)\b.*Did you mean "([^"]+)"\?$/,
+       sm = /^([\w$]+) can't use "([^"]+)" to stop anything\. Did you mean "([^"]+)"\?$/,
+       Gm = /^Line \d+ calls ([\w$]+) without "api\.", so it throws there\. Did you mean (api\.[\w$]+)\?$/,
+ ... (16390 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1262-L1266` → after: `L17754-L17942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17754-L17942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L17754-L17942) · [Before (L1262-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1262-L1266)

```diff
-           Dm = (0, hm.getRecentGameNameWithVariationLobbiesKey)(mm),
-           Bm = null !== (xm = Fm.f.getItem(Dm)) && void 0 !== xm ? xm : [],
-           Pm = [...Am(mm), ...Bm],
-           Lm = [];
-         for (const Fm of Pm)(0, mU.C)(Fm) && !Lm.includes(Fm) && Lm.push(Fm);
+           name: {
+             type: "string",
+             description: "One exact name to show in full, e.g. setClientOption, onPlayerJoin or RightInfoText"
+           }
+         },
+         required: []
+       },
+       annotations: gm,
+       _meta: {
+         isLookup: !0
+       }
+     }, {
+       name: "find_names",
+       title: "Look up block and item names",
+       description: "Finds the exact block, item and mob names that match some words",
+       inputSchema: {
+ ... (173 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1268-L1271` → after: `L17944-L18324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR17944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L17944-L18324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L17944-L18324) · [Before (L1268-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1268-L1271)

```diff
-         if (Um) {
-           const mm = Am("classic_worlds"),
-             Hm = Pm.filter((Hm => !mm.includes(Hm)));
-           bm = [...mm, ...Hm]
+         try {
+           const xm = JSON.parse(mm),
+             am = xm.error && "object" === typeof xm.error ? xm.error.message : void 0,
+             Xm = [xm.error, am, xm.message].find((mm => "string" === typeof mm));
+           Qm = "string" === typeof Xm ? Xm : mm
+         } catch {}
+         const am = xm.reduce(((mm, xm) => Ym(mm, xm)), Qm.replace(/\s+/g, " ").trim()).slice(0, 200);
+         return "" === am ? void 0 : am
+       }(xm, function(mm) {
+         const xm = [];
+         return new Headers(mm.headers).forEach(((mm, Qm) => {
+           /authorization|key/i.test(Qm) && xm.push(mm, mm.replace(/^Bearer\s+/i, ""))
+         })), xm.filter((mm => mm.length >= 6))
+       }(Qm)))
+     }
+     return Xm
+ ... (365 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1273-L1275` → after: `L18326-L18337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18326-L18337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18326-L18337) · [Before (L1273-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1273-L1275)

```diff
-         const am = [],
-           km = !1 === dm ? [] : bm;
-         for (const Fm of km)(0, mU.C)(Fm) || am.includes(Fm) || am.push(Fm);
+     }
+   }
+   class Ym {
+     constructor(mm, xm, Qm) {
+       this.provider = mm, this.baseUrl = xm, this.key = Qm
+     }
+     async check(mm) {
+       return (0, Om.t)(Om.m, mm, (async mm => {
+         var xm;
+         const Qm = await (0, Om.p)(this.provider, `${this.baseUrl}/models`, {
+           headers: this.headers()
+         }, mm);
```

#### 43. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1277-L1284` → after: `L18339-L18341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18339-L18341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18339-L18341) · [Before (L1277-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1277-L1284)

```diff
-           recentlyPlayedPublicLobbies: Lm,
-           recentlyPlayedCustomLobbies: am
-         }
-       }(Ym.gameNameWithVariation, Vm, kH.showWorldsInsteadOfCustomLobbies, kH.canCreateCustomLobbies)), [Ym.gameNameWithVariation, Vm, kH.showWorldsInsteadOfCustomLobbies, kH.canCreateCustomLobbies]), [pH, MH] = (0, Im.useState)(!0), [KH, QH] = (0, Im.useState)([]), [qH, cH] = (0 … [truncated]
-         (0, Nm.unstable_batchedUpdates)((() => {
-           AH(mm), aH((Hm => ({
-             ...qU(mm, Sm),
-             isFavourite: Hm.isFavourite
+           models: (null !== (xm = (await Qm.json()).data) && void 0 !== xm ? xm : []).map((mm => ({
+             id: mm.id,
+             name: mm.name
```

#### 44. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1286-L1318` → after: `L18343-L18465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18343-L18465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18343-L18465) · [Before (L1286-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1286-L1318)

```diff
-         }))
-       }), [Sm]);
-       (0, Im.useEffect)((() => {
-         null === fH.d.get("gameEntrySource") && (0, fH.j)("gameInformationPageDirect")
-       }), []);
-       const oH = (0, Im.useRef)(null);
-       (0, Im.useEffect)((() => {
-         const mm = mm => {
-             oH.current = mm.target instanceof Element ? mm.target.closest("a, button") : null
-           },
-           Hm = mm => {
-             "Tab" === mm.key && (oH.current = null)
-           };
-         return document.addEventListener("pointerdown", mm, !0), document.addEventListener("keydown", Hm, !0), () => {
-           document.removeEventListener("pointerdown", mm, !0), document.removeEventListener("keydown", Hm, !0)
-         }
- ... (17 more removed lines; see GitHub link above)
+         }
+       }))
+     }
+     async ask(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       return (0, Om.t)(Om.j, Qm.signal, (async am => {
+         var nm;
+         const Ym = await (0, Om.p)(this.provider, `${this.baseUrl}/chat/completions`, {
+           method: "POST",
+           headers: this.headers(),
+           body: JSON.stringify({
+             model: mm,
+             messages: xm,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: Om.q,
+             stream: !0,
+             ...gm("openai", Qm)
+ ... (107 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1320-L1349` → after: `L18467-L18480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18467-L18480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18467-L18480) · [Before (L1320-L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1320-L1349)

```diff
-           return mm.length > 0 ? {
-             target: mm,
-             label: dm("general:join"),
-             reserveLabel: xm
-           } : {
-             target: Hm,
-             label: null !== xm && void 0 !== xm ? xm : dm("general:join"),
-             reserveLabel: null
-           }
-         }(HH, eH, !gH, Sm),
-         kU = (0, um.jsx)(bm.d, {
-           tooltipInner: (0, um.jsx)("div", {
-             children: Sm("homePage:quickPlayInfo")
-           }),
-           hoverOnly: !0,
-           children: (0, um.jsx)(PU, {
- ... (14 more removed lines; see GitHub link above)
+           else if ("content_block_delta" === nm.type) {
+             var Dm, um, Pm, tm, Jm, Am;
+             Km += null !== (Dm = null === (um = nm.delta) || void 0 === um ? void 0 : um.text) && void 0 !== Dm ? Dm : "", ym += null !== (Pm = null === (tm = nm.delta) || void 0 === tm ? void 0 : tm.thinking) && void 0 !== Pm ? Pm : "";
+             const mm = bm.get(null !== (Jm = nm.index) && void 0 !== Jm ? Jm : -1);
+             var Zm;
+             if (mm && "input_json_delta" === (null === (Am = nm.delta) || void 0 === Am ? void 0 : Am.type)) mm.args += null !== (Zm = nm.delta.partial_json) && void 0 !== Zm ? Zm : ""
+           } else if ("message_delta" === nm.type) {
+             var km, om;
+             em ||= "refusal" === (null === (km = nm.delta) || void 0 === km ? void 0 : km.stop_reason), Fm ||= "max_tokens" === (null === (om = nm.delta) || void 0 === om ? void 0 : om.stop_reason)
+           }
+           null === (Xm = Qm.onProgress) || void 0 === Xm || Xm.call(Qm, {
+             model: mm,
+             answer: Km,
+             isCalling: bm.size > 0
```

#### 46. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1351-L1368` → after: `L18482-L18518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18482-L18518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18482-L18518) · [Before (L1351-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1351-L1368)

```diff
-         });
-       (0, Im.useEffect)((() => {
-         if (!DH || ym) return;
-         let mm = !0;
-         const Hm = (0, yH.r)(Ym.gameNameWithVariation);
-         return nH.d.getGame(gm, Hm).then((Hm => {
-           mm && (Hm.takenDown ? hH({
-             ownGame: Hm
-           }) : ZH(Hm))
-         })).catch((Hm => {
-           const Um = null !== (0, nH.h)(Hm);
-           Um || console.error("Failed to get Custom Game information", Hm), mm && (Um ? hH({
-             ownGame: null
-           }) : (0, uH.navigateToHomePage)())
-         })), nH.d.getFavouriteGames(gm).then((Um => {
-           mm && aH((mm => ({
- ... (2 more removed lines; see GitHub link above)
+         }));
+         const Vm = [...bm.values()];
+         return (0, Om.f)(mm, {
+           answer: Km,
+           reasoning: ym,
+           kmm: em,
+           isCutShort: Fm,
+           nativeCalls: Vm
+         }, Qm.callFormat, Qm.continueFrom)
+       }))
+     }
+     headers() {
+       return {
+         "x-api-key": this.key,
+         "anthropic-version": "2023-06-01",
+         "anthropic-dangerous-direct-browser-access": "true",
+ ... (21 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1406-L1414` → after: `L18521-L18571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18521-L18571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18521-L18571) · [Before (L1406-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1406-L1414)

```diff
-       }), [ym, Ym, vH, kH.showWorldsInsteadOfCustomLobbies, kH.canCreateCustomLobbies, gm]);
-       const MU = (0, Im.useCallback)((async mm => {
-           try {
-             if (!qH) return;
-             qH.includes(mm) ? (nH.d.unfavouriteLobby(gm, mm), cH(qH.filter((Hm => Hm !== mm)))) : (nH.d.favouriteLobby(gm, mm).catch((mm => {
-               console.error("Failed to favourite lobby", mm)
-             })), cH([...qH, mm]))
-           } catch (Hm) {
-             console.error("Failed to like lobby", Hm)
+       }))
+     }
+     async ask(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const am = xm.filter((mm => "system" === mm.role)).map((mm => ({
+           text: mm.content
+         }))),
+         nm = (0, Om.i)(xm).map((mm => ({
+           role: "assistant" === mm.role ? "model" : "user",
+           parts: [{
+             text: mm.content
+           }]
+         })));
+       return (0, Om.t)(Om.j, Qm.signal, (async xm => {
+         var Ym;
+         const cm = await (0, Om.p)("gemini", `${this.baseUrl}/models/${encodeURIComponent(mm)}:streamGenerateContent?alt=sse`, {
+ ... (35 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1416-L1829` → after: `L18573-L18591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18573-L18591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18573-L18591) · [Before (L1416-L1829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1416-L1829)

```diff
-         }), [gm, qH]),
-         XU = (null === xH || void 0 === xH ? void 0 : xH.schematicId) === (0, yH.r)(wm.gameNameWithVariation) ? xH : null,
-         tU = XU && (0, Zm.G)(wm.gameNameWithVariation, (mm => Sm(mm)), XU);
-       (0, TH.k)(XU && (0, Zm.z)(wm.gameNameWithVariation, XU));
-       const ZU = CH.featureFlags.canUseCustomLobbies && !0 === kH.canCreateCustomLobbies;
-       (0, Im.useEffect)((() => {
-         ZU && (0, SH.j)()
-       }), [ZU]);
-       const nU = (0, um.jsx)("div", {
-         className: "GameInformationPageContentAnchor",
-         children: (0, um.jsx)(Tm, {
-           gameNameWithVariation: Ym.gameNameWithVariation
-         })
-       });
-       return (0, um.jsx)(um.Fragment, {
-         children: (0, um.jsxs)("article", {
- ... (398 more removed lines; see GitHub link above)
+           em ||= void 0 !== (null === (Xm = nm.promptFeedback) || void 0 === Xm ? void 0 : Xm.blockReason) || "SAFETY" === (null === gm || void 0 === gm ? void 0 : gm.finishReason) || "PROHIBITED_CONTENT" === (null === gm || void 0 === gm ? void 0 : gm.finishReason), Fm ||= "MAX_ … [truncated]
+             model: mm,
+             answer: Km,
+             isCalling: bm.length > 0
+           })
+         })), (0, Om.f)(mm, {
+           answer: Km,
+           reasoning: ym,
+           kmm: em,
+           isCutShort: Fm,
+           nativeCalls: bm
+         }, Qm.callFormat, Qm.continueFrom)
+       }))
+     }
+     headers() {
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1832-L1866` → after: `L18595-L18606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18595-L18606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18595-L18606) · [Before (L1832-L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1832-L1866)

```diff
-     function CU(mm) {
-       let {
-         variation: Hm,
-         isSelected: Um,
-         children: xm
-       } = mm;
-       const Lm = YH.b[Hm],
-         hm = (0, Dm.k)(Hm, (0, Dm.m)(Lm)),
-         bm = (0, Am.e)(hm),
-         am = (0, Bm.e)([(0, Dm.i)(Hm, (0, Dm.c)(Lm))]);
-       return (0, um.jsxs)(dm.d, {
-         as: uH.LinkPreserveSearch,
-         level: 3,
-         surface: "raised",
-         to: (0, Zm.z)(Hm),
-         replace: !0,
- ... (19 more removed lines; see GitHub link above)
+   function em(mm, xm, Qm) {
+     switch (mm) {
+       case "openrouter":
+         return new cm(xm);
+       case "anthropic":
+         return new Km(xm);
+       case "gemini":
+         return new ym(xm);
+       case "openai":
+         return new Ym("openai", nm.A.openai.baseUrl, xm);
+       case "custom":
+         return new Ym("custom", null !== Qm && void 0 !== Qm ? Qm : "", xm)
```

#### 50. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1868-L1878` → after: `L18608-L18610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18608-L18610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18608-L18610) · [Before (L1868-L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1868-L1878)

```diff
-   },
-   10866: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Pm,
-       e: () => Lm
-     });
-     var dm = Um(8607);
-     const xm = "#35436e",
-       Am = 3,
-       Dm = "#35436e",
-       Bm = 4.5;
+   }
+   var Fm = Qm(55416);
+   const bm = 30;
```

#### 51. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1880-L1881` → after: `L18612-L18657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18612-L18657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18612-L18657) · [Before (L1880-L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1880-L1881)

```diff
-     function Pm(mm) {
-       return Fm(mm, xm, Am)
+   function Vm(mm) {
+     var xm;
+     let Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+     return null !== (xm = mm.name) && void 0 !== xm ? xm : (0, nm.m)(mm.provider, mm.baseUrl, Qm)
+   }
+   const Dm = "bloxdAiHelperKeys",
+     um = {
+       keys: [],
+       selected: null,
+       remember: !1
+     };
+ 
+   function Pm(mm, xm) {
+     return mm.id === xm.id || "custom" === mm.provider && "custom" === xm.provider && mm.baseUrl === xm.baseUrl
+   }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1883-L1885` → after: `L18659-L18660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18659-L18660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18659-L18660) · [Before (L1883-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1883-L1885)

```diff
- 
-     function Lm(mm) {
-       return Fm(mm, Dm, Bm)
+     nextUsedAt() {
+       return this.lastUsedAt = Math.max(Date.now(), this.lastUsedAt + 1), this.lastUsedAt
```

#### 53. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1887-L1900` → after: `L18662-L18669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18662-L18669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18662-L18669) · [Before (L1887-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1887-L1900)

```diff
- 
-     function Fm(mm, Hm, Um) {
-       const xm = hm((0, dm.d)(Hm)),
-         Am = mm => {
-           return Hm = hm(mm), dm = xm, (Math.max(Hm, dm) + .05) / (Math.min(Hm, dm) + .05) >= Um;
-           var Hm, dm
-         },
-         Dm = (0, dm.d)(mm);
-       if (Am(Dm)) return mm;
-       for (let Bm = 5; Bm < 100; Bm += 5) {
-         const mm = (0, dm.d)((0, dm.h)(Dm.map((mm => mm + (255 - mm) * Bm / 100))));
-         if (Am(mm)) return (0, dm.h)(mm)
-       }
-       return "#ffffff"
+     activeKey() {
+       const mm = this.state.selected,
+         xm = mm ? this.state.keys.find((xm => xm.id === mm.keyId)) : void 0,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.models.find((xm => xm.id === (null === mm || void 0 === mm ? void 0 : mm.modelId)));
+       return xm && Qm ? {
+         ...xm,
+         model: Qm
+       } : null
```

#### 54. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1902-L1908` → after: `L18671-L18698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18671-L18698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18671-L18698) · [Before (L1902-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1902-L1908)

```diff
- 
-     function hm(mm) {
-       const [Hm, Um, dm] = mm.map((mm => {
-         const Hm = mm / 255;
-         return Hm <= .03928 ? Hm / 12.92 : ((Hm + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * Hm + .7152 * Um + .0722 * dm
+     addKey(mm, xm, Qm) {
+       var am, Xm, Om;
+       const nm = this.state.keys.find((xm => "custom" === xm.provider && xm.baseUrl === mm.baseUrl)),
+         gm = "custom" !== mm.provider ? mm.provider : null !== (am = null === nm || void 0 === nm ? void 0 : nm.id) && void 0 !== am ? am : `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,
+         Ym = void 0 === xm ? (0, Fm.d)(mm.models) : null !== (Xm = mm.models.find((mm => mm.id === xm))) && void 0 !== Xm ? Xm : mm.models[0],
+         cm = this.state.keys.find((mm => mm.id === gm)),
+         Km = {
+           ...mm,
+           id: gm,
+           usedAt: this.nextUsedAt(),
+           ...Ym ? {
+             usedModelId: Ym.id
+           } : {},
+           ...null !== cm && void 0 !== cm && cm.name && !mm.name ? {
+             name: cm.name
+           } : {}
+ ... (12 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1910-L1969` → after: `L18700-L18713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18700-L18713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18700-L18713) · [Before (L1910-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1910-L1969)

```diff
-   },
-   10332: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => sm
-     });
-     var dm = Um(50),
-       xm = Um(1946),
-       Am = Um(1988),
-       Dm = Um(3135),
-       Bm = Um(1376),
-       Pm = Um(1957),
-       Lm = Um(1822),
-       Fm = Um(1844),
-       hm = Um(1319),
-       bm = Um.n(hm),
-       am = Um(10319),
- ... (44 more removed lines; see GitHub link above)
+     renameKey(mm, xm) {
+       const Qm = xm.replace(/\s+/g, " ").trim().slice(0, bm);
+       this.update({
+         keys: this.state.keys.map((xm => {
+           if (xm.id !== mm) return xm;
+           const {
+             name: am,
+             ...Xm
+           } = xm;
+           return "" === Qm ? Xm : {
+             ...Xm,
+             name: Qm
+           }
+         }))
```

#### 56. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1972-L1983` → after: `L18716-L18725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18716-L18725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18716-L18725) · [Before (L1972-L1983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1972-L1983)

```diff
-     var lm = Um(1471),
-       Im = Um(1814),
-       Nm = Um(1585);
- 
-     function sm(mm) {
-       Im.NotificationProvider.showCustomPopup({
-         body: () => (0, km.jsx)(pm, {
-           ...mm
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
+     select(mm) {
+       const xm = this.nextUsedAt(),
+         Qm = null === mm ? this.state.keys : this.state.keys.map((Qm => Qm.id === mm.keyId ? {
+           ...Qm,
+           usedAt: xm,
+           usedModelId: mm.modelId
+         } : Qm));
+       this.update({
+         keys: Qm,
+         selected: mm
```

#### 57. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L1986-L2001` → after: `L18728-L18768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18728-L18768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18728-L18768) · [Before (L1986-L2001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L1986-L2001)

```diff
- 
-     function pm(mm) {
-       let {
-         schematicId: Hm,
-         canOverride: Um,
-         onApprovalChanged: hm
-       } = mm;
-       const {
-         t: bm
-       } = (0, lm.I)(), {
-         userContext: am
-       } = (0, Bm.e)(), Im = (0, Dm.b)(), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(null), [Qm, qm] = (0, dm.useState)(!1), cm = (0, dm.useCallback)((() => {
-         Km(null), Am.d.getGameApprovalInfo(am, Hm).then((mm => {
-           Im.current && pm(mm)
-         })).catch((mm => {
-           console.error("Failed to get game approval info", mm), Im.current && Km(bm("studio:approvalLoadFailed"))
+     refreshModels(mm, xm, Qm) {
+       const am = this.state.keys.find((xm => xm.id === mm));
+       if (!am || Qm && (am.key !== Qm.key || am.baseUrl !== Qm.baseUrl)) return !1;
+       const Xm = [...xm.map((mm => {
+           const xm = am.models.find((xm => xm.id === mm.id));
+           return {
+             ...mm,
+             ...!1 === (null === xm || void 0 === xm ? void 0 : xm.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== xm && void 0 !== xm && xm.typed ? {
+               typed: !0
+             } : {}
+           }
+         })), ...am.models.filter((mm => mm.typed && !xm.some((xm => xm.id === mm.id))))],
+         Om = this.state.selected,
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2080-L2174` → after: `L18772-L18794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18772-L18794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18772-L18794) · [Before (L2080-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2080-L2174)

```diff
-   },
-   10319: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Bm,
-       i: () => Dm
-     });
-     var dm = Um(151),
-       xm = Um(1471);
-     const Am = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
- ... (79 more removed lines; see GitHub link above)
+     removeKey(mm) {
+       var xm;
+       const Qm = this.state,
+         am = Qm.keys.findIndex((xm => xm.id === mm)),
+         Xm = Qm.keys[am];
+       if (!Xm) return () => {};
+       const Om = Qm.keys.filter((xm => xm.id !== mm)),
+         nm = (null === (xm = Qm.selected) || void 0 === xm ? void 0 : xm.keyId) === mm ? null : Qm.selected;
+       return this.update({
+         keys: Om,
+         selected: nm,
+         remember: Om.length > 0 && Qm.remember
+       }), () => {
+         var xm;
+         if (this.state.keys.some((mm => Pm(mm, Xm)))) return;
+         const Om = [...this.state.keys];
+ ... (7 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2177-L2179` → after: `L18797-L18798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18797-L18798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18797-L18798) · [Before (L2177-L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2177-L2179)

```diff
- 
-     function Bm(mm) {
-       return null === mm.manualOverride && mm.rows.some((mm => "reportHold" === mm.kind && !mm.passed))
+     removeAll() {
+       this.update(um), this.local && null !== this.local.getItem(Dm) && (this.local.setItem(Dm, JSON.stringify(um)), this.local.removeItem(Dm))
```

#### 60. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2181-L2232` → after: `L18800-L18807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18800-L18807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18800-L18807) · [Before (L2181-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2181-L2232)

```diff
-   },
-   13836: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => lm,
-       i: () => Im
-     });
-     var dm = Um(454),
-       xm = Um(911),
-       Am = Um(144),
-       Dm = Um(1299),
-       Bm = Um(780),
-       Pm = Um(2704),
-       Lm = Um(3255),
-       Fm = Um(1988),
-       hm = Um(1814),
-       bm = Um(1385),
- ... (36 more removed lines; see GitHub link above)
+     setRemember(mm) {
+       var xm;
+       const Qm = mm && !this.ownsRemembered ? this.read(this.local) : null,
+         am = (null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.keys) && void 0 !== xm ? xm : []).filter((mm => this.state.keys.every((xm => !Pm(xm, mm)))));
+       this.update({
+         remember: mm,
+         keys: [...am, ...this.state.keys]
+       })
```

#### 61. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2234-L2238` → after: `L18809-L18816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18809-L18816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18809-L18816) · [Before (L2234-L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2234-L2238)

```diff
- 
-     function Im(mm, Hm) {
-       !0 !== (null === Hm || void 0 === Hm ? void 0 : Hm.takenDown) ? Mm(mm, mm("general:cantJoinThisGame"), xm.d.customGameTakenDown.text) : sm(mm, "lock", mm("studio:gameTakenDownTitle", {
-         game: Hm.name
-       }), mm("studio:viewInStudio"), Hm.schematicId)
+     otherTabChanged(mm) {
+       var xm;
+       if (!this.state.remember) return;
+       const Qm = mm ? this.parse(mm) : null;
+       Qm ? (this.state = Qm, this.ownsRemembered = Qm.remember) : (this.ownsRemembered = !1, this.state = {
+         ...this.state,
+         remember: !1
+       }), null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, JSON.stringify(this.state)), this.notify()
```

#### 62. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2240-L2242` → after: `L18818-L18819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18818-L18819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18818-L18819) · [Before (L2240-L2242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2240-L2242)

```diff
- 
-     function Nm() {
-       return (0, Am.r)(Pm.gameBridge.latest("connectedGame").gameNameWithVariation)
+     notify() {
+       for (const mm of this.listeners) mm()
```

#### 63. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2244-L2250` → after: `L18821-L18835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18821-L18835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18821-L18835) · [Before (L2244-L2250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2244-L2250)

```diff
-     async function sm(mm, Hm, Um, dm, xm) {
-       !0 === await hm.NotificationProvider.showPromptPopup({
-         icon: Hm,
-         title: Um,
-         confirmText: dm,
-         cancelText: mm("general:cancel")
-       }).getResult() && (0, km.navigatePreserveSearch)((0, Rm.x)((0, Dm.e)(xm), "manage"))
+     update(mm) {
+       var xm;
+       this.state = {
+         ...this.state,
+         ...mm
+       };
+       const Qm = JSON.stringify(this.state);
+       var am;
+       if (null === (xm = this.session) || void 0 === xm || xm.setItem(Dm, Qm), this.state.remember && this.state.keys.length > 0) null === (am = this.local) || void 0 === am || am.setItem(Dm, Qm), this.ownsRemembered = !0;
+       else if (this.ownsRemembered) {
+         var Xm, Om;
+         if (0 === this.state.keys.length) null === (Om = this.local) || void 0 === Om || Om.setItem(Dm, JSON.stringify(um));
+         null === (Xm = this.local) || void 0 === Xm || Xm.removeItem(Dm), this.ownsRemembered = !1
+       }
+       this.notify()
```

#### 64. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2252` → after: `L18837-L18841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18837-L18841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18837-L18841) · [Before (L2252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2252)

```diff
-     async function pm(mm) {
+     read(mm) {
+       const xm = null === mm || void 0 === mm ? void 0 : mm.getItem(Dm);
+       return xm ? this.parse(xm) : null
+     }
+     parse(mm) {
```

#### 65. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2254` → after: `L18843-L18847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18843-L18847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18843-L18847) · [Before (L2254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2254)

```diff
-         return await Fm.d.getGame(await bm.userContextManager.getCurrentUserContext(), mm, !0)
+         const xm = {
+           ...um,
+           ...JSON.parse(mm)
+         };
+         return Array.isArray(xm.keys) && xm.keys.every(tm) ? xm : (console.warn("AI Helper: saved keys are in a form this version doesn't read"), null)
```

#### 66. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2256` → after: `L18849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18849) · [Before (L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2256)

```diff
-         return (0, Fm.g)(Hm) || console.error(`Failed to get game ${mm}`, Hm), null
+         return console.warn("AI Helper: saved keys couldn't be read", xm instanceof Error ? xm.name : "error"), null
```

#### 67. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2260-L2267` → after: `L18854-L18878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18854-L18878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18854-L18878) · [Before (L2260-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2260-L2267)

```diff
-     function Mm(mm, Hm, Um) {
-       hm.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: Hm,
-         subtitle: Um,
-         confirmText: mm("general:ok"),
-         cancelText: ""
-       })
+   function Zm() {
+     const mm = function() {
+         const [mm, xm] = (0, am.useState)(Am.getState);
+         return (0, am.useEffect)((() => (xm(Am.getState()), Am.subscribe((() => {
+           xm(Am.getState())
+         })))), []), mm
+       }(),
+       xm = Am.activeKey();
+     return {
+       ...mm,
+       active: xm,
+       isSelected: Qm => {
+         return (am = xm ? mm.selected : null) === (Xm = Qm) || null !== am && null !== Xm && am.keyId === Xm.keyId && am.modelId === Xm.modelId;
+         var am, Xm
+       },
+       select: mm => {
+ ... (9 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2269-L2272` → after: `L18880-L18894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18880-L18894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18880-L18894) · [Before (L2269-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2269-L2272)

```diff
-   },
-   8607: (mm, Hm, Um) => {
-     function dm(mm) {
-       return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
+   }
+   async function km(mm, xm) {
+     var Qm;
+     let {
+       provider: am,
+       key: Xm,
+       baseUrl: nm,
+       modelName: gm
+     } = mm;
+     const Ym = null !== (Qm = null === gm || void 0 === gm ? void 0 : gm.trim()) && void 0 !== Qm ? Qm : "";
+     let cm = [];
+     try {
+       cm = (await em(am, Xm, nm).check(xm)).models
+     } catch (Km) {
+       if (!("custom" === am && Km instanceof Om.c && ("failed" === Km.problem || "noModel" === Km.problem))) throw Km
```

#### 69. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2274-L2276` → after: `L18896-L18943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18896-L18943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18896-L18943) · [Before (L2274-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2274-L2276)

```diff
- 
-     function xm(mm) {
-       return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
+     if (null !== xm && void 0 !== xm && xm.aborted) throw new DOMException("The AI key test was stopped", "AbortError");
+     return "" !== Ym ? [{
+       ...(0, Fm.h)(am, Ym, cm),
+       typed: !0
+     }] : (0, Fm.i)(am, cm)
+   }
+   "undefined" !== typeof window && window.addEventListener("storage", (mm => {
+     mm.storageArea === Jm("localStorage") && mm.key === Dm && Am.otherTabChanged(mm.newValue)
+   }));
+   const om = 2e4;
+   async function Sm(mm, xm) {
+     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+     const am = em(mm.provider, mm.key, mm.baseUrl);
+     let Xm = {
+       ...Qm,
+       callFormat: mm.model.callFormat,
+ ... (32 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2278-L2294` → after: `L18945-L18957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18945-L18957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18945-L18957) · [Before (L2278-L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2278-L2294)

```diff
-     Um.d(Hm, {
-       d: () => xm,
-       h: () => dm
-     })
-   },
-   13827: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
-       d: () => Pm,
-       h: () => Dm,
-       j: () => Fm,
-       l: () => hm,
-       m: () => am,
-       q: () => bm
-     });
-     var dm = Um(911),
- ... (1 more removed lines; see GitHub link above)
+     var cm, Km, ym
+   }
+ }, 10248: (mm, xm, Qm) => {
+   Qm.d(xm, {
+     b: () => ym,
+     d: () => nm,
+     e: () => gm
+   });
+   Qm(10243);
+   var am = Qm(54),
+     Xm = Qm(8487),
+     Om = Qm(1375);
+   const nm = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
```

#### 71. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2296-L2298` → after: `L18959-L18961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18959-L18961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18959-L18961) · [Before (L2296-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2296-L2298)

```diff
-     function Am(mm) {
-       return Dm(mm) === dm.d.gameOrPluginOnPlayerAuthRejected.code
-     }
+   function gm(mm, xm) {
+     return mm === xm ? mm : `${mm} (${xm})`
+   }
```

#### 72. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2300-L2301` → after: `L18963-L18975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18963-L18975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18963-L18975) · [Before (L2300-L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2300-L2301)

```diff
-     function Dm(mm) {
-       return "object" === typeof mm && null !== mm ? mm.code : void 0
+   function Ym(mm) {
+     const xm = [];
+     let Qm = 0;
+     for (const am of mm.matchAll(nm)) {
+       am.index > Qm && xm.push(mm.slice(Qm, am.index));
+       const [, Xm, nm, Ym, cm, Km, ym] = am;
+       void 0 !== Xm ? xm.push(gm(Xm, nm)) : void 0 !== Ym || void 0 !== cm ? xm.push((0, Om.jsx)("strong", {
+         children: null !== Ym && void 0 !== Ym ? Ym : cm
+       }, am.index)) : void 0 !== Km ? xm.push((0, Om.jsx)("em", {
+         children: Km
+       }, am.index)) : xm.push((0, Om.jsx)("code", {
+         children: ym
+       }, am.index)), Qm = am.index + am[0].length
```

#### 73. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2303` → after: `L18977-L18978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18977-L18978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18977-L18978) · [Before (L2303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2303)

```diff
-     const Bm = new Set([dm.d.failedConnectionArgs.code, dm.d.failedConnectionArgs2.code, dm.d.failedConnectionArgs4.code, dm.d.failedConnectionArgs5.code]);
+     return Qm < mm.length && xm.push(mm.slice(Qm)), xm
+   }
```

#### 74. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2305-L2308` → after: `L18980-L18991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18980-L18991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18980-L18991) · [Before (L2305-L2308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2305-L2308)

```diff
-     function Pm(mm) {
-       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && Bm.has(mm.code)
-     }
-     let Lm = 0;
+   function cm(mm, xm) {
+     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+     const am = mm.map(((mm, xm) => (0, Om.jsxs)("li", {
+       children: [Ym(mm.text), mm.children.length > 0 && cm(mm.children, !1)]
+     }, xm)));
+     return xm ? (0, Om.jsx)("ol", {
+       start: Qm,
+       children: am
+     }) : (0, Om.jsx)("ul", {
+       children: am
+     })
+   }
```

#### 75. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2310-L2311` → after: `L18993-L19040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR18993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L18993-L19040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L18993-L19040) · [Before (L2310-L2311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2310-L2311)

```diff
-     function Fm() {
-       return Lm++, 1 === Lm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+   function Km(mm, xm) {
+     switch (mm.kind) {
+       case "heading":
+         return mm.level <= 2 ? (0, Om.jsx)("h3", {
+           children: Ym(mm.text)
+         }, xm) : (0, Om.jsx)("h4", {
+           children: Ym(mm.text)
+         }, xm);
+       case "paragraph":
+         return (0, Om.jsx)("p", {
+           children: Ym(mm.text)
+         }, xm);
+       case "list":
+         return (0, Om.jsx)(am.Fragment, {
+           children: cm(mm.items, mm.ordered)
+         }, xm);
+ ... (32 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2314-L2317` → after: `L19044-L19076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19044-L19076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L19044-L19076) · [Before (L2314-L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2314-L2317)

```diff
-     function hm(mm) {
-       var Hm;
-       return null !== (Hm = Object.keys(xm.d).find((Hm => xm.d[Hm] === mm))) && void 0 !== Hm ? Hm : null
-     }
+   function ym(mm) {
+     let {
+       markdown: xm
+     } = mm, Qm = 0;
+     return (0, Om.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, Xm.w)(xm).map(((mm, xm) => {
+         if ("list" !== mm.kind || !mm.ordered) return Qm = 0, Km(mm, xm);
+         const Xm = Qm + 1;
+         return Qm += mm.items.length, (0, Om.jsx)(am.Fragment, {
+           children: cm(mm.items, !0, Xm)
+         }, xm)
+       }))
+     })
+   }
+ }, 8560: (mm, xm, Qm) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2319-L2334` → after: `L19078-L19080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19078-L19080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L19078-L19080) · [Before (L2319-L2334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2319-L2334)

```diff
-     function bm(mm) {
-       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const am = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   14027: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am
-     });
-     let dm = null,
-       xm = null;
+   function gm(mm, xm) {
+     return `${mm.url}${encodeURIComponent(xm.toWellFormed())}`
+   }
```

#### 78. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2336-L2339` → after: `L19082-L19089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19082-L19089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L19082-L19089) · [Before (L2336-L2339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2336-L2339)

```diff
-     function Am() {
-       return dm ??= Promise.all([Um.e(312), Um.e(1)]).then((() => Um(45298))).then((mm => (xm = mm, mm)), (mm => {
-         throw dm = null, mm
-       })), dm
+   function Ym(mm) {
+     const xm = gm(Xm, mm);
+     return xm.length <= 3e4 ? {
+       url: xm,
+       sendsPrompt: !0
+     } : {
+       url: new URL(Xm.url).origin,
+       sendsPrompt: !1
```

#### 79. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2341-L2393` → after: `L19091-L19095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19091-L19095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L19091-L19095) · [Before (L2341-L2393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2341-L2393)

```diff
-   },
-   14050: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm,
-       f: () => dm
-     });
-     const dm = "skyblockSkills",
-       xm = "skills_test_gym"
-   },
-   8729: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       A: () => Rm,
-       C: () => Am,
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
- ... (37 more removed lines; see GitHub link above)
+   }
+ }, 8563: (mm, xm, Qm) => {
+   function am(mm) {
+     return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
+   }
```

#### 80. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2395-L2397` → after: `L19097-L19117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19097-L19117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L19097-L19117) · [Before (L2395-L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2395-L2397)

```diff
-     function km(mm) {
-       return Fm.includes(mm)
-     }
+   function Xm(mm) {
+     return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
+   }
+   Qm.d(xm, {
+     e: () => Xm,
+     g: () => am
+   })
+ }, 55391: (mm, xm, Qm) => {
+   Qm.d(xm, {
+     c: () => Km,
+     e: () => gm,
+     h: () => Xm,
+     i: () => am,
+     j: () => cm
+   });
+   const am = 10,
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2399-L2426` → after: `L19119-L19121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR19119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L19119-L19121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/130.js#L19119-L19121) · [Before (L2399-L2426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/130.js#L2399-L2426)

```diff
-     function Rm(mm) {
-       return hm.includes(mm)
-     }
-     const lm = ["global", "perLobby", "none"]
-   },
-   14036: mm => {
-     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
-   },
-   14040: mm => {
-     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
-   },
-   14042: mm => {
-     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
-   },
-   10200: mm => {
-     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
- ... (12 more removed lines; see GitHub link above)
+   function cm(mm) {
+     var xm, Qm, am, Xm, cm, Km, ym;
+     return mm.messages.length > nm || mm.messages.some((mm => mm.content.length > gm)) || (null !== (xm = null === (Qm = mm.toolsJson) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) > Ym || (null !== (am = null === (Xm = mm.request) || void 0 === Xm ? void 0 :  … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131];
+ export const ids = [131, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   10847: (mm, Hm, Um) => {
+   13907: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L6-L10)

```diff
-       c: () => Rm,
-       e: () => lm,
-       h: () => sm,
-       j: () => km,
-       n: () => Im
+       e: () => Jm
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L8-L10) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L12)

```diff
-     var dm = Um(1319),
+     var am = Qm(1523),
+       Xm = Qm(1346),
+       Om = Qm(1349),
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L14-L22` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L12-L24) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L14-L22)

```diff
-       Am = Um(1471),
-       Dm = Um(2755),
-       Bm = Um(1844),
-       Pm = Um(3734),
-       Lm = Um(2660),
-       Fm = Um(10854),
-       hm = Um(10858),
-       bm = Um(10866),
-       am = Um(1361);
+       gm = Qm(54),
+       Ym = Qm(1994),
+       cm = Qm(5862),
+       Km = Qm(1469),
+       ym = Qm(3400),
+       em = Qm(1949),
+       Fm = Qm(3392),
+       bm = Qm(5508),
+       Vm = Qm(5911),
+       Dm = Qm(1394),
+       um = Qm(1375);
+     const Pm = 15e3,
+       tm = 2500;
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L27-L28` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L29-L31) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L27-L28)

```diff
-         report: Um,
-         group: dm
+         eventName: Qm,
+         inPlace: Om = !1,
+         children: Jm
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L30-L38` → after: `L33-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L33-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L33-L241) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L30-L38)

```diff
-       const xm = null === (Hm = Um.teamLabels) || void 0 === Hm ? void 0 : Hm[dm.team];
-       return (0, am.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === dm.colour ? void 0 : (0, bm.b)(dm.colour)
-         },
-         children: [void 0 !== xm && (0, am.jsx)(Lm.d, {
-           text: xm
-         }), void 0 === xm && dm.team]
+       const {
+         t: Zm
+       } = (0, Km.A)(), km = Xm.f[Qm], [om, Sm] = (0, gm.useState)((() => Date.now() >= km.endsAt.getTime())), [Tm, rm] = (0, gm.useState)("overall"), dm = function(mm, xm) {
+         const {
+           userContext: Qm,
+           isUserContextUpdating: am
+         } = (0, Dm.d)(), Xm = `${mm}:${xm}`, [Om, nm] = (0, gm.useState)({
+           requestKey: Xm,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, gm.useEffect)((() => {
+           if (am) return;
+           let Om, gm = !1;
+           const cm = async () => {
+ ... (193 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L44` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L247-L248) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L44)

```diff
-         row: Hm
+         event: xm,
+         progress: Qm
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L48-L52` → after: `L252-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L252-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L252-L290) · [Before (L48-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L48-L52)

```diff
-       } = (0, Am.I)();
-       return Hm.isMvp || Hm.isSvp ? (0, am.jsx)("span", {
-         className: xm()("PostMatchTag", Hm.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: Um(Hm.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       } = (0, Km.A)(), Xm = null !== Qm && xm.prizeGoals.some(((mm, xm) => Qm[xm] >= mm.target));
+       let Om = 1 === xm.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return Xm && (Om = "gameEvents:prizeEarned"), (0, um.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, um.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: am(Om)
+         }), (0, um.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: xm.prizeGoals.map(((mm, xm) => {
+             const Xm = null === Qm ? null : Math.min(Qm[xm], mm.target);
+             return (0, um.jsxs)(gm.Fragment, {
+               children: [xm > 0 && (0, um.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: am("gameEvents:goalsOr")
+               }), (0, um.jsxs)("div", {
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L57` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L333) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L57)

```diff
-         row: Hm
+         gameNameWithVariation: xm
```

#### 11. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L59-L64` → after: `L335-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L335-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L335-L425) · [Before (L59-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L59-L64)

```diff
-       const {
-         t: Um
-       } = (0, Am.I)();
-       return !0 !== Hm.left ? null : (0, am.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: Um("postMatch:left")
+       const Qm = (0, sm.z)(xm),
+         [am, Xm] = (0, um.useState)(null);
+       if ((0, um.useEffect)((() => {
+           if (!Qm) return;
+           let mm = !0;
+           return Promise.all([(0, Gm.g)(Qm), (0, hm.c)()]).then((xm => {
+             let [Qm] = xm;
+             mm && Xm(Qm)
+           })).catch((mm => {
+             console.error(`Failed to load the page copy for ${Qm.name}`, mm)
+           })), () => {
+             mm = !1
+           }
+         }), [Qm]), !Qm || !am || am.name !== Qm.name) return null;
+       const Om = (0, Gm.c)(am),
+         nm = new Set((0, fm.e)((0, Um.p)()).map((mm => (0, sm.t)(mm)))),
+ ... (75 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L70` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L596) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L70)

```diff
-         row: Hm
+         icon: xm
```

#### 13. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L72-L78` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L598-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L598-L602) · [Before (L72-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L72-L78)

```diff
-       const {
-         t: Um
-       } = (0, Am.I)();
-       return Hm.isViewer ? (0, am.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: Um("postMatch:you")
-       }) : null
+       return Object.hasOwn(cx, xm) ? (0, wm.jsx)(Vx, {
+         icon: xm
+       }, xm) : (0, wm.jsx)(Dx, {
+         url: vx[xm]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L84-L85` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L607) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L84-L85)

```diff
-         view: Hm,
-         lobbyOutfits: Um
+         icon: xm
```

#### 15. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L87-L109` → after: `L609-L642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L609-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L609-L642) · [Before (L87-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L87-L109)

```diff
-       const dm = Hm.groups.flatMap((mm => {
-         if (Hm.report.teams || mm.rows.length <= Nm) return [{
-           key: mm.team,
-           group: mm
-         }];
-         const Um = Math.ceil(mm.rows.length / 2);
-         return [{
-           key: `${mm.team}-1`,
-           group: {
-             ...mm,
-             rows: mm.rows.slice(0, Um)
-           }
-         }, {
-           key: `${mm.team}-2`,
-           group: {
-             ...mm,
- ... (7 more removed lines; see GitHub link above)
+       const [Qm, am] = (0, um.useState)(null), [Xm, Om] = (0, um.useState)(!1);
+       return (0, um.useEffect)((() => {
+         let mm = !0;
+         return function(mm) {
+           let xm = ex.get(mm);
+           return void 0 === xm && (xm = (0, Rm.e)().then((xm => {
+             let {
+               drawBlockIcon: Qm
+             } = xm;
+             return Qm(mm, Kx, yx, (() => cx[mm]))
+           })).then((mm => mm.toDataURL())), ex.set(mm, xm), xm.catch((() => {
+             ex.delete(mm)
+           }))), xm
+         }(xm).then((xm => {
+           mm && am(xm)
+         }), (Qm => {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L111-L115` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L644-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L644-L647) · [Before (L111-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L111-L115)

```diff
-         children: dm.map((mm => (0, am.jsx)(pm, {
-           view: Hm,
-           group: mm.group,
-           lobbyOutfits: Um
-         }, mm.key)))
+         style: void 0 === xm ? void 0 : {
+           backgroundImage: `url("${xm}")`
+         },
+         "aria-hidden": "true"
```

#### 17. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L122-L124` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L653-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L653-L654) · [Before (L122-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L122-L124)

```diff
-         view: Um,
-         group: dm,
-         lobbyOutfits: Lm
+         name: xm,
+         color: Qm
```

#### 18. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L126-L133` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L656-L659) · [Before (L126-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L126-L133)

```diff
-       const {
-         t: bm
-       } = (0, Am.I)(), Nm = (0, Dm.c)("players", Fm.b), sm = Lm ? Nm : Fm.b, {
-         columns: pm
-       } = Um.report, Mm = !Um.report.teams;
-       return (0, am.jsxs)("table", {
-         className: xm()("PostMatchTable", {
-           Won: dm.won
+       const am = xm === Fx;
+       return (0, wm.jsx)("span", {
+         className: Vm()("RankedTierName", {
+           RankedTierNameTop: am
```

#### 19. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L135-L136` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L661-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L661-L662) · [Before (L135-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (Hm = dm.colour) && void 0 !== Hm ? Hm : void 0
+         style: am ? void 0 : {
+           color: (0, Cm.g)(Qm)
```

#### 20. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L138-L148` → after: `L664-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L664-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L664-L696) · [Before (L138-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L138-L148)

```diff
-         children: [(0, am.jsx)("thead", {
-           children: (0, am.jsxs)("tr", {
-             children: [(0, am.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [Mm && bm("postMatch:player"), !Mm && (0, am.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, am.jsx)(km, {
-                   report: Um.report,
-                   group: dm
-                 }), dm.won && (0, am.jsx)(Bm.d, {
-                   name: "trophy"
+         children: xm
+       })
+     }
+     var Px = Qm(1805),
+       tx = Qm(1577);
+ 
+     function Jx(mm) {
+       let {
+         min: xm,
+         max: Qm
+       } = mm;
+       return Qm === 1 / 0 ? `${xm}+` : `${xm}\u2013${Qm-1}`
+     }
+ 
+     function Ax() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L155-L186` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L699-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L699-L726) · [Before (L155-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L155-L186)

```diff
-             }, mm.key)))]
-           })
-         }), (0, am.jsx)("tbody", {
-           children: dm.rows.map((mm => {
-             const Hm = (0, Fm.r)(mm, sm.byId);
-             return (0, am.jsxs)("tr", {
-               className: xm()({
-                 IsLocal: mm.isLocal,
-                 Won: mm.won,
-                 Left: !0 === mm.left
-               }),
-               children: [(0, am.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, am.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [Mm && (0, am.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, wm.jsx)("tbody", {
+               children: Mm().reverse().map((mm => (0, wm.jsxs)("tr", {
+                 children: [(0, wm.jsx)("th", {
+                   scope: "row",
+                   children: (0, wm.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, wm.jsx)(bx, {
+                       icon: mm.icon
+                     }), (0, wm.jsx)(ux, {
+                       name: mm.name,
+                       color: mm.color
+                     })]
+                   })
+                 }), (0, wm.jsxs)("td", {
+                   children: [(0, wm.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L188-L196` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L728-L731) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L188-L196)

```diff
-                 })
-               }), pm.map((Hm => {
-                 var Um;
-                 return (0, am.jsx)("td", {
-                   children: null !== (Um = mm.stats[Hm.key]) && void 0 !== Um ? Um : 0
-                 }, Hm.key)
-               }))]
-             }, mm.index)
-           }))
+                 })]
+               }, mm.name)))
+             })]
+           })
```

#### 23. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L200-L208` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L735-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L735-L747) · [Before (L200-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L200-L208)

```diff
-   },
-   10858: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Pm
-     });
-     var dm = Um(1844),
-       xm = Um(2888),
-       Am = Um(2660),
-       Dm = Um(1361);
+     let Zx = !1;
+ 
+     function kx() {
+       if (Zx) return;
+       Zx = !0;
+       Px.NotificationProvider.showCustomPopup({
+         body: (0, wm.jsx)(Ax, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         Zx = !1
+       }))
+     }
+     const ox = lm();
```

#### 24. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L211-L224` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L750-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L750-L756) · [Before (L211-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L211-L224)

```diff
-       let {
-         column: Hm
-       } = mm;
-       const Um = Hm.icon;
-       return void 0 === Um ? null : "item" in Um ? (0, Dm.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, Dm.jsx)(xm.c, {
-           itemName: Um.item,
-           amount: 0
-         })
-       }) : (0, Dm.jsx)(dm.d, {
-         className: "PostMatchStatIcon",
-         name: Um.icon
-       })
+       return `rankedStandingLines:${mm}`
+     }
+ 
+     function Tx(mm, xm) {
+       try {
+         localStorage.setItem(Sx(mm), String(xm))
+       } catch {}
```

#### 25. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L229` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L762) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L229)

```diff
-         column: Hm
+         standing: Qm
```

#### 26. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L232-L234` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L773-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L773-L776) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, Dm.jsx)(Bm, {
-           column: Hm
+         className: "RankedStanding",
+         children: [(0, wm.jsx)(Lm.d, {
+           name: "pc" === Qm.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 27. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L236-L239` → after: `L778-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L778-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L778-L789) · [Before (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, Dm.jsx)(Am.d, {
-             text: Hm.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === Qm.inputClass ? am("homePage:rankedOnPc") : am("homePage:rankedOnPhone")
+         }), Xm && (0, wm.jsx)(bx, {
+           icon: Xm.icon
+         }), null !== Qm.tierName && null !== Qm.tierColor ? (0, wm.jsx)(ux, {
+           name: Qm.tierName,
+           color: Qm.tierColor
+         }) : (0, wm.jsx)("span", {
+           children: am("homePage:rankedUnranked")
+         }), (0, wm.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (xm = Qm.mmr) && void 0 !== xm ? xm : `${Math.min(Qm.gamesPlayed,Em)}/${Em}`
```

#### 28. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L264-L265` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L796) · [Before (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L264-L265)

```diff
-         view: Hm,
-         lobbyOutfits: Um
+         gameNameWithVariation: xm
```

#### 29. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L267-L276` → after: `L798-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L798-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L798-L852) · [Before (L267-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L267-L276)

```diff
-       const Am = (0, Bm.c)("players", hm.b),
-         Rm = Um ? Am : hm.b,
-         lm = Hm.advanced,
-         [Im, Nm] = (0, xm.useState)((() => new Set)),
-         sm = Hm.groups.flatMap((mm => mm.rows)),
-         pm = (0, xm.useRef)(null),
-         {
-           after: Mm
-         } = (0, am.l)(pm, "x");
-       return (0, km.jsx)("div", {
+       const {
+         t: Qm
+       } = (0, cm.A)(), {
+         userContext: am,
+         isUserContextUpdating: Xm
+       } = (0, Zm.d)(), Om = (0, im.ob)(xm), nm = (0, im.qb)(xm) === Wm && function(mm) {
+         return jm.includes(mm)
+       }(Om), [gm, Ym] = (0, um.useState)(null), Km = `${am.getPlayerName()}|${xm}`;
+       (0, um.useEffect)((() => {
+         let mm = !0;
+         return nm && !Xm && async function(mm, xm) {
+           try {
+             const Qm = await (0, zm.postJsonWithMetricsCookiesAndJsonResponse)(`${qm.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: xm
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L278-L279` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L854-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L854-L902) · [Before (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L278-L279)

```diff
-         className: Dm()("PostMatchAdvanced", {
-           MoreRight: Mm
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: kx,
+         children: [(0, wm.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Qm("homePage:rankGuide")
+         }), ym.map((mm => (0, wm.jsx)(rx, {
+           standing: mm
+         }, mm.inputClass)))]
+       })
+     }
+     var sx = Qm(7907),
+       Gx = Qm(89),
+       fx = Qm(1994),
+       hx = Qm(7848),
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L904-L913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L904-L913) · [Before (L281-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L281-L361)

```diff
-         children: (0, km.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, km.jsx)("thead", {
-             children: (0, km.jsxs)("tr", {
-               children: [(0, km.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), sm.map((mm => {
-                 var Hm;
-                 const Um = (0, hm.r)(mm, Rm.byId);
-                 return (0, km.jsxs)("th", {
-                   className: Dm()("PostMatchAdvancedPlayer", {
-                     IsLocal: mm.isLocal,
-                     Left: !0 === mm.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (Hm = mm.colour) && void 0 !== Hm ? Hm : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, wm.jsx)(Lm.d, {
+           name: Qm ? "triangle-exclamation" : "star"
+         })
+       }) : (0, wm.jsx)("div", {
+         className: Vm()("FeaturedGamesPopupSlotThumbnail", Ym.j),
+         style: (0, Ym.g)(Xm),
+         role: "img",
+         "aria-label": xm.name,
+         children: (0, wm.jsx)(Ym.c, {
+           image: Xm
```

#### 32. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L920-L921) · [Before (L375-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L375-L378)

```diff
-         report: Hm,
-         view: Um,
-         advancedOpen: xm,
-         lobbyOutfits: Am = !0
+         schematicId: xm,
+         gameName: Qm
```

#### 33. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L945-L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L945-L1023) · [Before (L381-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [xm && (0, km.jsx)(Rm, {
-           view: Um,
-           lobbyOutfits: Am
-         }), !xm && Hm.columns.length > 0 && (0, km.jsx)(dm.h, {
-           view: Um,
-           lobbyOutfits: Am
+         className: "FeaturedGamesPopupBody",
+         children: [(0, wm.jsx)(tx.c, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !nm && !Ym && (0, wm.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, wm.jsx)(aQ.c, {})
+         }), Ym && (0, wm.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: Ym
+         }), nm && (0, wm.jsxs)(wm.Fragment, {
+           children: [(0, wm.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: nm.map((mm => {
+               const Qm = mm.schematicId === xm,
+ ... (63 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1027-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1027-L1030) · [Before (L391-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L391-L407)

```diff
-   },
-   10854: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => hm,
-       e: () => lm,
-       h: () => bm,
-       j: () => Bm,
-       n: () => Lm,
-       p: () => Fm,
-       r: () => am,
-       u: () => Im,
-       v: () => Rm,
-       y: () => Dm
-     });
-     var dm = Um(151),
-       xm = Um(7828);
- ... (1 more removed lines; see GitHub link above)
+     var nQ = Qm(7902),
+       gQ = Qm(7729);
+     const YQ = 8,
+       vQ = 12;
```

#### 35. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1033-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1033-L1055) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L410)

```diff
-       return Math.min(mm.winners.length, Am)
+       let {
+         customLobbies: xm,
+         favouriteLobbies: Qm,
+         toggleLikeLobby: am,
+         showReport: Xm
+       } = mm;
+       const [Om, nm] = (0, um.useState)(YQ);
+       return (0, um.useEffect)((() => {
+         if (Om >= xm.length) return;
+         let mm = !0;
+         return (0, hm.c)().then((() => {
+           mm && nm(Om + vQ)
+         })), () => {
+           mm = !1
+         }
+       }), [Om, xm.length]), (0, wm.jsx)(wm.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1090) · [Before (L414-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L414-L451)

```diff
-       var Um;
-       let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Am = new Set(mm.winnerIndices),
-         Dm = new Set(mm.svpIndices),
-         Bm = mm.players.map(((Um, Bm) => {
-           var Pm;
-           return {
-             ...Um,
-             index: Bm,
-             isLocal: null !== Hm && Um.id === Hm,
-             isViewer: null !== xm && xm !== Hm && Um.id === xm,
-             won: Am.has(Bm),
-             isMvp: mm.mvpIndex === Bm,
-             isSvp: Dm.has(Bm),
-             colour: mm.teams && null !== Um.team && null !== (Pm = (0, dm.$)(Um.team)) && void 0 !== Pm ? Pm : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const Qm = Rx.e[mm.schematicId];
```

#### 37. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L453-L473` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1092-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1092-L1106) · [Before (L453-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L453-L473)

```diff
-         report: mm,
-         result: Pm(mm, Lm),
-         rows: Bm,
-         local: Lm,
-         groups: Fm,
-         winners: Bm.filter((mm => mm.won && !0 !== mm.left)),
-         winningGroup: mm.teams ? Fm.find((mm => mm.won)) : void 0,
-         advanced: km(mm, Bm)
-       }
-     }
- 
-     function Pm(mm, Hm) {
-       switch (mm.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
- ... (5 more removed lines; see GitHub link above)
+         listedVariations: [],
+         backgroundImage: (0, nm.f)(mm, "large"),
+         badges: (0, ym.filterBadges)(null === Qm || void 0 === Qm ? void 0 : Qm.badges),
+         category: mm.gameCategory,
+         title: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.title) ? xm(Qm.title) : mm.name,
+         variationTitle: null,
+         description: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.description) ? xm(Qm.description) : mm.description,
+         ownerSocialPreviewWithoutLocation: "owner" in mm ? mm.owner : null,
+         ccu: mm.ccu,
+         favourites: mm.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in mm ? mm.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 38. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L478-L483` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1111-L1118) · [Before (L478-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L478-L483)

```diff
-       return mm.players.some((mm => null !== mm.place))
-     }
- 
-     function Fm(mm) {
-       var Hm;
-       return !0 === mm.left ? mm.index + 1 : null !== (Hm = mm.place) && void 0 !== Hm ? Hm : mm.index + 1
+       var xm, Qm, am;
+       return null !== (xm = null !== (Qm = (0, tQ.i)() ? function(mm) {
+         for (const [xm, Qm] of Object.entries(JQ)) {
+           const am = [xm, ...Qm.map((mm => (0, im.pb)(xm, mm)))];
+           if (am.includes(mm)) return am
+         }
+         return null
+       }(mm) : null) && void 0 !== Qm ? Qm : null === (am = Rx.c[mm]) || void 0 === am ? void 0 : am.listedVariations) && void 0 !== xm ? xm : null
```

#### 39. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L485-L489` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1120) · [Before (L485-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L485-L489)

```diff
-     const hm = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     const SQ = (0, Hx.d)() ? (0, um.lazy)((() => Promise.all([Qm.e(321), Qm.e(316), Qm.e(319), Qm.e(323), Qm.e(300)]).then((() => Qm(44805))))) : null;
```

#### 40. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L491-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1122-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1122-L1130) · [Before (L491-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L491-L494)

```diff
-     function bm(mm, Hm) {
-       var Um, dm;
-       const Am = null === (Um = Hm[mm.id]) || void 0 === Um ? void 0 : Um.cosmetics;
-       return Am ? Object.entries((0, xm.j)(Am)) : null !== (dm = mm.cosmetics) && void 0 !== dm ? dm : []
+     function TQ() {
+       const {
+         gameNameWithVariation: mm
+       } = (0, Nx.C)();
+       if ((0, um.useEffect)(FQ.s, []), mm && (0, lx.r)(mm)) return (0, wm.jsx)(rQ, {
+         urlId: mm
+       }, mm);
+       const xm = mm && (0, Mx.g)(mm) ? mm : "firstParty";
+       return (0, wm.jsx)(sQ, {}, xm)
```

#### 41. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1133-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1133-L1170) · [Before (L497-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L497-L500)

```diff
-     function am(mm, Hm) {
-       var Um;
-       const dm = null === (Um = Hm[mm.id]) || void 0 === Um ? void 0 : Um.cosmetics;
-       return dm || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
+     function rQ(mm) {
+       let {
+         urlId: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, cm.A)(), {
+         userContext: am,
+         isUserContextUpdating: Xm
+       } = (0, Zm.d)(), Om = (0, um.useMemo)((() => (0, Ux.m)(xm)), [xm]);
+       (0, um.useMemo)((() => {
+         if (null === Om) return;
+         const mm = zm.userContextManager.peekCurrentUserContext();
+         (null !== mm ? fx.b.getGame(mm, Om.schematicId) : zm.userContextManager.getCurrentUserContext().then((mm => fx.b.getGame(mm, Om.schematicId)))).catch((mm => {
+           null === (0, fx.d)(mm) && console.error(`Failed to get the custom game ${Om.schematicId}`, mm), (0, Ux.i)(xm)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1174) · [Before (L504-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L504-L510)

```diff
-       return mm.advanced.map((mm => ({
-         ...mm,
-         columns: mm.columns.filter((mm => Hm.some((Hm => {
-           var Um;
-           return 0 !== (null !== (Um = Hm.stats[mm.key]) && void 0 !== Um ? Um : 0)
-         }))))
-       }))).filter((mm => mm.columns.length > 0))
+       (0, wx.replaceWithHomePage)(), (0, PQ.e)(mm, xm)
```

#### 43. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L515-L516` → after: `L1224-L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1224-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1224-L1830) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L515-L516)

```diff
-       const Um = null === (Hm = mm.winningGroup) || void 0 === Hm ? void 0 : Hm.rows;
-       return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Um || void 0 === Um ? void 0 : Um.length) && !0 !== Um[0].left ? Um[0] : void 0
+       mx = Cm.gameNameWithVariation, (0, um.useEffect)((() => {
+         if (!DQ.h.has(mx)) return uQ.d.setViewingGame(mx), () => {
+           uQ.d.setViewingGame(null)
+         }
+       }), [mx]);
+       const [xx, Qx] = (0, um.useState)(""), ax = um.useRef(null), [Xx, Ox] = (0, um.useState)(), nx = (0, Mx.g)(Rm.gameNameWithVariation), gx = (0, um.useMemo)((() => nx ? null : function(mm, xm, Qm) {
+         var am, Xm;
+         const Om = Rx.c[mm];
+         return (0, AQ.F)(Om) ? null : {
+           listedVariations: oQ(mm),
+           backgroundImage: (0, nm.j)(mm, (0, nm.d)(Om)),
+           badges: (0, ym.filterBadges)(Om.badges),
+           category: Om.type,
+           title: Qm(Om.title),
+           variationTitle: Om.variationTitle ? Qm(Om.variationTitle) : null,
+           description: Qm(Om.description),
+ ... (591 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L521` → after: `L1834-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1834-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1834-L1867) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L521)

```diff
-       return "coop" !== mm.outcome
+       let {
+         variation: xm,
+         isSelected: Qm,
+         children: Xm
+       } = mm;
+       const cm = Rx.c[xm],
+         ym = (0, nm.j)(xm, (0, nm.n)(cm)),
+         em = (0, Om.c)(ym),
+         Fm = (0, gm.f)([(0, nm.h)(xm, (0, nm.d)(cm))]);
+       return (0, wm.jsxs)(am.e, {
+         as: wx.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, sm.w)(xm),
+         replace: !0,
+         className: Vm()("GameInformationVariation", Ym.j, {
+ ... (18 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L524` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1870) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L524)

```diff
-   10866: (mm, Hm, Um) => {
+   10850: (mm, xm, Qm) => {
```

#### 46. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L526-L527` → after: `L1872-L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1872-L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1872-L1873) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L526-L527)

```diff
-       b: () => Pm,
-       e: () => Lm
+       e: () => Ym,
+       g: () => cm
```

#### 47. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L529` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1875) · [Before (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L529)

```diff
-     var dm = Um(8607);
+     var am = Qm(8563);
```

#### 48. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L544` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1890) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L544)

```diff
-       const xm = hm((0, dm.d)(Hm)),
+       const Xm = ym((0, am.e)(xm)),
```

#### 49. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L549` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1895) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L549)

```diff
-         Dm = (0, dm.d)(mm);
+         nm = (0, am.e)(mm);
```

#### 50. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L552-L553` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1898-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1898-L1899) · [Before (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L552-L553)

```diff
-         const mm = (0, dm.d)((0, dm.h)(Dm.map((mm => mm + (255 - mm) * Bm / 100))));
-         if (Am(mm)) return (0, dm.h)(mm)
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 51. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L566` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1912) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L566)

```diff
-   10905: (mm, Hm, Um) => {
+   10288: (mm, xm, Qm) => {
```

#### 52. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L568-L569` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1914) · [Before (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L568-L569)

```diff
-       b: () => Dm,
-       d: () => Am
+       b: () => tm
```

#### 53. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L571-L579` → after: `L1916-L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L1916-L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L1916-L2095) · [Before (L571-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L571-L579)

```diff
-     var dm = Um(10885);
-     let xm = {
-       open: async () => {
-         throw new Error(dm.c.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1994),
+       nm = Qm(3112),
+       gm = Qm(1394),
+       Ym = Qm(1949),
+       cm = Qm(1809),
+       Km = Qm(1835),
+       ym = Qm(1349),
+       em = Qm.n(ym),
+       Fm = Qm(10277),
+       bm = Qm(1375);
+ 
+     function Vm(mm) {
+       let {
+         info: xm,
+ ... (164 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L583` → after: `L2180-L2239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2180-L2239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2180-L2239) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L583)

```diff
-       xm = mm
+       return null === mm.manualOverride && mm.rows.some((mm => "reportHold" === mm.kind && !mm.passed))
+     }
+   },
+   13725: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Dm,
+       e: () => um
+     });
+     var am = Qm(433),
+       Xm = Qm(898),
+       Om = Qm(127),
+       nm = Qm(1319),
+       gm = Qm(715),
+       Ym = Qm(2695),
+       cm = Qm(3233),
+       Km = Qm(1994),
+ ... (44 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L587` → after: `L2243-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2243-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2243-L2277) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L587)

```diff
-       return xm
+       return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function tm(mm, xm, Qm, am, Xm) {
+       !0 === await ym.NotificationProvider.showPromptPopup({
+         icon: xm,
+         title: Qm,
+         confirmText: am,
+         cancelText: mm("general:cancel")
+       }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
+     }
+     async function Jm(mm) {
+       try {
+         return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
+       } catch (xm) {
+         return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L590` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2284) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L590)

```diff
-   10885: (mm, Hm, Um) => {
+   13721: (mm, xm, Qm) => {
```

#### 57. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L592-L593` → after: `L2286-L2290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2286-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2286-L2290) · [Before (L592-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L592-L593)

```diff
-       c: () => Dm,
-       g: () => Lm,
+       b: () => Om,
+       d: () => Ym,
+       f: () => nm,
+       h: () => Km,
+       i: () => ym,
```

#### 58. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L595` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2292) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L595)

```diff
-       l: () => Pm
+       n: () => em
```

#### 59. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L597-L709` → after: `L2294-L2299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2294-L2299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2294-L2299) · [Before (L597-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L597-L709)

```diff
-     var dm = Um(17);
-     const xm = 1500,
-       Am = 1e3,
-       Dm = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(8682);
+ 
+     function Om(mm) {
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
+     }
```

#### 60. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L712` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2302) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L712)

```diff
-       return mm instanceof Error && Bm.has(mm.message) ? mm.message : void 0
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 61. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L716` → after: `L2307-L2312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2307-L2312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2307-L2312) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L716)

```diff
-       dm.l.Oh("hideBottomMessage", mm.text)
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
+     }
+     let cm = 0;
+ 
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 62. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L721-L726` → after: `L2317-L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2317-L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2317-L2340) · [Before (L721-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L721-L726)

```diff
-       const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
-       dm.l.Oh("showBottomMessage", {
-         message: mm.text,
-         timeoutLength: Um,
-         type: mm.type
-       })
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
+     }
+ 
+     function em(mm) {
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   13911: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om
+ ... (8 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L729` → after: `L2343-L2395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2343-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2343-L2395) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L729)

```diff
-   8607: (mm, Hm, Um) => {
+   13949: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       f: () => am
+     });
+     const am = "skyblockSkills",
+       Xm = "skills_test_gym"
+   },
+   8682: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Vm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
+       e: () => nm,
+       f: () => Xm,
+ ... (37 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L731` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2397) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L731)

```diff
-       return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
+       return Km.includes(mm)
```

#### 65. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L735` → after: `L2401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2401) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L735)

```diff
-       return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
+       return ym.includes(mm)
```

#### 66. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L737-L740` → after: `L2403-L2427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2403-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/131.js#L2403-L2427) · [Before (L737-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/131.js#L737-L740)

```diff
-     Um.d(Hm, {
-       d: () => xm,
-       h: () => dm
-     })
+     const Dm = ["global", "perLobby", "none"]
+   },
+   13920: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
+   },
+   13927: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
+   },
+   13934: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAALNJREFUGJWVj6EKwlAYhb87hnGCuM0ggnnPMLBqMK8YliwKJotZhFkEk2+wJ1j2BVZ9ARF2Nw0zi9cgk61c8LT/nMPHf8Rj1VFodC8EXVthmm4bgJcsCVOvUdoPLr+yKHdDdbiOdVAWrRizOuZxjJssAXiftwAUkcUpCAAwZkkfAHv9 … [truncated]
+   },
+   10127: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
+   },
+   10129: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   10854: (mm, Hm, Um) => {
+   10837: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L8-L9` → after: `L7-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L7-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L7-L398) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L8-L9)

```diff
-       h: () => bm,
-       j: () => Bm,
+       i: () => Dm,
+       l: () => tm,
+       p: () => bm,
+       q: () => um
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1469),
+       nm = Qm(2762),
+       gm = Qm(1835),
+       Ym = Qm(3758),
+       cm = Qm(2653),
+       Km = Qm(10845),
+       ym = Qm(10848),
+       em = Qm(10850),
+       Fm = Qm(1375);
+ ... (376 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L13` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L401) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L13)

```diff
-       u: () => Im,
+       s: () => um,
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L15` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L403) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L15)

```diff
-       y: () => Dm
+       w: () => nm
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L405-L406) · [Before (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L17-L18)

```diff
-     var dm = Um(151),
-       xm = Um(7828);
+     var am = Qm(135),
+       Xm = Qm(7844);
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L428) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L40)

```diff
-             colour: mm.teams && null !== Um.team && null !== (Pm = (0, dm.$)(Um.team)) && void 0 !== Pm ? Pm : null
+             colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L431) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L43)

```diff
-         Lm = null !== (Um = Bm.find((mm => mm.isLocal))) && void 0 !== Um ? Um : null,
+         cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L436) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L48)

```diff
-             const mm = null !== (Um = dm.team) && void 0 !== Um ? Um : "";
+             const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L483) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L95)

```diff
-       return !0 === mm.left ? mm.index + 1 : null !== (Hm = mm.place) && void 0 !== Hm ? Hm : mm.index + 1
+       return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L494) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L106)

```diff
-       return Am ? Object.entries((0, xm.j)(Am)) : null !== (dm = mm.cosmetics) && void 0 !== dm ? dm : []
+       return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L508) · [Before (L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L120)

```diff
-           return 0 !== (null !== (Um = Hm.stats[mm.key]) && void 0 !== Um ? Um : 0)
+           return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L524) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L136)

```diff
-   10866: (mm, Hm, Um) => {
+   10850: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L138-L139` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L526-L527) · [Before (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L138-L139)

```diff
-       b: () => Pm,
-       e: () => Lm
+       e: () => Ym,
+       g: () => cm
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L141` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L529) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L141)

```diff
-     var dm = Um(8607);
+     var am = Qm(8563);
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L156` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L544) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L156)

```diff
-       const xm = hm((0, dm.d)(Hm)),
+       const Xm = ym((0, am.e)(xm)),
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L161` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L549) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L161)

```diff
-         Dm = (0, dm.d)(mm);
+         nm = (0, am.e)(mm);
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L164-L165` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L552-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L552-L553) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L164-L165)

```diff
-         const mm = (0, dm.d)((0, dm.h)(Dm.map((mm => mm + (255 - mm) * Bm / 100))));
-         if (Am(mm)) return (0, dm.h)(mm)
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L178` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L566) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L178)

```diff
-   10970: (mm, Hm, Um) => {
+   10882: (mm, xm, Qm) => {
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L181` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L594-L595) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L181)

```diff
-       d: () => bm
+       l: () => Km,
+       o: () => Ym
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L183-L589` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L597) · [Before (L183-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L183-L589)

```diff
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(7897),
-       Dm = Um(7903),
-       Bm = Um(1471),
-       Pm = Um(1946),
-       Lm = Um(7679),
-       Fm = Um(1361);
- 
-     function hm(mm) {
-       let {
-         title: Hm,
-         owner: Um,
-         goBack: dm,
-         children: hm
-       } = mm;
- ... (391 more removed lines; see GitHub link above)
+     var am = Qm(23);
```

#### 21. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L708` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L716) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L708)

```diff
-       dm.l.Oh("hideBottomMessage", mm.text)
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 22. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L713-L714` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L721-L722) · [Before (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L713-L714)

```diff
-       const Um = null !== (Hm = mm.timeoutMs) && void 0 !== Hm ? Hm : "Error" === mm.type ? xm : Am;
-       dm.l.Oh("showBottomMessage", {
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
```

#### 23. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L721-L723` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L729-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L729-L731) · [Before (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L721-L723)

```diff
-   8607: (mm, Hm, Um) => {
-     function dm(mm) {
-       return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
+   8563: (mm, xm, Qm) => {
+     function am(mm) {
+       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 24. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L730-L731` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L738-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/132.js#L738-L739) · [Before (L730-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/132.js#L730-L731)

```diff
-       d: () => xm,
-       h: () => dm
+       e: () => Xm,
+       g: () => am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   8635: (mm, Hm, Um) => {
+   10845: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L6-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L6-L15) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L6-L7)

```diff
-       d: () => zm,
-       g: () => om
+       c: () => ym,
+       e: () => Dm,
+       i: () => em,
+       k: () => gm,
+       l: () => cm,
+       n: () => Km,
+       r: () => Fm,
+       s: () => um,
+       v: () => Vm,
+       w: () => nm
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L51` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L17-L19) · [Before (L9-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L9-L51)

```diff
-     var dm = Um(8639),
-       xm = Um(483);
-     const Am = 120,
-       Dm = 260,
-       Bm = 1.15,
-       Pm = 1.2,
-       Lm = 2,
-       Fm = 1.08,
-       hm = .8,
-       bm = .95,
-       am = 8,
-       km = "[\"')\\]\u300d\u300f\uff09]*",
-       Rm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${km}$`),
-       lm = new RegExp(`[?\uff1f]${km}$`),
-       Im = new RegExp(`[!\uff01]${km}$`),
-       Nm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (27 more removed lines; see GitHub link above)
+     var am = Qm(135),
+       Xm = Qm(7844);
+     const Om = 4;
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L54-L59` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L22) · [Before (L54-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L54-L59)

```diff
-       return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
-     }
- 
-     function Xm(mm) {
-       const Hm = mm.replace(/[^\p{L}]/gu, "");
-       return Hm.length >= 2 && Hm === Hm.toUpperCase() && Hm !== Hm.toLowerCase()
+       return Math.min(mm.winners.length, Om)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L64-L139` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L27-L40) · [Before (L64-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L64-L139)

```diff
-       const am = Hm && (0, dm.k)(Hm),
-         km = null !== (Um = null === am || void 0 === am ? void 0 : am.syllableMs) && void 0 !== Um ? Um : dm.b,
-         sm = function(mm) {
-           const Hm = [];
-           for (const dm of (0, xm.Jc)(mm))
-             if ("string" === typeof dm)
-               for (const mm of dm.split(/(\s+)/)) {
-                 if ("" === mm) continue;
-                 if (/^\s+$/.test(mm)) {
-                   Hm.push({
-                     kind: "space",
-                     text: mm
-                   });
-                   continue
-                 }
-                 if (!pm.test(mm)) {
- ... (60 more removed lines; see GitHub link above)
+       let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Om = new Set(mm.winnerIndices),
+         nm = new Set(mm.svpIndices),
+         gm = mm.players.map(((Qm, gm) => {
+           var Ym;
+           return {
+             ...Qm,
+             index: gm,
+             isLocal: null !== xm && Qm.id === xm,
+             isViewer: null !== Xm && Xm !== xm && Qm.id === Xm,
+             won: Om.has(gm),
+             isMvp: mm.mvpIndex === gm,
+             isSvp: nm.has(gm),
+             colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L154` → after: `L43-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L43-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L43-L72) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L154)

```diff
-         blips: jm
+         cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
+         Km = mm.teams ? function(mm) {
+           const xm = new Map;
+           for (const am of mm) {
+             var Qm;
+             const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
+             let Xm = xm.get(mm);
+             void 0 === Xm && (Xm = {
+               team: mm,
+               colour: am.colour,
+               won: !1,
+               rows: []
+             }, xm.set(mm, Xm)), Xm.won ||= am.won, Xm.rows.push(am)
+           }
+           return [...xm.values()]
+         }(gm) : [{
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L161-L164` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L76-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L76-L86) · [Before (L161-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L161-L164)

```diff
-     function nm(mm) {
-       if ("string" === typeof mm) return mm;
-       const Hm = Zm.f.get().getCurrentLanguageCode();
-       return (0, jm.z)(Hm, mm.translationKey, (0, jm.v)(mm.params, Cm.d.shown))
+     function Ym(mm, xm) {
+       switch (mm.outcome) {
+         case "coop":
+           return "coop";
+         case "draw":
+           return "draw";
+         case "noWinner":
+           return "over";
+         case "teamWin":
+           return null === xm ? "over" : xm.won ? "victory" : "defeat"
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L168-L173` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L90) · [Before (L168-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L168-L173)

```diff
-       const Hm = void 0 === mm.voice ? null : (0, dm.m)(mm.voice),
-         Um = Hm && (0, dm.k)(Hm);
-       return {
-         plan: tm(nm(mm.line), Um),
-         synth: Um
-       }
+       return mm.players.some((mm => null !== mm.place))
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L177-L183` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L94-L95) · [Before (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L177-L183)

```diff
-       const Hm = [];
-       let Um = [];
-       for (const [xm, Am] of mm.entries()) {
-         var dm;
-         "space" === Am.kind && (" " !== Am.text || "icon" !== (null === (dm = mm[xm + 1]) || void 0 === dm ? void 0 : dm.kind)) ? (Um.length > 0 && Hm.push(Um), Hm.push([Am]), Um = []) : Um.push(Am)
-       }
-       return Um.length > 0 && Hm.push(Um), Hm
+       var xm;
+       return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
```

#### 10. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L185-L230` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L97-L101) · [Before (L185-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L185-L230)

```diff
-   },
-   66051: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => CH
-     });
-     var dm = Um(44978),
-       xm = Um(4714),
-       Am = Um(10559),
-       Dm = Um(10466);
-     const Bm = Am.o.map((mm => {
-         const Hm = (0, Am.j)(mm.source, mm.reach).map((mm => Dm.k[mm].id)),
-           Um = "water" === mm.family;
-         return Object.freeze({
-           name: mm.kind,
-           family: mm.family,
-           reach: mm.reach,
- ... (30 more removed lines; see GitHub link above)
+     const ym = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
```

#### 11. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L233` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L104-L106) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L233)

```diff
-       return Hm && "water" === mm ? 2 : 0
+       var Qm, am;
+       const Om = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
+       return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
```

#### 12. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L236-L247` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L109) · [Before (L236-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L236-L247)

```diff
-     function bm() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : am() + 1,
-         Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.h,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Am.e;
-       const dm = new Uint8Array(mm);
-       for (const Am of Bm) {
-         const Dm = ("water" === Am.family ? 1 : 2) << 4,
-           Bm = Hm && "water" === Am.family ? 128 : 0,
-           Lm = Dm | Bm | hm(Am.family, Hm);
-         for (const Hm of [Am.stillId, Am.sourceId]) Hm < mm && (dm[Hm] = Lm);
-         for (const Hm of [Am.fallingId, ...Am.flowingIds]) Hm < mm && (dm[Hm] = Um ? Dm | Bm | 64 | ("flowing" !== (xm = Pm.get(Hm)).state ? 0 : 2 + Math.round(12 * xm.distance / xm.kind.reach)) : Lm)
-       }
+     function Fm(mm, xm) {
```

#### 13. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L249` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L111-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L111-L112) · [Before (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L249)

```diff
-       return dm
+       const am = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
+       return am || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
```

#### 14. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L252-L326` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L115-L116) · [Before (L252-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L252-L326)

```diff
-     function am() {
-       let mm = 0;
-       for (const Hm of Bm) mm = Math.max(mm, Hm.stillId, Hm.sourceId, Hm.fallingId, ...Hm.flowingIds);
-       return mm
-     }
-     var km = Um(66039),
-       Rm = Um(46124);
-     class lm {
-       constructor() {
-         this.bounds = new Int32Array(6 * Rm.i), this.next = new Float64Array(4 * Rm.i), this.sent = new Float64Array(4 * Rm.i), this.eT = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       Lb(mm, Hm, Um, dm, xm) {
-         this.midX = mm + dm / 2, this.midY = Hm + xm / 2, this.midZ = Um + dm / 2;
-         const Am = this.bounds;
-         for (let Dm = 0; Dm < Am.length; Dm += 6) Am[Dm] = Am[Dm + 1] = Am[Dm + 2] = 2147483647, Am[Dm + 3] = Am[Dm + 4] = Am[Dm + 5] = -2147483648
-       }
- ... (59 more removed lines; see GitHub link above)
+     function bm(mm, xm) {
+       return mm.advanced.map((mm => ({
```

#### 15. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L328-L334` → after: `L118-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L118-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L118-L122) · [Before (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L328-L334)

```diff
-         life: [sm, sm],
-         lift: -24,
-         hold: .7
-       };
- 
-     function cm(mm) {
-       return Math.sqrt(2 * (mm / 4 - pm) / 24)
+         columns: mm.columns.filter((mm => xm.some((xm => {
+           var Qm;
+           return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
+         }))))
+       }))).filter((mm => mm.columns.length > 0))
```

#### 16. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L338-L339` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L126-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L126-L128) · [Before (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L338-L339)

```diff
-       const Hm = Dm.k[mm];
-       return 0 !== mm && !Hm.model && !Hm.zb && !Hm.transTex
+       var xm;
+       const Qm = null === (xm = mm.winningGroup) || void 0 === xm ? void 0 : xm.rows;
+       return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Qm || void 0 === Qm ? void 0 : Qm.length) && !0 !== Qm[0].left ? Qm[0] : void 0
```

#### 17. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L341-L352` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L130) · [Before (L341-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L341-L352)

```diff
-     const tm = [(0, km.l)(0, ...Mm), (0, km.l)(.35, [228, 92, 24], [220, 84, 22]), (0, km.l)(.85, [206, 70, 18], [198, 64, 16]), (0, km.l)(1, [196, 62, 16], [188, 56, 14])],
-       jm = {
-         ...Km,
-         ramp: tm,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       Zm = [0, 0, 0];
-     var Cm = function(mm) {
-       return mm[mm.Free = 0] = "Free", mm[mm.Hanging = 1] = "Hanging", mm[mm.Falling = 2] = "Falling", mm
-     }(Cm || {});
+     const Dm = 3e3;
```

#### 18. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L354-L539` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L132-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L132-L133) · [Before (L354-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L354-L539)

```diff
-     function nm() {
-       return {
-         xs: new Int32Array(Nm),
-         ys: new Int32Array(Nm),
-         zs: new Int32Array(Nm),
-         ceilings: new Uint16Array(Nm)
-       }
-     }
-     class om {
-       constructor(mm, Hm) {
-         this.lava = mm, this.fluidColumn = Hm, this.hang = new km.h(Qm, 4, Zm), this.land = new km.h(jm, 4, Zm), this.falls = Array.from({
-           length: 33
-         }, ((mm, Hm) => new km.h(function(mm) {
-           if (0 === mm) return qm;
-           const Hm = cm(mm) + .05;
-           return {
- ... (170 more removed lines; see GitHub link above)
+     function um(mm) {
+       return "coop" !== mm.outcome
```

#### 19. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L541-L550` → after: `L135-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L135-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L135-L145) · [Before (L541-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L541-L550)

```diff
-     var Tm = Um(151),
-       em = Um(911);
-     const Sm = 20,
-       rm = 400,
-       gm = 17 / 7,
-       ym = 17 / 3,
-       Em = 64,
-       Vm = Math.ceil(5) + 1,
-       Wm = Math.ceil(2) + 1,
-       Om = Vm * Wm * Vm;
+   },
+   10850: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Ym,
+       g: () => cm
+     });
+     var am = Qm(8563);
+     const Xm = "#35436e",
+       Om = 3,
+       nm = "#35436e",
+       gm = 4.5;
```

#### 20. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L552-L770` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L147-L148) · [Before (L552-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L552-L770)

```diff
-     function fm(mm, Hm, Um, dm) {
-       const xm = Hm - mm[0],
-         Am = function(mm) {
-           const Hm = Math.abs(mm);
-           return Hm <= 3 ? Hm : 3 + (Hm - 3) * (mm > 0 ? ym : gm)
-         }(Um - mm[1]),
-         Dm = dm - mm[2];
-       return xm * xm + Am * Am + Dm * Dm
-     }
-     const Gm = new Uint8Array(65536);
-     for (const nH of function(mm) {
-         return Bm.filter((Hm => Hm.family === mm)).flatMap((mm => [mm.stillId, mm.sourceId, mm.fallingId, ...mm.flowingIds]))
-       }("lava")) Gm[nH] = 1;
-     class wm {
-       constructor(mm) {
-         this.ear = mm, this.cubes = new Int32Array(3 * Om).fill(2147483647), this.versions = new Float64Array(Om).fill(-1), this.readAt = new Float64Array(Om).fill(-1 / 0), this.counts = new Uint8Array(Om), this.tops = new Int8Array(Om * Em).fill(-1), this.ids = new Uint16Array(E … [truncated]
- ... (203 more removed lines; see GitHub link above)
+     function Ym(mm) {
+       return Km(mm, Xm, Om)
```

#### 21. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L777-L778` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L151-L152) · [Before (L777-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L777-L778)

```diff
-     function xH() {
-       return !0
+     function cm(mm) {
+       return Km(mm, nm, gm)
```

#### 22. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L781-L782` → after: `L155-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L155-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L155-L167) · [Before (L781-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L781-L782)

```diff
-     function AH(mm, Hm, Um, dm) {
-       return (mm - dm[0]) ** 2 + (Hm - dm[1]) ** 2 + (Um - dm[2]) ** 2
+     function Km(mm, xm, Qm) {
+       const Xm = ym((0, am.e)(xm)),
+         Om = mm => {
+           return xm = ym(mm), am = Xm, (Math.max(xm, am) + .05) / (Math.min(xm, am) + .05) >= Qm;
+           var xm, am
+         },
+         nm = (0, am.e)(mm);
+       if (Om(nm)) return mm;
+       for (let gm = 5; gm < 100; gm += 5) {
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
+       }
+       return "#ffffff"
```

#### 23. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L785-L786` → after: `L170-L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L170-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L170-L175) · [Before (L785-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L785-L786)

```diff
-     function DH(mm, Hm) {
-       mm[0] = Hm[0], mm[1] = Hm[1], mm[2] = Hm[2]
+     function ym(mm) {
+       const [xm, Qm, am] = mm.map((mm => {
+         const xm = mm / 255;
+         return xm <= .03928 ? xm / 12.92 : ((xm + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * xm + .7152 * Qm + .0722 * am
```

#### 24. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L789-L790` → after: `L192-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L192-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L192-L229) · [Before (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L789-L790)

```diff
-     function BH(mm, Hm) {
-       PH(mm, Hm[0] + .5, Hm[1] + 1, Hm[2] + .5)
+     function ym(mm) {
+       let {
+         title: xm,
+         owner: Qm,
+         goBack: am,
+         children: ym
+       } = mm;
+       const {
+         t: em
+       } = (0, gm.A)();
+       return (0, cm.c)(am), (0, Km.jsxs)("div", {
+         className: Xm()("MatchListPage", (0, Om.o)()),
+         children: [(0, Km.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Km.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+ ... (22 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L793-L794` → after: `L232-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L232-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L232-L239) · [Before (L793-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L793-L794)

```diff
-     function PH(mm, Hm, Um, dm) {
-       mm[0] = Hm, mm[1] = Um, mm[2] = dm
+     function em(mm) {
+       let {
+         children: xm
+       } = mm;
+       return (0, Km.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: xm
+       })
```

#### 26. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L798-L799` → after: `L261-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L261-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L261-L292) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L798-L799)

```diff
-       let [Hm, Um] = mm;
-       return Hm + Math.random() * (Um - Hm)
+       let {
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
+       } = mm;
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+           children: cm("matchHistory:savedMatches")
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L864-L865` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L295-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L295-L299) · [Before (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L864-L865)

```diff
-     function KH(mm, Hm) {
-       return Math.ceil((Hm * mm.life[1] + 1) * mm.count)
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 28. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L872-L873` → after: `L302-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L302-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L302-L384) · [Before (L872-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L872-L873)

```diff
-     function XH(mm, Hm, Um, dm, xm, Am, Dm) {
-       mm.xs[Hm] = Um, mm.ys[Hm] = dm, mm.zs[Hm] = xm, mm.blockIds[Hm] = Am, mm.surfaceYs[Hm] = Dm
+     function Vm(mm) {
+       let {
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
+       } = mm;
+       const {
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+ ... (67 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L877-L1000` → after: `L413-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L413-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L413-L455) · [Before (L877-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L877-L1000)

```diff
-       return {
-         xs: new Int32Array(bH),
-         ys: new Int32Array(bH),
-         zs: new Int32Array(bH),
-         blockIds: new Uint16Array(bH),
-         surfaceYs: new Float32Array(bH)
-       }
-     }
-     class jH {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = mm, this.sounds = Hm, this.lava = Gm, this.fluidColumn = bm(), this.embers = new km.h(kH, QH, NH), this.pops = new km.h(RH, qH, sH), this.popSmoke = new km.h(lH, cH, pH), this.smoke = new km.h(IH, vH, MH), this.drips = new om(this.lava, this.fluidColu … [truncated]
-       }
-       get sourceCount() {
-         return this.count
-       }
- ... (108 more removed lines; see GitHub link above)
+       var mm;
+       const {
+         t: xm
+       } = (0, Ym.A)(), Qm = (0, ym.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
+         urlId: km = ""
+       } = (0, Xm.C)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, bm.d)(), [Tm, rm] = (0, am.useState)({
+         status: "loading"
+       }), [dm, sm] = (0, am.useState)(0), Gm = (0, Om.o)().version, fm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         nm.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), gm.d.close({
+           gameState: "landingPage"
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1002` → after: `L457-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L457-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L457-L499) · [Before (L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1002)

```diff
-       }
+       }), [km, om, Sm, dm, Gm]);
+       const hm = "loaded" !== Tm.status || Sm ? null : Tm.profile,
+         Um = null !== (mm = null === hm || void 0 === hm ? void 0 : hm.player.name) && void 0 !== mm ? mm : null,
+         Nm = null !== Um && om.getPlayerName().toLowerCase() === Um.toLowerCase(),
+         {
+           clips: wm,
+           saver: Im,
+           sample: Em
+         } = (0, Pm.f)(Nm, null === hm ? null : (0, tm.S)(hm)),
+         Bm = (0, Jm.j)(null !== wm && void 0 !== wm ? wm : []),
+         pm = (0, um.i)(Zm.pathname),
+         lm = (0, Fm.l)(pm);
+       return (0, Am.jsxs)(Dm.h, {
+         title: xm("matchHistory:savedMatches"),
+         owner: null === Um || Nm ? null : Um,
+         goBack: lm,
+ ... (27 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1005` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L502) · [Before (L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1005)

```diff
-   66039: (mm, Hm, Um) => {
+   10860: (mm, xm, Qm) => {
```

#### 32. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1009` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L506-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L506-L508) · [Before (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1009)

```diff
-       l: () => xm
+       k: () => Fm,
+       n: () => ym,
+       p: () => em
```
