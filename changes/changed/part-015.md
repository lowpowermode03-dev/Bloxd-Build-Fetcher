# Changed — Bundle Modifications Report (Part 015 / 142)

- **Updated at**: `2026-12-31T04:02 JST`
- **Part**: `15 / 142` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (2872 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1238. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14768-L14769` → after: `L14768-L14769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14768-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14768-L14769) · [Before (L14768-L14769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14768-L14769)

```diff
-                 gameCategory: mm.gameCategory,
-                 eventType: mm.eventType,
+                 gameCategory: DD.gameCategory,
+                 eventType: DD.eventType,
```

#### 1239. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14772-L14776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14772-L14776)

```diff
-               share: Qm.share,
-               players: Qm.from.players * Math.min(1, xm > 0 && nm > 0 ? nm / xm : 1),
-               later: am
-             }), Xm = [Om.step, Om.mostLost, mm.lowestShare].filter((mm => null !== mm && Qm.includes(mm)));
-             return [...new Set(Xm)].map((mm => am(mm, Qm.slice(Qm.indexOf(mm) + 1).map((mm => am(mm, []))))))
+               share: aD.share,
+               players: aD.from.players * Math.min(1, ED > 0 && TD > 0 ? TD / ED : 1),
+               later: cD
+             }), mD = [kD.step, kD.mostLost, DD.lowestShare].filter((DD => null !== DD && aD.includes(DD)));
+             return [...new Set(mD)].map((DD => cD(DD, aD.slice(aD.indexOf(DD) + 1).map((DD => cD(DD, []))))))
```

#### 1240. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14781-L14798` → after: `L14781-L14798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14781-L14798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14781-L14798) · [Before (L14781-L14798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14781-L14798)

```diff
-         function Cu(mm, xm) {
-           const Qm = (0, AY.k)(mm);
-           return Qm.startsWith(`${xm}: `) ? Qm.slice(xm.length + 2) : null
-         }
- 
-         function Ru(mm, xm) {
-           var Qm, am;
-           const Xm = function(mm) {
-             var xm, Qm, am, Xm;
-             const Om = null !== (xm = null === (Qm = mm.playerTotals) || void 0 === Qm ? void 0 : Qm.playerTotals) && void 0 !== xm ? xm : {},
-               nm = null !== (am = null === (Xm = mm.flow) || void 0 === Xm ? void 0 : Xm.edges) && void 0 !== am ? am : [];
-             let gm = null;
-             return (0, AY.d)(Om, ((xm, Qm, am) => {
-               var Xm;
-               const Om = null === (Xm = mm.worldCode) || void 0 === Xm ? void 0 : Xm.events.find((mm => mm.isLiteralType && mm.eventType === Qm));
-               if (!Nu.test(Qm) || void 0 === Om || null !== Om.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function Eb(DD, ED) {
+           const aD = (0, Wn.i)(DD);
+           return aD.startsWith(`${ED}: `) ? aD.slice(ED.length + 2) : null
+         }
+ 
+         function ab(DD, ED) {
+           var aD, cD;
+           const mD = function(DD) {
+             var ED, aD, cD, mD;
+             const kD = null !== (ED = null === (aD = DD.playerTotals) || void 0 === aD ? void 0 : aD.playerTotals) && void 0 !== ED ? ED : {},
+               TD = null !== (cD = null === (mD = DD.flow) || void 0 === mD ? void 0 : mD.edges) && void 0 !== cD ? cD : [];
+             let vD = null;
+             return (0, Wn.c)(kD, ((ED, aD, cD) => {
+               var mD;
+               const kD = null === (mD = DD.worldCode) || void 0 === mD ? void 0 : mD.events.find((DD => DD.isLiteralType && DD.eventType === aD));
+               if (!xe.test(aD) || void 0 === kD || null !== kD.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1241. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14800-L14801` → after: `L14800-L14801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14800-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14800-L14801) · [Before (L14800-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14800-L14801)

```diff
-                     value: xm,
-                     players: Qm
+                     value: ED,
+                     players: aD
```

#### 1242. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14803-L14804` → after: `L14803-L14804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14803-L14804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14803-L14804) · [Before (L14803-L14804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14803-L14804)

```diff
-                 })).sort(((mm, xm) => xm.players - mm.players)),
-                 cm = new Map(Ym.map(((mm, xm) => {
+                 })).sort(((DD, ED) => ED.players - DD.players)),
+                 sD = new Map(nD.map(((DD, ED) => {
```

#### 1243. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14806-L14808` → after: `L14806-L14808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14806-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14806-L14808) · [Before (L14806-L14808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14806-L14808)

```diff
-                     value: Qm
-                   } = mm;
-                   return [Qm, xm]
+                     value: aD
+                   } = DD;
+                   return [aD, ED]
```

#### 1244. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14810` → after: `L14810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14810) · [Before (L14810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14810)

```diff
-                 Km = Ym.every((mm => {
+                 ID = nD.every((DD => {
```

#### 1245. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14812-L14814` → after: `L14812-L14814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14812-L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14812-L14814) · [Before (L14812-L14814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14812-L14814)

```diff
-                     value: xm
-                   } = mm;
-                   return Om.values.includes(xm)
+                     value: ED
+                   } = DD;
+                   return kD.values.includes(ED)
```

#### 1246. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14816) · [Before (L14816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14816)

```diff
-                 ym = Ym.slice(1).every(((mm, xm) => {
+                 uD = nD.slice(1).every(((DD, ED) => {
```

#### 1247. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14818-L14820` → after: `L14818-L14820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14818-L14820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14818-L14820) · [Before (L14818-L14820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14818-L14820)

```diff
-                     players: Qm
-                   } = mm;
-                   return Qm < Ym[xm].players
+                     players: aD
+                   } = DD;
+                   return aD < nD[ED].players
```

#### 1248. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14822-L14826` → after: `L14822-L14826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14822-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14822-L14826) · [Before (L14822-L14826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14822-L14826)

```diff
-                 em = nm.some((mm => {
-                   var xm, am;
-                   const Xm = cm.get(null !== (xm = Cu(mm.from, Qm)) && void 0 !== xm ? xm : ""),
-                     Om = cm.get(null !== (am = Cu(mm.to, Qm)) && void 0 !== am ? am : "");
-                   return void 0 !== Xm && void 0 !== Om && Xm > Om
+                 yD = TD.some((DD => {
+                   var ED, cD;
+                   const mD = sD.get(null !== (ED = Eb(DD.from, aD)) && void 0 !== ED ? ED : ""),
+                     kD = sD.get(null !== (cD = Eb(DD.to, aD)) && void 0 !== cD ? cD : "");
+                   return void 0 !== mD && void 0 !== kD && mD > kD
```

#### 1249. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14828-L14832` → after: `L14828-L14832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14828-L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14828-L14832) · [Before (L14828-L14832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14828-L14832)

```diff
-                 Fm = null === gm || Ym[0].players > gm.values[0].players;
-               Ym.length >= hu && Km && ym && !em && Fm && (gm = {
-                 gameCategory: xm,
-                 eventType: Qm,
-                 values: Ym
+                 SD = null === vD || nD[0].players > vD.values[0].players;
+               nD.length >= oe && ID && uD && !yD && SD && (vD = {
+                 gameCategory: ED,
+                 eventType: aD,
+                 values: nD
```

#### 1250. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14834-L14837` → after: `L14834-L14837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14834-L14837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14834-L14837) · [Before (L14834-L14837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14834-L14837)

```diff
-             })), gm
-           }(mm);
-           if (null === Xm) return [];
-           const Om = null !== (Qm = null === (am = mm.stats) || void 0 === am ? void 0 : am.rankingWindow.uniquePlayers) && void 0 !== Qm ? Qm : 0,
+             })), vD
+           }(DD);
+           if (null === mD) return [];
+           const kD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0,
```

#### 1251. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14839-L14845` → after: `L14839-L14845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14839-L14845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14839-L14845) · [Before (L14839-L14845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14839-L14845)

```diff
-               values: nm,
-               eventType: gm
-             } = Xm,
-             Ym = nm[0].players,
-             cm = {
-               gameCategory: Xm.gameCategory,
-               eventType: gm,
+               values: TD,
+               eventType: vD
+             } = mD,
+             nD = TD[0].players,
+             sD = {
+               gameCategory: mD.gameCategory,
+               eventType: vD,
```

#### 1252. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14848-L14853` → after: `L14848-L14853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14848-L14853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14848-L14853) · [Before (L14848-L14853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14848-L14853)

```diff
-             Km = nm.slice(1).flatMap(((mm, Qm) => {
-               const am = nm[Qm];
-               return am.players >= xm && am.players >= Ym * Eu ? [{
-                 from: am,
-                 to: mm,
-                 lost: am.players - mm.players
+             ID = TD.slice(1).flatMap(((DD, aD) => {
+               const cD = TD[aD];
+               return cD.players >= ED && cD.players >= nD * fe ? [{
+                 from: cD,
+                 to: DD,
+                 lost: cD.players - DD.players
```

#### 1253. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14856-L14858` → after: `L14856-L14858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14856-L14858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14856-L14858) · [Before (L14856-L14858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14856-L14858)

```diff
-             ym = (mm, xm) => ({
-               from: mm.from.value,
-               to: mm.to.value,
+             uD = (DD, ED) => ({
+               from: DD.from.value,
+               to: DD.to.value,
```

#### 1254. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14860-L14861` → after: `L14860-L14861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14860-L14861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14860-L14861) · [Before (L14860-L14861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14860-L14861)

```diff
-               fromPlayers: mm.from.players,
-               lost: mm.lost,
+               fromPlayers: DD.from.players,
+               lost: DD.lost,
```

#### 1255. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14864-L14868` → after: `L14864-L14868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14864-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14864-L14868) · [Before (L14864-L14868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14864-L14868)

```diff
-               selection: cm,
-               group: gm,
-               share: mm.to.players / mm.from.players,
-               players: mm.from.players * Math.min(1, Ym > 0 && Om > 0 ? Om / Ym : 1),
-               later: xm
+               selection: sD,
+               group: vD,
+               share: DD.to.players / DD.from.players,
+               players: DD.from.players * Math.min(1, nD > 0 && kD > 0 ? kD / nD : 1),
+               later: ED
```

#### 1256. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14870-L14875` → after: `L14870-L14875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14870-L14875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14870-L14875) · [Before (L14870-L14875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14870-L14875)

```diff
-             em = [...Km].sort(((mm, xm) => xm.lost - mm.lost))[0],
-             Fm = [...Km].sort(((mm, xm) => mm.to.players / mm.from.players - xm.to.players / xm.from.players))[0];
-           return [...new Set([em, Fm])].flatMap((mm => {
-             if (void 0 === mm) return [];
-             const xm = Km.slice(Km.indexOf(mm) + 1).map((mm => ym(mm, [])));
-             return [ym(mm, xm)]
+             yD = [...ID].sort(((DD, ED) => ED.lost - DD.lost))[0],
+             SD = [...ID].sort(((DD, ED) => DD.to.players / DD.from.players - ED.to.players / ED.from.players))[0];
+           return [...new Set([yD, SD])].flatMap((DD => {
+             if (void 0 === DD) return [];
+             const ED = ID.slice(ID.indexOf(DD) + 1).map((DD => uD(DD, [])));
+             return [uD(DD, ED)]
```

#### 1257. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14879` → after: `L14879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14879) · [Before (L14879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14879)

```diff
-         function Hu(mm, xm) {
+         function cb(DD, ED) {
```

#### 1258. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14881-L14887` → after: `L14881-L14887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14881-L14887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14881-L14887) · [Before (L14881-L14887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14881-L14887)

```diff
-             share: Qm,
-             players: am,
-             later: Xm,
-             ...Om
-           } = mm, nm = 1 - Qm - Iu;
-           return nm > 0 && am >= xm && Om.fromPlayers >= xm ? {
-             ...Om,
+             share: aD,
+             players: cD,
+             later: mD,
+             ...kD
+           } = DD, TD = 1 - aD - ze;
+           return TD > 0 && cD >= ED && kD.fromPlayers >= ED ? {
+             ...kD,
```

#### 1259. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14889` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14889) · [Before (L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14889)

```diff
-             score: nm * am
+             score: TD * cD
```

#### 1260. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14893-L14898` → after: `L14893-L14898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14893-L14898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14893-L14898) · [Before (L14893-L14898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14893-L14898)

```diff
-         function mP(mm, xm, Qm, am, Xm, Om) {
-           if (Qm.length < hu || Qm[0].players < am) return null;
-           const nm = Qm.slice(1).flatMap(((mm, xm) => {
-             const Om = Qm[xm],
-               nm = Xm > 0 ? Math.min(Om.players, Xm) : Om.players;
-             return Om.players >= am ? [(1 - Math.min(1, mm.players / Om.players) - Iu) * nm] : []
+         function mb(DD, ED, aD, cD, mD, kD) {
+           if (aD.length < oe || aD[0].players < cD) return null;
+           const TD = aD.slice(1).flatMap(((DD, ED) => {
+             const kD = aD[ED],
+               TD = mD > 0 ? Math.min(kD.players, mD) : kD.players;
+             return kD.players >= cD ? [(1 - Math.min(1, DD.players / kD.players) - ze) * TD] : []
```

#### 1261. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14902-L14919` → after: `L14902-L14919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14902-L14919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14902-L14919) · [Before (L14902-L14919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14902-L14919)

```diff
-             eventType: mm,
-             order: xm,
-             values: Qm.slice(0, Uu),
-             hasMore: Qm.length > Uu,
-             selection: Om,
-             score: (0, cm.L)(nm, 0)
-           }
-         }
- 
-         function xP(mm, xm, Qm) {
-           var am, Xm, Om, nm;
-           const gm = null !== (am = null === (Xm = mm.stats) || void 0 === Xm ? void 0 : Xm.rankingWindow.uniquePlayers) && void 0 !== am ? am : 0,
-             Ym = null !== (Om = null === (nm = xm.dropoff) || void 0 === nm ? void 0 : nm.mostAboveMedian) && void 0 !== Om ? Om : null;
-           if (null === Ym || gm < Qm) return null;
-           const cm = by(Ym);
-           if (null === cm.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: DD,
+             order: ED,
+             values: aD.slice(0, Le),
+             hasMore: aD.length > Le,
+             selection: kD,
+             score: (0, sD.O)(TD, 0)
+           }
+         }
+ 
+         function kb(DD, ED, aD) {
+           var cD, mD, kD, TD;
+           const vD = null !== (cD = null === (mD = DD.stats) || void 0 === mD ? void 0 : mD.rankingWindow.uniquePlayers) && void 0 !== cD ? cD : 0,
+             nD = null !== (kD = null === (TD = ED.dropoff) || void 0 === TD ? void 0 : TD.mostAboveMedian) && void 0 !== kD ? kD : null;
+           if (null === nD || vD < aD) return null;
+           const sD = by(nD);
+           if (null === sD.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1262. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14921-L14924` → after: `L14921-L14924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14921-L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14921-L14924) · [Before (L14921-L14924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14921-L14924)

```diff
-             minute: cm.minute,
-             ended: cm.endedPercent,
-             typicalEnded: cm.medianEndedPercent,
-             score: Km / 100 * gm
+             minute: sD.minute,
+             ended: sD.endedPercent,
+             typicalEnded: sD.medianEndedPercent,
+             score: ID / 100 * vD
```

#### 1263. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14928-L14929` → after: `L14928-L14929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14928-L14929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14928-L14929) · [Before (L14928-L14929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14928-L14929)

```diff
-         function QP(mm, xm) {
-           const Qm = 1 === mm.events.filter((mm => mm.eventType === xm.eventType)).length;
+         function Tb(DD, ED) {
+           const aD = 1 === DD.events.filter((DD => DD.eventType === ED.eventType)).length;
```

#### 1264. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14931-L14933` → after: `L14931-L14933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14931-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14931-L14933) · [Before (L14931-L14933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14931-L14933)

```diff
-             gameCategory: mm.gameCategoryId,
-             eventType: xm.eventType,
-             eventValue: Qm ? null : xm.eventValue
+             gameCategory: DD.gameCategoryId,
+             eventType: ED.eventType,
+             eventValue: aD ? null : ED.eventValue
```

#### 1265. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14937-L14941` → after: `L14937-L14941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14937-L14941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14937-L14941) · [Before (L14937-L14941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14937-L14941)

```diff
-         function aP(mm, xm) {
-           var Qm, am;
-           const Xm = null !== (Qm = null === (am = mm.stats) || void 0 === am ? void 0 : am.rankingWindow.uniquePlayers) && void 0 !== Qm ? Qm : 0,
-             Om = [...mm.heatmaps].sort(((mm, xm) => xm.players.totalCount - mm.players.totalCount))[0];
-           if (void 0 === Om || Xm < xm) return null;
+         function vb(DD, ED) {
+           var aD, cD;
+           const mD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0,
+             kD = [...DD.heatmaps].sort(((DD, ED) => ED.players.totalCount - DD.players.totalCount))[0];
+           if (void 0 === kD || mD < ED) return null;
```

#### 1266. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14943-L14950` → after: `L14943-L14950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14943-L14950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14943-L14950) · [Before (L14943-L14950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14943-L14950)

```diff
-             areas: nm,
-             total: gm
-           } = Ue(Om.players), Ym = nm[0];
-           if (void 0 === Ym || gm <= 0 || Ym.count / gm < pu) return null;
-           const cm = mm => ({
-               x: mm.x,
-               z: mm.z,
-               y: mm.busiestY
+             areas: TD,
+             total: vD
+           } = LS(kD.players), nD = TD[0];
+           if (void 0 === nD || vD <= 0 || nD.count / vD < he) return null;
+           const sD = DD => ({
+               x: DD.x,
+               z: DD.z,
+               y: DD.busiestY
```

#### 1267. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14952` → after: `L14952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14952) · [Before (L14952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14952)

```diff
-             Km = Ym.count / gm;
+             ID = nD.count / vD;
```

#### 1268. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14955-L14960` → after: `L14955-L14960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14955-L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14955-L14960) · [Before (L14955-L14960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14955-L14960)

```diff
-             category: Om.gameCategoryId,
-             square: cm(Ym),
-             share: Km,
-             next: nm.slice(1, 1 + Mu).filter((mm => mm.count / gm >= lu)).map((mm => ({
-               square: cm(mm),
-               share: mm.count / gm
+             category: kD.gameCategoryId,
+             square: sD(nD),
+             share: ID,
+             next: TD.slice(1, 1 + Ue).filter((DD => DD.count / vD >= Ye)).map((DD => ({
+               square: sD(DD),
+               share: DD.count / vD
```

#### 1269. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14963` → after: `L14963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14963) · [Before (L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14963)

```diff
-               gameCategory: Om.gameCategoryId,
+               gameCategory: kD.gameCategoryId,
```

#### 1270. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14967-L14983` → after: `L14967-L14983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14967-L14983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14967-L14983) · [Before (L14967-L14983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14967-L14983)

```diff
-             score: (Km - pu) * Xm
-           }
-         }
-         const XP = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           OP = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function nP(mm, xm) {
-           var Qm, am, Xm, Om;
-           if (! function(mm) {
-               var xm, Qm, am, Xm;
-               const Om = mm.worldCode;
-               return [...(null !== (xm = null === Om || void 0 === Om ? void 0 : Om.functions) && void 0 !== xm ? xm : []).map((mm => mm.name)), ...(null !== (Qm = null === Om || void 0 === Om ? void 0 : Om.constants) && void 0 !== Qm ? Qm : []).map((mm => mm.name)), ...(null !== … [truncated]
-             }(mm)) return null;
-           const nm = mm.heatmaps.some((mm => mm.players.totalCount > 0 || mm.events.some((mm => mm.heatmap.totalCount > 0)))),
-             gm = mm.missing.some((mm => wu.test(mm)));
-           if ((null !== (Qm = null === (am = mm.flow) || void 0 === am ? void 0 : am.edges.length) && void 0 !== Qm ? Qm : 0) > 0 || xm.progressions.length > 0 || nm || gm) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (ID - he) * mD
+           }
+         }
+         const nb = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           sb = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function Ib(DD, ED) {
+           var aD, cD, mD, kD;
+           if (! function(DD) {
+               var ED, aD, cD, mD;
+               const kD = DD.worldCode;
+               return [...(null !== (ED = null === kD || void 0 === kD ? void 0 : kD.functions) && void 0 !== ED ? ED : []).map((DD => DD.name)), ...(null !== (aD = null === kD || void 0 === kD ? void 0 : kD.constants) && void 0 !== aD ? aD : []).map((DD => DD.name)), ...(null !== … [truncated]
+             }(DD)) return null;
+           const TD = DD.heatmaps.some((DD => DD.players.totalCount > 0 || DD.events.some((DD => DD.heatmap.totalCount > 0)))),
+             vD = DD.missing.some((DD => ie.test(DD)));
+           if ((null !== (aD = null === (cD = DD.flow) || void 0 === cD ? void 0 : cD.edges.length) && void 0 !== aD ? aD : 0) > 0 || ED.progressions.length > 0 || TD || vD) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1271. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14986` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14986) · [Before (L14986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14986)

```diff
-             line: LK(mm.worldCode, Ym),
+             line: Dy(DD.worldCode, nD),
```

#### 1272. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L14991-L15004` → after: `L14991-L15004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R14991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L14991-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L14991-L15004) · [Before (L14991-L15004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L14991-L15004)

```diff
-         function gP(mm) {
-           var xm, Qm, am, Xm;
-           const Om = Ze(mm),
-             nm = null !== (xm = null === (Qm = mm.stats) || void 0 === Qm ? void 0 : Qm.rankingWindow.uniquePlayers) && void 0 !== xm ? xm : 0,
-             gm = nm >= fu && nm < Gu,
-             Ym = gm ? fu : Gu,
-             cm = function(mm, xm) {
-               return mm.flatMap((mm => {
-                 const Qm = Hu(mm, xm);
-                 if (null === Qm) return [];
-                 const am = mm.later.map((mm => Hu(mm, xm))).filter((mm => null !== mm && mm.lost >= Qm.lost * Wu)).sort(((mm, xm) => xm.lost - mm.lost))[0];
-                 return [void 0 === am ? Qm : {
-                   ...Qm,
-                   next: am
+         function ub(DD) {
+           var ED, aD, cD, mD;
+           const kD = tS(DD),
+             TD = null !== (ED = null === (aD = DD.stats) || void 0 === aD ? void 0 : aD.rankingWindow.uniquePlayers) && void 0 !== ED ? ED : 0,
+             vD = TD >= Xe && TD < Re,
+             nD = vD ? Xe : Re,
+             sD = function(DD, ED) {
+               return DD.flatMap((DD => {
+                 const aD = cb(DD, ED);
+                 if (null === aD) return [];
+                 const cD = DD.later.map((DD => cb(DD, ED))).filter((DD => null !== DD && DD.lost >= aD.lost * ge)).sort(((DD, ED) => ED.lost - DD.lost))[0];
+                 return [void 0 === cD ? aD : {
+                   ...aD,
+                   next: cD
```

#### 1273. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15006-L15011` → after: `L15006-L15011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15006-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15006-L15011) · [Before (L15006-L15011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15006-L15011)

```diff
-               })).sort(((mm, xm) => xm.score - mm.score)).slice(0, iu)
-             }([...Lu(mm, Om, Ym), ...Ru(mm, Ym)], Ym),
-             Km = null !== (am = gm ? function(mm, xm, Qm) {
-               var am, Xm;
-               const Om = Fy(null !== (am = null === (Xm = mm.playerTotals) || void 0 === Xm ? void 0 : Xm.playerTotals) && void 0 !== am ? am : {}, xm)[0];
-               if (void 0 === Om) return null;
+               })).sort(((DD, ED) => ED.score - DD.score)).slice(0, pe)
+             }([...Db(DD, kD, nD), ...ab(DD, nD)], nD),
+             ID = null !== (cD = vD ? function(DD, ED, aD) {
+               var cD, mD;
+               const kD = ey(null !== (cD = null === (mD = DD.playerTotals) || void 0 === mD ? void 0 : mD.playerTotals) && void 0 !== cD ? cD : {}, ED)[0];
+               if (void 0 === kD) return null;
```

#### 1274. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15013-L15014)

```diff
-                 eventType: nm
-               } = Om, gm = Om.values.map((mm => {
+                 eventType: TD
+               } = kD, vD = kD.values.map((DD => {
```

#### 1275. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15016-L15018)

```diff
-                   value: xm,
-                   players: Qm
-                 } = mm;
+                   value: ED,
+                   players: aD
+                 } = DD;
```

#### 1276. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15020-L15021)

```diff
-                   name: qu(nm, xm),
-                   players: Qm
+                   name: Oe(TD, ED),
+                   players: aD
```

#### 1277. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15023-L15025` → after: `L15023-L15025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15023-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15023-L15025) · [Before (L15023-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15023-L15025)

```diff
-               })), Ym = {
-                 gameCategory: Om.gameCategory,
-                 eventType: nm,
+               })), nD = {
+                 gameCategory: kD.gameCategory,
+                 eventType: TD,
```

#### 1278. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15027-L15029` → after: `L15027-L15029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15027-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15027-L15029) · [Before (L15027-L15029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15027-L15029)

```diff
-               }, cm = mP(nm, "number", gm, xm, Qm, Ym), Km = Om.steps.filter((mm => mm.from.players >= ju && 1 - mm.share > Iu)).sort(((mm, xm) => mm.share - xm.share || xm.lost - mm.lost))[0];
-               return "ladder" !== (null === cm || void 0 === cm ? void 0 : cm.kind) || void 0 === Km ? cm : {
-                 ...cm,
+               }, sD = mb(TD, "number", vD, ED, aD, nD), ID = kD.steps.filter((DD => DD.from.players >= Ze && 1 - DD.share > ze)).sort(((DD, ED) => DD.share - ED.share || ED.lost - DD.lost))[0];
+               return "ladder" !== (null === sD || void 0 === sD ? void 0 : sD.kind) || void 0 === ID ? sD : {
+                 ...sD,
```

#### 1279. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15031-L15035` → after: `L15031-L15035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15031-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15031-L15035) · [Before (L15031-L15035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15031-L15035)

```diff
-                   from: qu(nm, Km.from.value),
-                   to: qu(nm, Km.to.value),
-                   fromPlayers: Km.from.players,
-                   reached: Km.reached,
-                   isOrLater: Km.reached > Km.to.players
+                   from: Oe(TD, ID.from.value),
+                   to: Oe(TD, ID.to.value),
+                   fromPlayers: ID.from.players,
+                   reached: ID.reached,
+                   isOrLater: ID.reached > ID.to.players
```

#### 1280. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15038-L15045` → after: `L15038-L15045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15038-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15038-L15045) · [Before (L15038-L15045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15038-L15045)

```diff
-             }(mm, Ym, nm) : null) && void 0 !== am ? am : 0 === cm.length ? function(mm, xm, Qm) {
-               var am, Xm;
-               let Om = null;
-               const nm = null !== (am = null === (Xm = mm.playerTotals) || void 0 === Xm ? void 0 : Xm.playerTotals) && void 0 !== am ? am : {};
-               return (0, AY.d)(nm, ((mm, am, Xm) => {
-                 if (!Nu.test(am)) return;
-                 const nm = mP(am, "players", Object.entries(Xm).map((mm => {
-                   let [xm, Qm] = mm;
+             }(DD, nD, TD) : null) && void 0 !== cD ? cD : 0 === sD.length ? function(DD, ED, aD) {
+               var cD, mD;
+               let kD = null;
+               const TD = null !== (cD = null === (mD = DD.playerTotals) || void 0 === mD ? void 0 : mD.playerTotals) && void 0 !== cD ? cD : {};
+               return (0, Wn.c)(TD, ((DD, cD, mD) => {
+                 if (!xe.test(cD)) return;
+                 const TD = mb(cD, "players", Object.entries(mD).map((DD => {
+                   let [ED, aD] = DD;
```

#### 1281. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15047-L15048` → after: `L15047-L15048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15047-L15048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15047-L15048) · [Before (L15047-L15048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15047-L15048)

```diff
-                     name: xm,
-                     players: Qm
+                     name: ED,
+                     players: aD
```

#### 1282. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15050-L15052` → after: `L15050-L15052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15050-L15052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15050-L15052) · [Before (L15050-L15052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15050-L15052)

```diff
-                 })).sort(((mm, xm) => xm.players - mm.players)), xm, Qm, {
-                   gameCategory: mm,
-                   eventType: am,
+                 })).sort(((DD, ED) => ED.players - DD.players)), ED, aD, {
+                   gameCategory: DD,
+                   eventType: cD,
```

#### 1283. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15055-L15067` → after: `L15055-L15067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15055-L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15055-L15067) · [Before (L15055-L15067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15055-L15067)

```diff
-                 "ladder" === (null === nm || void 0 === nm ? void 0 : nm.kind) && (null === Om || nm.values[0].players > Om.values[0].players) && (Om = nm)
-               })), Om
-             }(mm, Ym, nm) : null,
-             ym = null === Km ? cm : [Km],
-             em = xP(mm, Om, Ym),
-             Fm = null !== (Xm = function(mm, xm) {
-               var Qm, am;
-               const Xm = null !== (Qm = null === (am = mm.stats) || void 0 === am ? void 0 : am.rankingWindow.uniquePlayers) && void 0 !== Qm ? Qm : 0;
-               if (Xm < xm) return null;
-               let Om = null;
-               for (const nm of mm.heatmaps)
-                 for (const Qm of nm.events) {
-                   if (!(0, Uc.h)(Qm.eventType) || null !== (0, JY.h)(Qm.eventType, Qm.eventValue, mm.worldCode)) continue;
+                 "ladder" === (null === TD || void 0 === TD ? void 0 : TD.kind) && (null === kD || TD.values[0].players > kD.values[0].players) && (kD = TD)
+               })), kD
+             }(DD, nD, TD) : null,
+             uD = null === ID ? sD : [ID],
+             yD = kb(DD, kD, nD),
+             SD = null !== (mD = function(DD, ED) {
+               var aD, cD;
+               const mD = null !== (aD = null === (cD = DD.stats) || void 0 === cD ? void 0 : cD.rankingWindow.uniquePlayers) && void 0 !== aD ? aD : 0;
+               if (mD < ED) return null;
+               let kD = null;
+               for (const TD of DD.heatmaps)
+                 for (const aD of TD.events) {
+                   if (!(0, LI.m)(aD.eventType) || null !== (0, bn.f)(aD.eventType, aD.eventValue, DD.worldCode)) continue;
```

#### 1284. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15069-L15072` → after: `L15069-L15072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15069-L15072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15069-L15072) · [Before (L15069-L15072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15069-L15072)

```diff
-                     areas: am,
-                     total: Xm
-                   } = Ue(Qm.heatmap), gm = am[0];
-                   void 0 === gm || Xm < xm || gm.count / Xm < pu || null !== Om && gm.count <= Om.count || (Om = {
+                     areas: cD,
+                     total: mD
+                   } = LS(aD.heatmap), vD = cD[0];
+                   void 0 === vD || mD < ED || vD.count / mD < he || null !== kD && vD.count <= kD.count || (kD = {
```

#### 1285. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15074` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15074) · [Before (L15074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15074)

```diff
-                     category: nm.gameCategoryId,
+                     category: TD.gameCategoryId,
```

#### 1286. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15076-L15078` → after: `L15076-L15078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15076-L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15076-L15078) · [Before (L15076-L15078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15076-L15078)

```diff
-                       x: gm.x,
-                       z: gm.z,
-                       y: gm.busiestY
+                       x: vD.x,
+                       z: vD.z,
+                       y: vD.busiestY
```

#### 1287. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15080-L15083` → after: `L15080-L15083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15080-L15083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15080-L15083) · [Before (L15080-L15083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15080-L15083)

```diff
-                     count: gm.count,
-                     total: Xm,
-                     death: "" === Qm.eventValue ? null : `${Qm.eventType}: ${Qm.eventValue}`,
-                     selection: QP(nm, Qm)
+                     count: vD.count,
+                     total: mD,
+                     death: "" === aD.eventValue ? null : `${aD.eventType}: ${aD.eventValue}`,
+                     selection: Tb(TD, aD)
```

#### 1288. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15086-L15088` → after: `L15086-L15088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15086-L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15086-L15088) · [Before (L15086-L15088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15086-L15088)

```diff
-               return null === Om ? null : {
-                 ...Om,
-                 score: (Om.count / Om.total - pu) * Xm
+               return null === kD ? null : {
+                 ...kD,
+                 score: (kD.count / kD.total - he) * mD
```

#### 1289. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15090-L15101` → after: `L15090-L15101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15090-L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15090-L15101) · [Before (L15090-L15101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15090-L15101)

```diff
-             }(mm, Ym)) && void 0 !== Xm ? Xm : aP(mm, Ym),
-             bm = null !== em && (0 === ym.length || em.score > ym[0].score) ? [em, ...ym] : ym,
-             Vm = (null === Fm ? bm : [...bm, Fm]).map((mm => gm ? {
-               ...mm,
-               fewPlayers: nm
-             } : mm)),
-             Dm = nP(mm, Om);
-           return null === Dm ? Vm : [...Vm, Dm]
-         }
- 
-         function YP(mm) {
-           return ` ${mm.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const vP=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function cP(mm,xm){const Qm=YP(xm);switch(mm.kind){case"step":{const xm=function(mm){var xm,Qm;return null!==(xm … [truncated]
+             }(DD, nD)) && void 0 !== mD ? mD : vb(DD, nD),
+             CD = null !== yD && (0 === uD.length || yD.score > uD[0].score) ? [yD, ...uD] : uD,
+             FD = (null === SD ? CD : [...CD, SD]).map((DD => vD ? {
+               ...DD,
+               fewPlayers: TD
+             } : DD)),
+             jD = Ib(DD, kD);
+           return null === jD ? FD : [...FD, jD]
+         }
+ 
+         function yb(DD) {
+           return ` ${DD.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Sb=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Cb(DD,ED){const aD=yb(ED);switch(DD.kind){case"step":{const ED=function(DD){var ED,aD;return null!==(ED … [truncated]
```

#### 1290. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15103) · [Before (L15103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15103)

```diff
-             xm[1]
+             ED[1]
```

#### 1291. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15106` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15106) · [Before (L15106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15106)

```diff
-             xm[2]
+             ED[2]
```

#### 1292. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15108` → after: `L15108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15108) · [Before (L15108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15108)

```diff
-           `]}(mm).some((mm=>function(mm,xm){const Qm=YP(xm).trim();return""!==Qm&&mm.includes(`
+           `]}(DD).some((DD=>function(DD,ED){const aD=yb(ED).trim();return""!==aD&&DD.includes(`
```

#### 1293. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15110` → after: `L15110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15110) · [Before (L15110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15110)

```diff
-             Qm
+             aD
```

#### 1294. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15112) · [Before (L15112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15112)

```diff
-           `)}(Qm,mm)));return am(mm.to)||am(mm.from)&&null!==xm&&Qm.includes(`
+           `)}(aD,DD)));return cD(DD.to)||cD(DD.from)&&null!==ED&&aD.includes(`
```

#### 1295. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15114` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15114) · [Before (L15114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15114)

```diff
-             xm
+             ED
```

#### 1296. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15116` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15116) · [Before (L15116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15116)

```diff
-           `)}case"deaths":case"place":{const{square:Qm}=mm;return function(mm){return[...mm.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((mm=>({x:Number(mm[1]),z:Number(mm[2])})))}(xm).some((mm=>function(mm,xm){return mm.x>=xm.x&&mm.x<xm.x+se&&mm.z>=x … [truncated]
+           `)}case"deaths":case"place":{const{square:aD}=DD;return function(DD){return[...DD.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((DD=>({x:Number(DD[1]),z:Number(DD[2])})))}(ED).some((DD=>function(DD,ED){return DD.x>=ED.x&&DD.x<ED.x+JS&&DD.z>=E … [truncated]
```

#### 1297. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15118` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15118) · [Before (L15118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15118)

```diff
-             am
+             cD
```

#### 1298. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15122) · [Before (L15122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15122)

```diff
-             am
+             cD
```

#### 1299. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15126` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15126) · [Before (L15126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15126)

```diff
-             am
+             cD
```

#### 1300. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15130` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15130) · [Before (L15130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15130)

```diff
-             am
+             cD
```

#### 1301. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15134) · [Before (L15134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15134)

```diff
-             mm
+             DD
```

#### 1302. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15136) · [Before (L15136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15136)

```diff
-           `)))}}}function KP(mm,xm,Qm){if("young"===Qm){var am;const Qm=[mm.reduce(((mm,xm)=>"unseen"!==xm.kind&&(null===mm||xm.score>mm.score)?xm:mm),null),null!==(am=mm.find((mm=>"unseen"===mm.kind)))&&void 0!==am?am:null].find((mm=>null!==mm&&!cP(mm,xm)));return void 0===Qm||n … [truncated]
+           `)))}}}function Fb(DD,ED,aD){if("young"===aD){var cD;const aD=[DD.reduce(((DD,ED)=>"unseen"!==ED.kind&&(null===DD||ED.score>DD.score)?ED:DD),null),null!==(cD=DD.find((DD=>"unseen"===DD.kind)))&&void 0!==cD?cD:null].find((DD=>null!==DD&&!Cb(DD,ED)));return void 0===aD||n … [truncated]
```

#### 1303. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15138) · [Before (L15138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15138)

```diff
-             mm
+             DD
```

#### 1304. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15141) · [Before (L15141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15141)

```diff
-             am[2]
+             cD[2]
```

#### 1305. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15145) · [Before (L15145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15145)

```diff
-             mm
+             DD
```

#### 1306. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15148) · [Before (L15148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15148)

```diff
-             xm
+             ED
```

#### 1307. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15152` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15152) · [Before (L15152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15152)

```diff
-             mm.x
+             DD.x
```

#### 1308. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15155) · [Before (L15155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15155)

```diff
-             mm.x + Qm
+             DD.x + aD
```

#### 1309. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15157) · [Before (L15157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15157)

```diff
-             mm.z
+             DD.z
```

#### 1310. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15160) · [Before (L15160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15160)

```diff
-             mm.z + Qm
+             DD.z + aD
```

#### 1311. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15163) · [Before (L15163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15163)

```diff
-             xm ? ` (height y ${mm.y})` : ""
+             ED ? ` (height y ${DD.y})` : ""
```

#### 1312. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15167) · [Before (L15167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15167)

```diff
-             mm.x + xm
+             DD.x + ED
```

#### 1313. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15169` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15169) · [Before (L15169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15169)

```diff
-             mm.z + xm
+             DD.z + ED
```

#### 1314. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15173) · [Before (L15173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15173)

```diff
-             xm("deaths")
+             ED("deaths")
```

#### 1315. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15175` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15175) · [Before (L15175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15175)

```diff
-           `];const Qm=mm.indexOf(": "),am=-1===Qm?null:function(mm){const xm=mm.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((mm=>""!==mm));return xm.length>0&&xm.length<=3&&xm.every((mm=>/^[A-Za-z]+$/.test(mm)&&!/^[a-z]{3,}ed$/i.test(mm)&&!VP.test(mm.toLowerCase()) … [truncated]
+           `];const aD=DD.indexOf(": "),cD=-1===aD?null:function(DD){const ED=DD.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((DD=>""!==DD));return ED.length>0&&ED.length<=3&&ED.every((DD=>/^[A-Za-z]+$/.test(DD)&&!/^[a-z]{3,}ed$/i.test(DD)&&!Wb.test(DD.toLowerCase()) … [truncated]
```

#### 1316. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15177) · [Before (L15177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15177)

```diff
-             xm("deaths logged as")
+             ED("deaths logged as")
```

#### 1317. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15181) · [Before (L15181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15181)

```diff
-             am
+             cD
```

#### 1318. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15184) · [Before (L15184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15184)

```diff
-             xm("deaths")
+             ED("deaths")
```

#### 1319. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15188) · [Before (L15188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15188)

```diff
-             mm.to
+             DD.to
```

#### 1320. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15191` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15191) · [Before (L15191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15191)

```diff
-             Qm("or later")
+             aD("or later")
```

#### 1321. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15195) · [Before (L15195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15195)

```diff
-             (0, lO.e)(mm.group)
+             (0, fk.d)(DD.group)
```

#### 1322. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15197) · [Before (L15197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15197)

```diff
-             mm.from
+             DD.from
```

#### 1323. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15200) · [Before (L15200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15200)

```diff
-             mm.to
+             DD.to
```

#### 1324. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15204) · [Before (L15204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15204)

```diff
-             (0, lO.j)(mm.lost)
+             (0, fk.j)(DD.lost)
```

#### 1325. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15207` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15207) · [Before (L15207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15207)

```diff
-             Qm("of the")
+             aD("of the")
```

#### 1326. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15210) · [Before (L15210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15210)

```diff
-             (0, lO.j)(mm.fromPlayers)
+             (0, fk.j)(DD.fromPlayers)
```

#### 1327. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15213` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15213) · [Before (L15213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15213)

```diff
-             Qm("players who reached")
+             aD("players who reached")
```

#### 1328. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15216) · [Before (L15216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15216)

```diff
-             mm.from
+             DD.from
```

#### 1329. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15219` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15219) · [Before (L15219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15219)

```diff
-             Qm("didn't reach")
+             aD("didn't reach")
```

#### 1330. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15222` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15222) · [Before (L15222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15222)

```diff
-             Xm
+             mD
```

#### 1331. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15224) · [Before (L15224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15224)

```diff
-             Ym
+             nD
```

#### 1332. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15227` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15227) · [Before (L15227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15227)

```diff
-             Om
+             kD
```

#### 1333. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15230` → after: `L15230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15230) · [Before (L15230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15230)

```diff
-             Qm("in 100 players who get to")
+             aD("in 100 players who get to")
```

#### 1334. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15233) · [Before (L15233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15233)

```diff
-             mm.from
+             DD.from
```

#### 1335. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15236) · [Before (L15236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15236)

```diff
-             Qm("don't get to")
+             aD("don't get to")
```

#### 1336. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15239) · [Before (L15239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15239)

```diff
-             Xm
+             mD
```

#### 1337. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15243) · [Before (L15243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15243)

```diff
-             Om
+             kD
```

#### 1338. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15246) · [Before (L15246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15246)

```diff
-             Qm("of every 100 players who reach")
+             aD("of every 100 players who reach")
```

#### 1339. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15249) · [Before (L15249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15249)

```diff
-             mm.from
+             DD.from
```

#### 1340. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15251) · [Before (L15251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15251)

```diff
-             (0, lO.j)(mm.fromPlayers)
+             (0, fk.j)(DD.fromPlayers)
```

#### 1341. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15253) · [Before (L15253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15253)

```diff
-             Qm("don't reach")
+             aD("don't reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15256` → after: `L15256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15256) · [Before (L15256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15256)

```diff
-             Xm
+             mD
```

#### 1343. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15258` → after: `L15258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15258) · [Before (L15258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15258)

```diff
-             (0, lO.j)(mm.fromPlayers - mm.lost)
+             (0, fk.j)(DD.fromPlayers - DD.lost)
```

#### 1344. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15260) · [Before (L15260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15260)

```diff
-             Ym
+             nD
```

#### 1345. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15264` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15264) · [Before (L15264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15264)

```diff
-             Om
+             kD
```

#### 1346. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15267` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15267) · [Before (L15267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15267)

```diff
-             Qm("of every 100 players who reach")
+             aD("of every 100 players who reach")
```

#### 1347. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15270) · [Before (L15270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15270)

```diff
-             mm.from
+             DD.from
```

#### 1348. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15273` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15273) · [Before (L15273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15273)

```diff
-             Qm("don't reach")
+             aD("don't reach")
```

#### 1349. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15276` → after: `L15276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15276) · [Before (L15276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15276)

```diff
-             Xm
+             mD
```

#### 1350. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15278) · [Before (L15278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15278)

```diff
-               (0, lO.j)(mm.lost)
+               (0, fk.j)(DD.lost)
```

#### 1351. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15281` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15281) · [Before (L15281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15281)

```diff
-               Qm("of")
+               aD("of")
```

#### 1352. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15284` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15284) · [Before (L15284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15284)

```diff
-               (0, lO.j)(mm.fromPlayers)
+               (0, fk.j)(DD.fromPlayers)
```

#### 1353. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15286) · [Before (L15286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15286)

```diff
-               Ym
+               nD
```

#### 1354. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15289) · [Before (L15289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15289)

```diff
-             Qm("in")
+             aD("in")
```

#### 1355. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15292) · [Before (L15292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15292)

```diff
-             mm.category
+             DD.category
```

#### 1356. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15296) · [Before (L15296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15296)

```diff
-             (0, lO.j)(mm.count)
+             (0, fk.j)(DD.count)
```

#### 1357. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15299) · [Before (L15299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15299)

```diff
-             Qm("of")
+             aD("of")
```

#### 1358. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15302) · [Before (L15302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15302)

```diff
-             (0, lO.j)(mm.total)
+             (0, fk.j)(DD.total)
```

#### 1359. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15304` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15304) · [Before (L15304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15304)

```diff
-           `:null,nm=yP(mm.count,mm.total),gm=DP(mm.death,Qm);return xm?{label:2*mm.count>mm.total?Qm("Most deaths"):Qm("Many deaths"),parts:[null!==Om&&void 0!==Om?Om:`
+           `:null,TD=jb(DD.count,DD.total),vD=wb(DD.death,aD);return ED?{label:2*DD.count>DD.total?aD("Most deaths"):aD("Many deaths"),parts:[null!==kD&&void 0!==kD?kD:`
```

#### 1360. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15306) · [Before (L15306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15306)

```diff
-             nm
+             TD
```

#### 1361. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15309) · [Before (L15309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15309)

```diff
-             Qm("in 100")
+             aD("in 100")
```

#### 1362. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15313` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15313) · [Before (L15313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15313)

```diff
-             Qm("happen near")
+             aD("happen near")
```

#### 1363. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15316) · [Before (L15316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15316)

```diff
-             bP(mm.square)
+             bb(DD.square)
```

#### 1364. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15319) · [Before (L15319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15319)

```diff
-             Xm
+             mD
```

#### 1365. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15323) · [Before (L15323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15323)

```diff
-             Qm("Death hotspot")
+             aD("Death hotspot")
```

#### 1366. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15326) · [Before (L15326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15326)

```diff
-             Xm
+             mD
```

#### 1367. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15328` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15328) · [Before (L15328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15328)

```diff
-           `,parts:[null!==Om&&void 0!==Om?Om:`
+           `,parts:[null!==kD&&void 0!==kD?kD:`
```

#### 1368. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15330) · [Before (L15330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15330)

```diff
-             nm
+             TD
```

#### 1369. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15333) · [Before (L15333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15333)

```diff
-             Qm("of every 100")
+             aD("of every 100")
```

#### 1370. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15337` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15337) · [Before (L15337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15337)

```diff
-             Xm
+             mD
```

#### 1371. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15340) · [Before (L15340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15340)

```diff
-             Qm("in the past week happened at")
+             aD("in the past week happened at")
```

#### 1372. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15343) · [Before (L15343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15343)

```diff
-             FP(mm.square)
+             eb(DD.square)
```

#### 1373. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15347) · [Before (L15347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15347)

```diff
-             Qm("in")
+             aD("in")
```

#### 1374. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15350) · [Before (L15350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15350)

```diff
-             mm.category
+             DD.category
```

#### 1375. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15354` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15354) · [Before (L15354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15354)

```diff
-             Qm("near")
+             aD("near")
```

#### 1376. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15357) · [Before (L15357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15357)

```diff
-             bP(mm.square)
+             bb(DD.square)
```

#### 1377. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15360` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15360) · [Before (L15360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15360)

```diff
-             am
+             cD
```

#### 1378. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15362) · [Before (L15362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15362)

```diff
-             Xm
+             mD
```

#### 1379. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15365` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15365) · [Before (L15365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15365)

```diff
-             Qm("in 100 minutes of play")
+             aD("in 100 minutes of play")
```

#### 1380. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15369` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15369) · [Before (L15369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15369)

```diff
-             FP(xm, !1)
+             eb(ED, !1)
```

#### 1381. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15371) · [Before (L15371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15371)

```diff
-               yP(am, 1)
+               jb(cD, 1)
```

#### 1382. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15374` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15374) · [Before (L15374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15374)

```diff
-               Qm("of 100")
+               aD("of 100")
```

#### 1383. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15377) · [Before (L15377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15377)

```diff
-             Qm("Busiest place")
+             aD("Busiest place")
```

#### 1384. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15380` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15380) · [Before (L15380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15380)

```diff
-             am
+             cD
```

#### 1385. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15384` → after: `L15384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15384) · [Before (L15384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15384)

```diff
-             FP(mm.square)
+             eb(DD.square)
```

#### 1386. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15386) · [Before (L15386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15386)

```diff
-             Qm("with")
+             aD("with")
```

#### 1387. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15389) · [Before (L15389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15389)

```diff
-             Xm
+             mD
```

#### 1388. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15392) · [Before (L15392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15392)

```diff
-             Qm("of every 100 minutes played")
+             aD("of every 100 minutes played")
```

#### 1389. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15395) · [Before (L15395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15395)

```diff
-             0 === Om.length ? "" : `; ${Qm("next busiest")}: ${Om.join(", ")}`
+             0 === kD.length ? "" : `; ${aD("next busiest")}: ${kD.join(", ")}`
```

#### 1390. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15399) · [Before (L15399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15399)

```diff
-             am
+             cD
```

#### 1391. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15401) · [Before (L15401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15401)

```diff
-             (0, lO.j)(Xm)
+             (0, fk.j)(mD)
```

#### 1392. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15404) · [Before (L15404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15404)

```diff
-             0 === xm ? ` ${Qm("players")}` : ""
+             0 === ED ? ` ${aD("players")}` : ""
```

#### 1393. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15408` → after: `L15408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15408) · [Before (L15408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15408)

```diff
-             Qm("Players per")
+             aD("Players per")
```

#### 1394. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15411) · [Before (L15411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15411)

```diff
-             mm.eventType
+             DD.eventType
```

#### 1395. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15414) · [Before (L15414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15414)

```diff
-             Qm("event")
+             aD("event")
```

#### 1396. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15418` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15418) · [Before (L15418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15418)

```diff
-             Qm("Players at each")
+             aD("Players at each")
```

#### 1397. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15421) · [Before (L15421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15421)

```diff
-             mm.eventType
+             DD.eventType
```

#### 1398. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15424) · [Before (L15424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15424)

```diff
-             eP(Om.from, Om.to)
+             Vb(kD.from, kD.to)
```

#### 1399. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15427` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15427) · [Before (L15427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15427)

```diff
-             Om.isOrLater ? ` ${Qm("or later")}` : ""
+             kD.isOrLater ? ` ${aD("or later")}` : ""
```

#### 1400. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15430` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15430) · [Before (L15430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15430)

```diff
-             Qm("loses the most")
+             aD("loses the most")
```

#### 1401. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15432` → after: `L15432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15432) · [Before (L15432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15432)

```diff
-             (0, lO.j)(Om.fromPlayers)
+             (0, fk.j)(kD.fromPlayers)
```

#### 1402. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15435) · [Before (L15435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15435)

```diff
-             (0, lO.j)(Om.reached)
+             (0, fk.j)(kD.reached)
```

#### 1403. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15438) · [Before (L15438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15438)

```diff
-             Qm("players")
+             aD("players")
```

#### 1404. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15442` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15442) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15442)

```diff
-             Xm
+             mD
```

#### 1405. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15444` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15444) · [Before (L15444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15444)

```diff
-             xm.join(", ")
+             ED.join(", ")
```

#### 1406. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15447) · [Before (L15447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15447)

```diff
-             mm.hasMore ? ", \u2026" : ""
+             DD.hasMore ? ", \u2026" : ""
```

#### 1407. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15450) · [Before (L15450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15450)

```diff
-             nm
+             TD
```

#### 1408. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15454` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15454) · [Before (L15454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15454)

```diff
-             Xm
+             mD
```

#### 1409. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15457) · [Before (L15457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15457)

```diff
-             Qm("This line, first inside")
+             aD("This line, first inside")
```

#### 1410. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15460) · [Before (L15460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15460)

```diff
-             Qm("would log it")
+             aD("would log it")
```

#### 1411. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15463` → after: `L15463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15463) · [Before (L15463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15463)

```diff
-             Qm("between minute")
+             aD("between minute")
```

#### 1412. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15466) · [Before (L15466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15466)

```diff
-             mm.minute - 1
+             DD.minute - 1
```

#### 1413. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15469) · [Before (L15469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15469)

```diff
-             Qm("and")
+             aD("and")
```

#### 1414. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15472) · [Before (L15472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15472)

```diff
-             mm.minute
+             DD.minute
```

#### 1415. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15476) · [Before (L15476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15476)

```diff
-             Qm("Minute")
+             aD("Minute")
```

#### 1416. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15479) · [Before (L15479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15479)

```diff
-             mm.minute
+             DD.minute
```

#### 1417. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15483) · [Before (L15483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15483)

```diff
-             mm.ended
+             DD.ended
```

#### 1418. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15486) · [Before (L15486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15486)

```diff
-             Qm("in 100 plays end")
+             aD("in 100 plays end")
```

#### 1419. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15489) · [Before (L15489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15489)

```diff
-             am
+             cD
```

#### 1420. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15491` → after: `L15491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15491) · [Before (L15491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15491)

```diff
-             Qm("most games")
+             aD("most games")
```

#### 1421. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15493) · [Before (L15493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15493)

```diff
-             mm.typicalEnded
+             DD.typicalEnded
```

#### 1422. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15496) · [Before (L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15496)

```diff
-             mm.ended
+             DD.ended
```

#### 1423. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15499) · [Before (L15499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15499)

```diff
-             Qm("of every 100 sessions end")
+             aD("of every 100 sessions end")
```

#### 1424. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15502) · [Before (L15502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15502)

```diff
-             am
+             cD
```

#### 1425. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15505) · [Before (L15505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15505)

```diff
-             Qm("in a typical Bloxd game")
+             aD("in a typical Bloxd game")
```

#### 1426. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15507) · [Before (L15507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15507)

```diff
-             mm.typicalEnded
+             DD.typicalEnded
```

#### 1427. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15510) · [Before (L15510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15510)

```diff
-             Qm("do")
+             aD("do")
```

#### 1428. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15514) · [Before (L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15514)

```diff
-             Qm("Only")
+             aD("Only")
```

#### 1429. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15517) · [Before (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15517)

```diff
-             (0, lO.j)(mm.fewPlayers)
+             (0, fk.j)(DD.fewPlayers)
```

#### 1430. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15520) · [Before (L15520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15520)

```diff
-             Qm("players this week, so this is a hint.")
+             aD("players this week, so this is a hint.")
```

#### 1431. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15524` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15524) · [Before (L15524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15524)

```diff
-             Qm("Only")
+             aD("Only")
```

#### 1432. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15527) · [Before (L15527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15527)

```diff
-             (0, lO.j)(mm.fewPlayers)
+             (0, fk.j)(DD.fewPlayers)
```

#### 1433. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15530) · [Before (L15530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15530)

```diff
-             Qm("players this week, so this is a hint:")
+             aD("players this week, so this is a hint:")
```

#### 1434. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15534) · [Before (L15534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15534)

```diff
-             nm
+             TD
```

#### 1435. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15537) · [Before (L15537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15537)

```diff
-             Xm
+             mD
```

#### 1436. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15539) · [Before (L15539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15539)

```diff
-           `,...Om]:[nm,...am.parts]}}function tP(mm,xm){var Qm,am;const Xm=null!==(Qm=null===(am=mm.stats)||void 0===am?void 0:am.rankingWindow.uniquePlayers)&&void 0!==Qm?Qm:0;return mm.heatmaps.flatMap((Qm=>Qm.events.flatMap((am=>{if(!(0,Uc.h)(am.eventType)||null!==(0,JY.h)(am. … [truncated]
+           `,...kD]:[TD,...cD.parts]}}function Pb(DD,ED){var aD,cD;const mD=null!==(aD=null===(cD=DD.stats)||void 0===cD?void 0:cD.rankingWindow.uniquePlayers)&&void 0!==aD?aD:0;return DD.heatmaps.flatMap((aD=>aD.events.flatMap((cD=>{if(!(0,LI.m)(cD.eventType)||null!==(0,bn.f)(cD. … [truncated]
```

#### 1437. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15541) · [Before (L15541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15541)

```diff
-             am.eventType
+             cD.eventType
```

#### 1438. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15543) · [Before (L15543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15543)

```diff
-             am.eventValue
+             cD.eventValue
```

#### 1439. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15545) · [Before (L15545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15545)

```diff
-           `,selection:QP(Qm,am),score:(gm.count/nm-pu)*Xm}]}))))}function JP(mm){var xm,Qm;if((null!==(xm=null===(Qm=mm.stats)||void 0===Qm?void 0:Qm.rankingWindow.uniquePlayers)&&void 0!==xm?xm:0)<Gu)return[];const am=xP(mm,Ze(mm),Gu),Xm=aP(mm,Gu);return[...null===am?[]:[am],... … [truncated]
+           `,selection:Tb(aD,cD),score:(vD.count/TD-he)*mD}]}))))}function Nb(DD){var ED,aD;if((null!==(ED=null===(aD=DD.stats)||void 0===aD?void 0:aD.rankingWindow.uniquePlayers)&&void 0!==ED?ED:0)<Re)return[];const cD=kb(DD,tS(DD),Re),mD=vb(DD,Re);return[...null===cD?[]:[cD],... … [truncated]
```

#### 1440. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15547) · [Before (L15547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15547)

```diff
-             xm[Qm - 1]
+             ED[aD - 1]
```

#### 1441. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15550) · [Before (L15550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15550)

```diff
-             mm
+             DD
```

#### 1442. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15552) · [Before (L15552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15552)

```diff
-           `])).some((mm=>kP.test(mm)))&&!xm.some((mm=>oP.test(mm)))}((0,AY.k)(mm.to))&&mm.players>=ZP&&mm.players>=mm.fromPlayers*AP));if(1!==Xm.length)return null;const[Om]=Xm;return{step:xm.from,fromPlayers:Om.fromPlayers,event:(0,AY.k)(Om.to),players:Om.players}}function rP(mm … [truncated]
+           `])).some((DD=>Kb.test(DD)))&&!ED.some((DD=>Hb.test(DD)))}((0,Wn.i)(DD.to))&&DD.players>=tb&&DD.players>=DD.fromPlayers*Gb));if(1!==mD.length)return null;const[kD]=mD;return{step:ED.from,fromPlayers:kD.fromPlayers,event:(0,Wn.i)(kD.to),players:kD.players}}function qb(DD … [truncated]
```

#### 1443. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15554-L15555` → after: `L15554-L15555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15554-L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15554-L15555) · [Before (L15554-L15555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15554-L15555)

```diff
-             nm.params[Xm]
-           })`;return WK(Om,nm.callback,nm.params[xm],Qm,gm,am)}}function lP(mm){return xm=>{const Qm=LK(xm,[]);return null!==Qm&&mm.test(Qm.code)?Qm:null}}const MP=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),iP=new Set(["e … [truncated]
+             TD.params[mD]
+           })`;return gu(kD,TD.callback,TD.params[ED],aD,vD,cD)}}function Yb(DD){return ED=>{const aD=Dy(ED,[]);return null!==aD&&DD.test(aD.code)?aD:null}}const Ub=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),pb=new Set(["e … [truncated]
```

#### 1444. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15557) · [Before (L15557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15557)

```diff
-             xm("and")
+             ED("and")
```

#### 1445. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15559) · [Before (L15559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15559)

```diff
-           `:", "],{code:Qm}]))}const xt=3;const Qt=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Xt=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,Ot=3,nt=.15,gt=5,Yt=.1,vt=3,ct=3,Kt=2;function yt( … [truncated]
+           `:", "],{code:aD}]))}const kW=3;const TW=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,vW=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,nW=3,sW=.15,IW=5,uW=.1,yW=3,SW=3,CW=2;function FW( … [truncated]
```

#### 1446. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15561) · [Before (L15561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15561)

```diff
-             mm
+             DD
```

#### 1447. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15564) · [Before (L15564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15564)

```diff
-             xm
+             ED
```

#### 1448. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15566` → after: `L15566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15566) · [Before (L15566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15566)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function bt(mm,xm){return mm.filter((mm=>mm.fromPlayers>=Math.max(gt,xm*Yt)&&1-mm.reached/mm.fromPlayers>nt)).sort(((mm,xm)=>mm.reached/mm.fromPlayers-xm.reached/xm.fromPlayers||xm.fromPlayers-xm.reached-(mm.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function eW(DD,ED){return DD.filter((DD=>DD.fromPlayers>=Math.max(IW,ED*uW)&&1-DD.reached/DD.fromPlayers>sW)).sort(((DD,ED)=>DD.reached/DD.fromPlayers-ED.reached/ED.fromPlayers||ED.fromPlayers-ED.reached-(DD.fro … [truncated]
```

#### 1449. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15568` → after: `L15568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15568) · [Before (L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15568)

```diff
-             Ym.from.split(" / ").slice(0, -1).join(" / ")
+             nD.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1450. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15570) · [Before (L15570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15570)

```diff
-             mm.type
+             DD.type
```

#### 1451. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15572) · [Before (L15572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15572)

```diff
-           `,am=null!==(nm=Om.get(Qm))&&void 0!==nm?nm:{steps:[],firstPlayers:0,lastFrom:Ym.from,lastNumber:-1/0};am.steps.push({from:et(Ym.from),to:et(Ym.to),fromPlayers:Ym.fromPlayers,reached:Ym.players,isEnd:!1}),am.firstPlayers=Math.max(am.firstPlayers,Ym.fromPlayers),xm.to>am … [truncated]
+           `,cD=null!==(TD=kD.get(aD))&&void 0!==TD?TD:{steps:[],firstPlayers:0,lastFrom:nD.from,lastNumber:-1/0};cD.steps.push({from:jW(nD.from),to:jW(nD.to),fromPlayers:nD.fromPlayers,reached:nD.players,isEnd:!1}),cD.firstPlayers=Math.max(cD.firstPlayers,nD.fromPlayers),ED.to>cD … [truncated]
```

#### 1452. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15574` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15574) · [Before (L15574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15574)

```diff
-             xm.type
+             ED.type
```

#### 1453. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15577` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15577) · [Before (L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15577)

```diff
-             xm.value
+             ED.value
```

#### 1454. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15579-L15580` → after: `L15579-L15580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15579-L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15579-L15580) · [Before (L15579-L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15579-L15580)

```diff
-           `)})),Qm=void 0===mm?Ym.steps:[...Ym.steps,{from:et(mm.from),to:et(mm.to),fromPlayers:mm.fromPlayers,reached:mm.players,isEnd:!0}];Qm.length>=Ot&&Ym.firstPlayers>=xm&&(null===gm||Ym.firstPlayers>gm.firstPlayers)&&(gm={steps:Qm,firstPlayers:Ym.firstPlayers})}return gm}(m … [truncated]
-             xm.toLocaleString("en-US")
+           `)})),aD=void 0===DD?nD.steps:[...nD.steps,{from:jW(DD.from),to:jW(DD.to),fromPlayers:DD.fromPlayers,reached:DD.players,isEnd:!0}];aD.length>=nW&&nD.firstPlayers>=ED&&(null===vD||nD.firstPlayers>vD.firstPlayers)&&(vD={steps:aD,firstPlayers:nD.firstPlayers})}return vD}(D … [truncated]
+             ED.toLocaleString("en-US")
```

#### 1455. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15582) · [Before (L15582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15582)

```diff
-             xm
+             ED
```

#### 1456. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15585) · [Before (L15585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15585)

```diff
-             Qm(mm.fromPlayers)
+             aD(DD.fromPlayers)
```

#### 1457. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15588-L15589` → after: `L15588-L15589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15588-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15588-L15589) · [Before (L15588-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15588-L15589)

```diff
-             Qm(mm.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,MO.e)(xm,am,(0,MO.k)("\\d,.")).length>0}(mm,Qm))).slice(0,"young"===am?0:xF(am)?Kt:ct)}function Zt(mm,xm,Qm,am){const Xm=xF(Qm),Om=xm[0]===mm.steps[0],nm=am(Om?"Hardest steps":"Next hardest steps"),gm="week"===mm.since?am("past week") … [truncated]
+             aD(DD.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,lk.g)(ED,cD,(0,lk.j)("\\d,.")).length>0}(DD,aD))).slice(0,"young"===cD?0:kC(cD)?CW:SW)}function GW(DD,ED,aD,cD){const mD=kC(aD),kD=ED[0]===DD.steps[0],TD=cD(kD?"Hardest steps":"Next hardest steps"),vD="week"===DD.since?cD("past week") … [truncated]
```

#### 1458. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15591` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15591) · [Before (L15591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15591)

```diff
-             nm
+             TD
```

#### 1459. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15593) · [Before (L15593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15593)

```diff
-             gm
+             vD
```

#### 1460. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15596) · [Before (L15596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15596)

```diff
-             am("get to")
+             cD("get to")
```

#### 1461. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15599) · [Before (L15599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15599)

```diff
-             xm.to
+             ED.to
```

#### 1462. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15603) · [Before (L15603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15603)

```diff
-             mm.isFew ? `${(0,lO.j)(Om)} ${am("of the")} ${(0,lO.j)(xm.fromPlayers)}` : `${nm=Om,gm=xm.fromPlayers,String(nm>0?Math.max(1,Math.round(nm/gm*100)):0)} ${am("in 100")}`
+             DD.isFew ? `${(0,fk.j)(kD)} ${cD("of the")} ${(0,fk.j)(ED.fromPlayers)}` : `${TD=kD,vD=ED.fromPlayers,String(TD>0?Math.max(1,Math.round(TD/vD*100)):0)} ${cD("in 100")}`
```

#### 1463. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15606) · [Before (L15606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15606)

```diff
-             am("players who get to")
+             cD("players who get to")
```

#### 1464. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15609) · [Before (L15609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15609)

```diff
-             xm.from
+             ED.from
```

#### 1465. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15612) · [Before (L15612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15612)

```diff
-             am("don't")
+             cD("don't")
```

#### 1466. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15615) · [Before (L15615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15615)

```diff
-             Xm
+             mD
```

#### 1467. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15619` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15619) · [Before (L15619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15619)

```diff
-             Math.round(Om / xm.fromPlayers * 100)
+             Math.round(kD / ED.fromPlayers * 100)
```

#### 1468. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15622` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15622) · [Before (L15622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15622)

```diff
-             (0, lO.j)(xm.fromPlayers)
+             (0, fk.j)(ED.fromPlayers)
```

#### 1469. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15625` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15625) · [Before (L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15625)

```diff
-             (0, lO.j)(xm.reached)
+             (0, fk.j)(ED.reached)
```

#### 1470. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15628` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15628) · [Before (L15628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15628)

```diff
-             am("players")
+             cD("players")
```

#### 1471. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15630) · [Before (L15630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15630)

```diff
-               cm
+               sD
```

#### 1472. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15633-L15634` → after: `L15633-L15634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15633-L15634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15633-L15634) · [Before (L15633-L15634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15633-L15634)

```diff
-               am("get no further")
-             }) `,Ym]}}))}}const kt=10,ot=.25,St=.9,Tt=20,rt=.15,dt=5,st=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,Gt=3,ft=3,ht=2,Ut=5,Nt=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               cD("get no further")
+             }) `,nD]}}))}}const tW=10,KW=.25,HW=.9,QW=20,rW=.15,qW=5,BW=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,JW=3,RW=3,XW=2,oW=5,LW=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15636) · [Before (L15636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15636)

```diff
-             mm.eventType
+             DD.eventType
```

#### 1474. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15639` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15639) · [Before (L15639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15639)

```diff
-             Qm
+             aD
```

#### 1475. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15641` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15641) · [Before (L15641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15641)

```diff
-           `))})))return null;const xm=Object.fromEntries(mm.values.map((mm=>{let{value:xm,players:Qm}=mm;return[xm,Qm]}))),Qm=Fy({[mm.gameCategory]:{[mm.eventType]:xm}},dt)[0];if(void 0===Qm)return null;const am=Qm.steps.filter((mm=>mm.from.players>=dt&&1-mm.share>rt)).sort(((mm, … [truncated]
+           `))})))return null;const ED=Object.fromEntries(DD.values.map((DD=>{let{value:ED,players:aD}=DD;return[ED,aD]}))),aD=ey({[DD.gameCategory]:{[DD.eventType]:ED}},qW)[0];if(void 0===aD)return null;const cD=aD.steps.filter((DD=>DD.from.players>=qW&&1-DD.share>rW)).sort(((DD, … [truncated]
```

#### 1476. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15643) · [Before (L15643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15643)

```diff
-             Vm
+             FD
```

#### 1477. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15645) · [Before (L15645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15645)

```diff
-             Dm
+             jD
```

#### 1478. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15647` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15647) · [Before (L15647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15647)

```diff
-           `);var Vm,Dm;const um="numbers"===Km.kind?"eventValues":"spot"===Km.kind?"heatmap":"playersPerEvent";return[{name:bm,eventType:xm.eventType,players:gm,names:Et(xm.eventType,xm.values.map((mm=>{let{value:xm}=mm;return xm}))),valueKeys:xm.values.flatMap((mm=>{let{value:xm … [truncated]
+           `);var FD,jD;const VD="numbers"===ID.kind?"eventValues":"spot"===ID.kind?"heatmap":"playersPerEvent";return[{name:CD,eventType:ED.eventType,players:vD,names:zW(ED.eventType,ED.values.map((DD=>{let{value:ED}=DD;return ED}))),valueKeys:ED.values.flatMap((DD=>{let{value:ED … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15649` → after: `L15649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15649) · [Before (L15649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15649)

```diff
-             (0, lO.J)(xm)
+             (0, fk.C)(ED)
```

#### 1480. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15651` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15651) · [Before (L15651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15651)

```diff
-           `;return mm.names.some((mm=>{const xm=(0,lO.J)(mm);return""!==xm&&(Qm.includes(`
+           `;return DD.names.some((DD=>{const ED=(0,fk.C)(DD);return""!==ED&&(aD.includes(`
```

#### 1481. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15653) · [Before (L15653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15653)

```diff
-             xm
+             ED
```

#### 1482. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15657) · [Before (L15657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15657)

```diff
-             xm
+             ED
```

#### 1483. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15661` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15661) · [Before (L15661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15661)

```diff
-             xm
+             ED
```

#### 1484. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15663) · [Before (L15663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15663)

```diff
-           es `))}))}function Mt(mm,xm){const Qm=mm.valueKeys.length<=xm.valueKeys.length?mm:xm,am=new Set(Qm===mm?xm.valueKeys:mm.valueKeys),Xm=Qm.valueKeys.filter((mm=>am.has(mm))).length;return Xm>0&&2*Xm>=Qm.valueKeys.length}function it(mm,xm,Qm){const am="young"===xm,Xm={stat … [truncated]
+           es `))}))}function YW(DD,ED){const aD=DD.valueKeys.length<=ED.valueKeys.length?DD:ED,cD=new Set(aD===DD?ED.valueKeys:DD.valueKeys),mD=aD.valueKeys.filter((DD=>cD.has(DD))).length;return mD>0&&2*mD>=aD.valueKeys.length}function UW(DD,ED,aD){const cD="young"===ED,mD={stat … [truncated]
```

#### 1485. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15665) · [Before (L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15665)

```diff
-             Wt(mm, am, Om, Qm)
+             pW(DD, cD, kD, aD)
```

#### 1486. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15669) · [Before (L15669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15669)

```diff
-             (0, lO.j)(Xm.players)
+             (0, fk.j)(mD.players)
```

#### 1487. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15672) · [Before (L15672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15672)

```diff
-             am("players so far")
+             cD("players so far")
```

#### 1488. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15676` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15676) · [Before (L15676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15676)

```diff
-             (0, lO.j)(Xm.players)
+             (0, fk.j)(mD.players)
```

#### 1489. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15679` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15679) · [Before (L15679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15679)

```diff
-             am("players sent it")
+             cD("players sent it")
```

#### 1490. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15682) · [Before (L15682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15682)

```diff
-             Qm
+             aD
```

#### 1491. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15686` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15686) · [Before (L15686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15686)

```diff
-             Xm
+             mD
```

#### 1492. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15688) · [Before (L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15688)

```diff
-             (0, lO.j)(Om)
+             (0, fk.j)(kD)
```

#### 1493. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15691) · [Before (L15691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15691)

```diff
-             0 === Qm || xm ? ` ${am("players")}` : ""
+             0 === aD || ED ? ` ${cD("players")}` : ""
```

#### 1494. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15695` → after: `L15695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15695) · [Before (L15695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15695)

```diff
-             mm.join(", ")
+             DD.join(", ")
```

#### 1495. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15698` → after: `L15698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15698) · [Before (L15698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15698)

```diff
-             Xm.hasMore ? ", \u2026" : ""
+             mD.hasMore ? ", \u2026" : ""
```

#### 1496. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15702` → after: `L15702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15702) · [Before (L15702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15702)

```diff
-             Om
+             kD
```

#### 1497. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15704) · [Before (L15704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15704)

```diff
-             Qm
+             aD
```

#### 1498. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15707) · [Before (L15707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15707)

```diff
-             Om
+             kD
```

#### 1499. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15709` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15709) · [Before (L15709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15709)

```diff
-               Qm
+               aD
```

#### 1500. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15712` → after: `L15712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15712) · [Before (L15712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15712)

```diff
-               Xm.isFirstAndLast ? "" : `, ${am("most first")}`
+               mD.isFirstAndLast ? "" : `, ${cD("most first")}`
```

#### 1501. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15715) · [Before (L15715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15715)

```diff
-             Xm.to
+             mD.to
```

#### 1502. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15718) · [Before (L15718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15718)

```diff
-             am("or later")
+             cD("or later")
```

#### 1503. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15722` → after: `L15722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15722) · [Before (L15722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15722)

```diff
-             (0, lO.j)(Xm.fromPlayers)
+             (0, fk.j)(mD.fromPlayers)
```

#### 1504. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15725) · [Before (L15725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15725)

```diff
-             am("players got to")
+             cD("players got to")
```

#### 1505. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15728) · [Before (L15728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15728)

```diff
-             Xm.from
+             mD.from
```

#### 1506. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15730) · [Before (L15730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15730)

```diff
-             am("only")
+             cD("only")
```

#### 1507. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15733` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15733) · [Before (L15733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15733)

```diff
-             (0, lO.j)(Xm.reached)
+             (0, fk.j)(mD.reached)
```

#### 1508. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15736` → after: `L15736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15736) · [Before (L15736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15736)

```diff
-             am("got to")
+             cD("got to")
```

#### 1509. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15739` → after: `L15739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15739) · [Before (L15739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15739)

```diff
-             mm
+             DD
```

#### 1510. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15741` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15741) · [Before (L15741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15741)

```diff
-             Qm
+             aD
```

#### 1511. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15744` → after: `L15744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15744) · [Before (L15744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15744)

```diff
-             Xm.from
+             mD.from
```

#### 1512. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15747` → after: `L15747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15747) · [Before (L15747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15747)

```diff
-             mm
+             DD
```

#### 1513. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15750` → after: `L15750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15750) · [Before (L15750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15750)

```diff
-             am("loses the most")
+             cD("loses the most")
```

#### 1514. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15752` → after: `L15752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15752) · [Before (L15752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15752)

```diff
-             (0, lO.j)(Xm.fromPlayers)
+             (0, fk.j)(mD.fromPlayers)
```

#### 1515. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15755) · [Before (L15755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15755)

```diff
-             (0, lO.j)(Xm.reached)
+             (0, fk.j)(mD.reached)
```

#### 1516. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15758` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15758) · [Before (L15758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15758)

```diff
-             am("players")
+             cD("players")
```

#### 1517. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15760` → after: `L15760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15760) · [Before (L15760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15760)

```diff
-             Qm
+             aD
```

#### 1518. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15762) · [Before (L15762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15762)

```diff
-             am("few players")
+             cD("few players")
```

#### 1519. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15766) · [Before (L15766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15766)

```diff
-             am("the usual number is about")
+             cD("the usual number is about")
```

#### 1520. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15769) · [Before (L15769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15769)

```diff
-             xO(Xm.median)
+             Ek(mD.median)
```

#### 1521. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15771` → after: `L15771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15771) · [Before (L15771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15771)

```diff
-             am("this week")
+             cD("this week")
```

#### 1522. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15774) · [Before (L15774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15774)

```diff
-             am("the middle number this week is")
+             cD("the middle number this week is")
```

#### 1523. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15777` → after: `L15777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15777) · [Before (L15777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15777)

```diff
-             xO(Xm.median)
+             Ek(mD.median)
```

#### 1524. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15779) · [Before (L15779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15779)

```diff
-             am("and half are between")
+             cD("and half are between")
```

#### 1525. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15782` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15782) · [Before (L15782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15782)

```diff
-             xO(Xm.p25)
+             Ek(mD.p25)
```

#### 1526. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15785` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15785) · [Before (L15785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15785)

```diff
-             am("and")
+             cD("and")
```

#### 1527. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15788` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15788) · [Before (L15788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15788)

```diff
-             xO(Xm.p75)
+             Ek(mD.p75)
```

#### 1528. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15790` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15790) · [Before (L15790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15790)

```diff
-               (0, lO.j)(Xm.players)
+               (0, fk.j)(mD.players)
```

#### 1529. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15793) · [Before (L15793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15793)

```diff
-               am("players")
+               cD("players")
```

#### 1530. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15796) · [Before (L15796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15796)

```diff
-               mm
+               DD
```

#### 1531. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15799` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15799) · [Before (L15799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15799)

```diff
-             2 * Xm.count > Xm.total ? am("most happen near") : am("lots happen near")
+             2 * mD.count > mD.total ? cD("most happen near") : cD("lots happen near")
```

#### 1532. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15802` → after: `L15802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15802) · [Before (L15802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15802)

```diff
-             Xm.x + mm
+             mD.x + DD
```

#### 1533. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15804` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15804) · [Before (L15804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15804)

```diff
-             Xm.z + mm
+             mD.z + DD
```

#### 1534. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15806` → after: `L15806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15806) · [Before (L15806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15806)

```diff
-             am("this week")
+             cD("this week")
```

#### 1535. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15809-L15812` → after: `L15809-L15812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15809-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15809-L15812) · [Before (L15809-L15812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15809-L15812)

```diff
-             function(mm, xm) {
-               const Qm = xm > 0 ? Math.round(mm / xm * 100) : 0;
-               return String(mm > 0 ? Math.max(1, Qm) : 0)
-             }(Xm.count, Xm.total)
+             function(DD, ED) {
+               const aD = ED > 0 ? Math.round(DD / ED * 100) : 0;
+               return String(DD > 0 ? Math.max(1, aD) : 0)
+             }(mD.count, mD.total)
```

#### 1536. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15815` → after: `L15815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15815) · [Before (L15815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15815)

```diff
-             am("of every 100 in the past week happened at")
+             cD("of every 100 in the past week happened at")
```

#### 1537. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15818` → after: `L15818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15818) · [Before (L15818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15818)

```diff
-             Xm.x
+             mD.x
```

#### 1538. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15821` → after: `L15821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15821) · [Before (L15821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15821)

```diff
-             am("to")
+             cD("to")
```

#### 1539. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15824) · [Before (L15824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15824)

```diff
-             Xm.x + mm
+             mD.x + DD
```

#### 1540. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15826) · [Before (L15826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15826)

```diff
-             Xm.z
+             mD.z
```

#### 1541. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15829` → after: `L15829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15829) · [Before (L15829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15829)

```diff
-             am("to")
+             cD("to")
```

#### 1542. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15832` → after: `L15832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15832) · [Before (L15832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15832)

```diff
-             Xm.z + mm
+             mD.z + DD
```

#### 1543. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15834-L15836` → after: `L15834-L15836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15834-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15834-L15836) · [Before (L15834-L15836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15834-L15836)

```diff
-           `}}}Qm(10243);const jt=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,qt=/(\d+(?:\.\d+)?)\s?%/g,zt=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
-             ",gJ=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${nJ}`,"
-             g "),YJ=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
+           `}}}aD(10323);const gW=/\b(?:most|(?:the\s+)?majority)(?:\s+of)?(?:\s+(?:your|the|all|new|these|those|my))*\s+(?:players|sessions|people|plays|of\s+them)\b/gi,ZW=/(\d+(?:\.\d+)?)\s?%/g,OW=/\b(?:leave|leaves|left|leaving|quit|quits|end|ends|ended|lost|drop|drops|don't|di … [truncated]
+             ",uw=new RegExp(`\\b(?:(?:giveItem|removeItemName)\\s*\\(\\s*[^,()]{1,60},|setItemSlot\\s*\\(\\s*(?:[^,()]{1,60},){2}|setBlock\\s*\\(\\s*(?:\\[[^\\]]{1,80}\\]\\s*,|(?:[^,()]{1,60},){3}))\\s*${Iw}`,"
+             g "),yw=new RegExp(`\\b(?:[Gg]ive|[Gg]ives|[Gg]iving|[Gg]ave|[Rr]eward|[Rr]ewards|[Rr]ewarding|[Aa]ward|[Aa]wards|[Aa]warding|[Hh]and|[Hh]ands|[Hh]anding)\\b(?:\\s+(?:new\\s+|each\\s+|every\\s+|all\\s+)?(?:players?|them|him|her|you|everyone|everybody|the\\s+player|win … [truncated]
```

#### 1544. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15852` → after: `L15852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15852) · [Before (L15852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15852)

```diff
-             `]$/g,"")})),...(null!==(xm=mm.calls)&&void 0!==xm?xm:[]).flatMap((mm=>{let{strings:xm}=mm;return xm})),...(null!==(Qm=mm.messages)&&void 0!==Qm?Qm:[]).map((mm=>{let{text:xm}=mm;return xm})),...mm.playerText,...mm.events.flatMap((mm=>{let{eventType:xm,values:Qm}=mm;re … [truncated]
+             `]$/g,"")})),...(null!==(ED=DD.calls)&&void 0!==ED?ED:[]).flatMap((DD=>{let{strings:ED}=DD;return ED})),...(null!==(aD=DD.messages)&&void 0!==aD?aD:[]).map((DD=>{let{text:ED}=DD;return ED})),...DD.playerText,...DD.events.flatMap((DD=>{let{eventType:ED,values:aD}=DD;re … [truncated]
```

#### 1545. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15857) · [Before (L15857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15857)

```diff
-             }( ? ![\\w$])`).test(mm)||(0,MO.e)(mm,new RegExp(`
+             }( ? ![\\w$])`).test(DD)||(0,lk.g)(DD,new RegExp(`
```

#### 1546. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15861) · [Before (L15861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15861)

```diff
-             s *= ( ? ![ => ])`),MO.n).length>0||ZK(mm,xm)||new RegExp(`( ? : ^ | [{
+             s *= ( ? ![ => ])`),lk.l).length>0||tu(DD,ED)||new RegExp(`( ? : ^ | [{
```

#### 1547. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15867` → after: `L15867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15867) · [Before (L15867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15867)

```diff
-                 `,"m").test(mm)}const tJ=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,JJ=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
+                 `,"m").test(DD)}const Pw=/\/([a-z][a-z0-9_]{1,19})\b(?!\/)/gi,Nw=/"([^"\n]{2,200})"|'([^'\n]{2,200})'|`([ ^ `\n]{2,200})` | \u201c([ ^ \u201d\ n] {
```

#### 1548. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15874) · [Before (L15874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15874)

```diff
-                       if (null === mm || null === xm || void 0 === xm || mm.length > lO.w || !mm.includes("/") || ! function(mm) {
+                       if (null === DD || null === ED || void 0 === ED || DD.length > fk.r || !DD.includes("/") || ! function(DD) {
```

#### 1549. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15882) · [Before (L15882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15882)

```diff
-                           return !xm && !Qm && !(0, JY.i)(mm)
+                           return !ED && !aD && !(0, bn.g)(DD)
```

#### 1550. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15884) · [Before (L15884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15884)

```diff
-                       const am = [...xm.playerText, ...(null !== (Qm = xm.messages) && void 0 !== Qm ? Qm : []).map((mm => {
+                       const cD = [...ED.playerText, ...(null !== (aD = ED.messages) && void 0 !== aD ? aD : []).map((DD => {
```

#### 1551. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15893-L15894` → after: `L15893-L15894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15893-L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15893-L15894) · [Before (L15893-L15894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15893-L15894)

```diff
-                         const mm = null !== (Om = null !== (nm = null !== (gm = Ym[1]) && void 0 !== gm ? gm : Ym[2]) && void 0 !== nm ? nm : Ym[3]) && void 0 !== Om ? Om : Ym[4];
-                         for (const [xm] of(0, MO.e)(mm, tJ, (0, MO.k)("\\w/:."))) {
+                         const DD = null !== (kD = null !== (TD = null !== (vD = nD[1]) && void 0 !== vD ? vD : nD[2]) && void 0 !== TD ? TD : nD[3]) && void 0 !== kD ? kD : nD[4];
+                         for (const [ED] of(0, lk.g)(DD, Pw, (0, lk.j)("\\w/:."))) {
```

#### 1552. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15903` → after: `L15903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15903) · [Before (L15903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15903)

```diff
-                       return `(?:${mm.split("|").map((mm=>`[${mm[0].toUpperCase()}${mm[0]}]${mm.slice(1)}`)).join("|")})`
+                       return `(?:${DD.split("|").map((DD=>`[${DD[0].toUpperCase()}${DD[0]}]${DD.slice(1)}`)).join("|")})`
```

#### 1553. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15908) · [Before (L15908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15908)

```diff
-                       rJ = `${TJ}(?:\\s+(?:${TJ}|\\d{1,3}))*`,
+                       qw = `${rw}(?:\\s+(?:${rw}|\\d{1,3}))*`,
```

#### 1554. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15913-L15915` → after: `L15913-L15915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15913-L15915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15913-L15915) · [Before (L15913-L15915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15913-L15915)

```diff
-                       hJ = new RegExp(`\\b${oJ}\\s+${SJ}the\\s+((?:(?:${fJ})\\s+){1,3}(?:[a-z]+\\s+)?(?:${dJ}))\\b`, "gi"),
-                       UJ = new RegExp(`\\b${oJ}\\s+${SJ}(?:(the|a|an)\\s+)?(${rJ}(?:\\s+(?:${dJ}))?)(?![\\w'\u2019-])`, "g"),
-                       NJ = new RegExp(`\\b${kJ("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${rJ}(?:\\s+(?:${dJ}))?|(?:(?:${fJ}) … [truncated]
+                       ow = new RegExp(`\\b${Hw}\\s+${Qw}the\\s+((?:(?:${Xw})\\s+){1,3}(?:[a-z]+\\s+)?(?:${Bw}))\\b`, "gi"),
+                       Lw = new RegExp(`\\b${Hw}\\s+${Qw}(?:(the|a|an)\\s+)?(${qw}(?:\\s+(?:${Bw}))?)(?![\\w'\u2019-])`, "g"),
+                       xw = new RegExp(`\\b${Kw("signs?|arrows?|markers?|paths?|trails?")}\\b[^.!?\\n]{0,40}?\\b(?:pointing|leading|that\\s+points|that\\s+leads|showing\\s+the\\s+way)\\s+(?:players\\s+)?(?:to|towards?|at)\\s+(?:(the|a|an)\\s+)?(${qw}(?:\\s+(?:${Bw}))?|(?:(?:${Xw}) … [truncated]
```

#### 1555. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15927` → after: `L15927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15927) · [Before (L15927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15927)

```diff
-                       return (null !== (xm = null === (Qm = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(mm)) || void 0 === Qm ? void 0 : Qm[1]) && void 0 !== xm ? xm : "").trim()
+                       return (null !== (ED = null === (aD = /^name:\s*(?:<[^>\n]*>)?([^<\n]+)/m.exec(DD)) || void 0 === aD ? void 0 : aD[1]) && void 0 !== ED ? ED : "").trim()
```

#### 1556. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15931) · [Before (L15931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15931)

```diff
-                       return mm.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((mm => "" !== mm)).map((mm => mm.length > 4 && mm.endsWith("ies") ? `${mm.slice(0,-3)}y` : mm.length > 3 && /[^s]s$/.test(mm) ? mm.slice(0, -1) : mm))
+                       return DD.toLowerCase().replace(/[\u2019']/g, "").split(/[^a-z\d]+/).filter((DD => "" !== DD)).map((DD => DD.length > 4 && DD.endsWith("ies") ? `${DD.slice(0,-3)}y` : DD.length > 3 && /[^s]s$/.test(DD) ? DD.slice(0, -1) : DD))
```

#### 1557. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15935-L15936` → after: `L15935-L15936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15935-L15936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15935-L15936) · [Before (L15935-L15936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15935-L15936)

```diff
-                       const Qm = xm.map((mm => mm.length > 2 && /[^aeiou]y$/.test(mm) ? `${(0,lO.h)(mm.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(mm) ? `${(0,lO.h)(mm.slice(0,-1))}(?:e?s|e)?` : `${(0,lO.h)(mm)}(?:e?s)?`)).join("[\\s_-]*");
-                       return (0, MO.e)(mm, new RegExp(`${Qm}(?![a-z\\d])`), (0, MO.k)("a-z\\d")).length > 0
+                       const aD = ED.map((DD => DD.length > 2 && /[^aeiou]y$/.test(DD) ? `${(0,fk.g)(DD.slice(0,-1))}(?:y|ies|ie)` : /(?:x|ch|sh|ss|z)e$/.test(DD) ? `${(0,fk.g)(DD.slice(0,-1))}(?:e?s|e)?` : `${(0,fk.g)(DD)}(?:e?s)?`)).join("[\\s_-]*");
+                       return (0, lk.g)(DD, new RegExp(`${aD}(?![a-z\\d])`), (0, lk.j)("a-z\\d")).length > 0
```

#### 1558. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15945) · [Before (L15945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15945)

```diff
-                         Om = new RegExp(`^(?:${dJ})$`).test(Xm) && Qm.length > 1 ? Qm.slice(0, -1) : Qm,
+                         kD = new RegExp(`^(?:${Bw})$`).test(mD) && aD.length > 1 ? aD.slice(0, -1) : aD,
```

#### 1559. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15969) · [Before (L15969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15969)

```diff
-                       if ((null !== (Qm = mm.match(/[A-Za-z][\w'-]*/g)) && void 0 !== Qm ? Qm : []).length >= 3 && ! function(mm) {
+                       if ((null !== (aD = DD.match(/[A-Za-z][\w'-]*/g)) && void 0 !== aD ? aD : []).length >= 3 && ! function(DD) {
```

#### 1560. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15971) · [Before (L15971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15971)

```diff
-                           const Qm = null !== (xm = mm.replace(pJ, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== xm ? xm : [],
+                           const aD = null !== (ED = DD.replace(hw, " ").match(/[A-Za-z][\w'-]*/g)) && void 0 !== ED ? ED : [],
```

#### 1561. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15978) · [Before (L15978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15978)

```diff
-                           if ((!/^[A-Z]/.test(nm[0]) || lJ.test(mm.slice(0, nm.index))) && LJ(xm)) Xm(xm, nm.index + nm[0].length - xm.length, null !== (Om = nm[1]) && void 0 !== Om ? Om : null)
+                           if ((!/^[A-Z]/.test(TD[0]) || Yw.test(DD.slice(0, TD.index))) && DM(ED)) mD(ED, TD.index + TD[0].length - ED.length, null !== (kD = TD[1]) && void 0 !== kD ? kD : null)
```

#### 1562. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15985` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15985) · [Before (L15985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15985)

```diff
-                       const Qm = null !== (xm = jJ(mm).pop()) && void 0 !== xm ? xm : "";
+                       const aD = null !== (ED = Zw(DD).pop()) && void 0 !== ED ? ED : "";
```

#### 1563. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L15994` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R15994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L15994) · [Before (L15994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L15994)

```diff
-                           Qm.push(null !== (am = null !== (Xm = xm[1]) && void 0 !== Xm ? Xm : xm[2]) && void 0 !== am ? am : xm[3])
+                           aD.push(null !== (cD = null !== (mD = ED[1]) && void 0 !== mD ? mD : ED[2]) && void 0 !== cD ? cD : ED[3])
```

#### 1564. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16000` → after: `L16000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16000) · [Before (L16000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16000)

```diff
-                         Qm.push(null !== (Om = nm[1]) && void 0 !== Om ? Om : nm[2])
+                         aD.push(null !== (kD = TD[1]) && void 0 !== kD ? kD : TD[2])
```

#### 1565. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16032` → after: `L16032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16032) · [Before (L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16032)

```diff
-                       const Qm = null !== (xm = jJ(mm).pop()) && void 0 !== xm ? xm : "";
+                       const aD = null !== (ED = Zw(DD).pop()) && void 0 !== ED ? ED : "";
```

#### 1566. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16048-L16049` → after: `L16048-L16049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16048-L16049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16048-L16049) · [Before (L16048-L16049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16048-L16049)

```diff
-                         em = null === (am = null === Km ? null !== (Xm = null === ym || void 0 === ym ? void 0 : ym[2]) && void 0 !== Xm ? Xm : null === ym || void 0 === ym ? void 0 : ym[3] : null !== (Om = null !== (nm = Km[1]) && void 0 !== nm ? nm : Km[2]) && void 0 !== Om ? O … [truncated]
-                         Fm = (null !== (gm = null !== (Ym = null === Km || void 0 === Km ? void 0 : Km[4]) && void 0 !== Ym ? Ym : null === ym || void 0 === ym ? void 0 : ym[1]) && void 0 !== gm ? gm : "").toLowerCase();
+                         yD = null === (cD = null === ID ? null !== (mD = null === uD || void 0 === uD ? void 0 : uD[2]) && void 0 !== mD ? mD : null === uD || void 0 === uD ? void 0 : uD[3] : null !== (kD = null !== (TD = ID[1]) && void 0 !== TD ? TD : ID[2]) && void 0 !== kD ? k … [truncated]
+                         SD = (null !== (vD = null !== (nD = null === ID || void 0 === ID ? void 0 : ID[4]) && void 0 !== nD ? nD : null === uD || void 0 === uD ? void 0 : uD[1]) && void 0 !== vD ? vD : "").toLowerCase();
```

#### 1567. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16055` → after: `L16055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16055) · [Before (L16055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16055)

```diff
-                         return [...xm.names.filter((mm => (0, MO.e)(xm.gameText, new RegExp(`${(0,lO.h)(mm.toLowerCase())}(?![\\w$])`), (0, MO.k)("\\w$")).length > 0)), ...(null !== (Vm = null === Qm || void 0 === Qm ? void 0 : Qm.events) && void 0 !== Vm ? Vm : []).flatMap((mm = … [truncated]
+                         return [...ED.names.filter((DD => (0, lk.g)(ED.gameText, new RegExp(`${(0,fk.g)(DD.toLowerCase())}(?![\\w$])`), (0, lk.j)("\\w$")).length > 0)), ...(null !== (FD = null === aD || void 0 === aD ? void 0 : aD.events) && void 0 !== FD ? FD : []).flatMap((DD = … [truncated]
```

#### 1568. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16060` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16060) · [Before (L16060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16060)

```diff
-                         })), ...(null !== (Dm = null === Qm || void 0 === Qm ? void 0 : Qm.calls) && void 0 !== Dm ? Dm : []).flatMap((mm => {
+                         })), ...(null !== (jD = null === aD || void 0 === aD ? void 0 : aD.calls) && void 0 !== jD ? jD : []).flatMap((DD => {
```

#### 1569. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16074` → after: `L16074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16074) · [Before (L16074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16074)

```diff
-                       return [...xm.texts, ...(null !== (cm = null === Qm || void 0 === Qm ? void 0 : Qm.messages) && void 0 !== cm ? cm : []).map((mm => {
+                       return [...ED.texts, ...(null !== (sD = null === aD || void 0 === aD ? void 0 : aD.messages) && void 0 !== sD ? sD : []).map((DD => {
```

#### 1570. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16079` → after: `L16079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16079) · [Before (L16079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16079)

```diff
-                       }))].some((mm => ` ${OA(mm)} `.includes(` ${bm} `))) ? {
+                       }))].some((DD => ` ${sM(DD)} `.includes(` ${CD} `))) ? {
```

#### 1571. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16092` → after: `L16092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16092) · [Before (L16092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16092)

```diff
-                       for (const [, am] of(0, MO.e)(cK(mm), cA, MO.n)) xm.has(am) || gK.includes(am) || Qm.includes(am) || Qm.push(am);
+                       for (const [, cD] of(0, lk.g)(Cu(DD), CM, lk.l)) ED.has(cD) || uu.includes(cD) || aD.includes(cD) || aD.push(cD);
```

#### 1572. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16108` → after: `L16108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16108) · [Before (L16108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16108)

```diff
-                       if (void 0 === am || 0 === am.length || !yA.test(`${null!==mm&&void 0!==mm?mm:""}\n${null!==Qm&&void 0!==Qm?Qm:""}`)) return null;
+                       if (void 0 === cD || 0 === cD.length || !jM.test(`${null!==DD&&void 0!==DD?DD:""}\n${null!==aD&&void 0!==aD?aD:""}`)) return null;
```

#### 1573. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16115` → after: `L16115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16115) · [Before (L16115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16115)

```diff
-                           return null !== (xm = FA[mm.toLowerCase()]) && void 0 !== xm ? xm : Number(mm)
+                           return null !== (ED = eM[DD.toLowerCase()]) && void 0 !== ED ? ED : Number(DD)
```

#### 1574. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16124` → after: `L16124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16124) · [Before (L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16124)

```diff
-                       const Om = am.reduce(((mm, xm) => xm.timeMs < mm.timeMs ? xm : mm));
+                       const kD = cD.reduce(((DD, ED) => ED.timeMs < DD.timeMs ? ED : DD));
```

#### 1575. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16193` → after: `L16193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16193) · [Before (L16193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16193)

```diff
-                       return (0, MO.e)(mm, new RegExp(`${(0,lO.f)(xm)}(?![\\w$])`, "g"), MO.n).flatMap((Qm => /(?:^|[{,\n])\s*$/.test(mm.slice(0, Qm.index)) && /^\s*:/.test(mm.slice(Qm.index + xm.length)) ? [] : [Qm.index]))
+                       return (0, lk.g)(DD, new RegExp(`${(0,fk.e)(ED)}(?![\\w$])`, "g"), lk.l).flatMap((aD => /(?:^|[{,\n])\s*$/.test(DD.slice(0, aD.index)) && /^\s*:/.test(DD.slice(aD.index + ED.length)) ? [] : [aD.index]))
```

#### 1576. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16251` → after: `L16251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16251) · [Before (L16251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16251)

```diff
-                       const Xm = null === (am = new RegExp(`\\b${mm}\\s*\\(([^()]*)\\)`).exec(xm)) || void 0 === am ? void 0 : am[1],
+                       const mD = null === (cD = new RegExp(`\\b${DD}\\s*\\(([^()]*)\\)`).exec(ED)) || void 0 === cD ? void 0 : cD[1],
```

#### 1577. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16256` → after: `L16256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16256) · [Before (L16256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16256)

```diff
-                       })) : Object.hasOwn(JY.o, mm) ? JY.o[mm] : void 0
+                       })) : Object.hasOwn(bn.m, DD) ? bn.m[DD] : void 0
```

#### 1578. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16265` → after: `L16265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16265) · [Before (L16265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16265)

```diff
-                         nm = new Map((null !== (Qm = xm.functions) && void 0 !== Qm ? Qm : []).map((mm => [mm.name, mm]))),
+                         TD = new Map((null !== (aD = ED.functions) && void 0 !== aD ? aD : []).map((DD => [DD.name, DD]))),
```

#### 1579. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16271` → after: `L16271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16271) · [Before (L16271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16271)

```diff
-                         })) || JY.n.has(mm))),
+                         })) || bn.l.has(DD))),
```

#### 1580. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16276` → after: `L16276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16276) · [Before (L16276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16276)

```diff
-                         const Qm = NK.e.test(mm.name) && (gm.includes("tick") || function(mm, xm) {
+                         const aD = xu.c.test(DD.name) && (vD.includes("tick") || function(DD, ED) {
```

#### 1581. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16278` → after: `L16278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16278) · [Before (L16278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16278)

```diff
-                             return [...xm.events, ...null !== (Qm = xm.messages) && void 0 !== Qm ? Qm : [], ...null !== (am = xm.calls) && void 0 !== am ? am : []].some((xm => {
+                             return [...ED.events, ...null !== (aD = ED.messages) && void 0 !== aD ? aD : [], ...null !== (cD = ED.calls) && void 0 !== cD ? cD : []].some((ED => {
```

#### 1582. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16282` → after: `L16282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16282) · [Before (L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16282)

```diff
-                               return (0, NK.n)(Qm).some((xm => "tick" === xm[0] && xm.slice(1).includes(mm)))
+                               return (0, xu.i)(aD).some((ED => "tick" === ED[0] && ED.slice(1).includes(DD)))
```

#### 1583. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16300` → after: `L16300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16300) · [Before (L16300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16300)

```diff
-                       const ym = null !== (am = null === (Xm = xm.callbacks.find((mm => mm.name === cm))) || void 0 === Xm ? void 0 : Xm.idNames) && void 0 !== am ? am : [];
+                       const uD = null !== (cD = null === (mD = ED.callbacks.find((DD => DD.name === sD))) || void 0 === mD ? void 0 : mD.idNames) && void 0 !== cD ? cD : [];
```

#### 1584. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16323` → after: `L16323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16323) · [Before (L16323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16323)

```diff
-                       if (null === xm || null === Qm || void 0 === Qm || mm.length > lO.w || !fb(mm).isBalanced) return Xm;
+                       if (null === ED || null === aD || void 0 === aD || DD.length > fk.r || !XF(DD).isBalanced) return mD;
```

#### 1585. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16337` → after: `L16337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16337) · [Before (L16337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16337)

```diff
-                         }) : am || "tick" !== Km || !dA(gm, Ym) || 0 !== (null !== (nm = null === ym || void 0 === ym ? void 0 : ym.idNames) && void 0 !== nm ? nm : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(gm) ? !am && "ti … [truncated]
+                         }) : cD || "tick" !== ID || !BM(vD, nD) || 0 !== (null !== (TD = null === uD || void 0 === uD ? void 0 : uD.idNames) && void 0 !== TD ? TD : []).length || /getPlayerIds|\b(?:return|break|continue|function|setTimeout|setInterval)\b|=>/.test(vD) ? !cD && "ti … [truncated]
```

#### 1586. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16339` → after: `L16339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16339) · [Before (L16339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16339)

```diff
-                           const nm = (null !== (am = Qm.functions) && void 0 !== am ? am : []).find((xm => {
+                           const TD = (null !== (cD = aD.functions) && void 0 !== cD ? cD : []).find((ED => {
```

#### 1587. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16345-L16346` → after: `L16345-L16346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16345-L16346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16345-L16346) · [Before (L16345-L16346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16345-L16346)

```diff
-                             gm = void 0 === nm && /\bplayer\b/.test(null !== (Xm = JY.n.get(mm)) && void 0 !== Xm ? Xm : ""),
-                             Ym = null !== (Om = null === nm || void 0 === nm ? void 0 : nm.params) && void 0 !== Om ? Om : UA(mm, xm, Qm);
+                             vD = void 0 === TD && /\bplayer\b/.test(null !== (mD = bn.l.get(DD)) && void 0 !== mD ? mD : ""),
+                             nD = null !== (kD = null === TD || void 0 === TD ? void 0 : TD.params) && void 0 !== kD ? kD : LM(DD, ED, aD);
```

#### 1588. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16350` → after: `L16350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16350) · [Before (L16350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16350)

```diff
-                             am = [...mm.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,lO.f)(xm)}\\s*,`, "g"))];
+                             cD = [...DD.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,fk.e)(ED)}\\s*,`, "g"))];
```

#### 1589. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16355` → after: `L16355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16355) · [Before (L16355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16355)

```diff
-                           for (const Om of xm.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,lO.f)(Qm)}\\s*,\\s*`, "g"))) am += `${mm.slice(Xm,Om.index)}api.broadcastMessage(`, Xm = Om.index + Om[0].length;
+                           for (const kD of ED.matchAll(new RegExp(`api\\s*\\.\\s*sendMessage\\s*\\(\\s*${(0,fk.e)(aD)}\\s*,\\s*`, "g"))) cD += `${DD.slice(mD,kD.index)}api.broadcastMessage(`, mD = kD.index + kD[0].length;
```

#### 1590. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16364-L16365` → after: `L16364-L16365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16364-L16365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16364-L16365) · [Before (L16364-L16365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16364-L16365)

```diff
-                           nm = null !== (am = mm.loopName) && void 0 !== am ? am : 1 === Xm.playerParams.length ? Xm.playerParams[0] : null,
-                           gm = null !== nm && new RegExp(`\\bapi\\s*\\.\\s*(?:${uA})\\s*\\(\\s*${(0,lO.f)(nm)}\\s*[,)]`).test(Om);
+                           TD = null !== (cD = DD.loopName) && void 0 !== cD ? cD : 1 === mD.playerParams.length ? mD.playerParams[0] : null,
+                           vD = null !== TD && new RegExp(`\\bapi\\s*\\.\\s*(?:${MM})\\s*\\(\\s*${(0,fk.e)(TD)}\\s*[,)]`).test(kD);
```

#### 1591. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16373` → after: `L16373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16373) · [Before (L16373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16373)

```diff
-                             for (const Om of TA(mm).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,lO.f)(Qm)}\\s*\\]`, "g"))) {
+                             for (const kD of rM(DD).matchAll(new RegExp(`!\\s*([A-Za-z_$][\\w$]*)\\s*\\[\\s*${(0,fk.e)(aD)}\\s*\\]`, "g"))) {
```

#### 1592. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16375` → after: `L16375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16375) · [Before (L16375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16375)

```diff
-                                 Qm = new RegExp(`(?:^|[^\\w$.])${(0,lO.f)(mm)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(xm);
+                                 aD = new RegExp(`(?:^|[^\\w$.])${(0,fk.e)(DD)}\\s*\\[[^\\]]*\\]\\s*=(?!=)`).test(ED);
```

#### 1593. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16380` → after: `L16380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16380) · [Before (L16380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16380)

```diff
-                           return void(null !== xm && null !== Ym && null !== Ym.cond && (mm.code = [`if (${Ym.cond}) {`, `${DA}${xm}[${nm}] = true${cm}`, ...Ym.body.map(IA), "}"].join("\n"), mm.flagNames = [xm]))
+                           return void(null !== ED && null !== nD && null !== nD.cond && (DD.code = [`if (${nD.cond}) {`, `${wM}${ED}[${TD}] = true${sD}`, ...nD.body.map(zM), "}"].join("\n"), DD.flagNames = [ED]))
```

#### 1594. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16385-L16386` → after: `L16385-L16386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16385-L16386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16385-L16386) · [Before (L16385-L16386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16385-L16386)

```diff
-                               const Xm = new Set(null !== (Qm = xm.declaredNames) && void 0 !== Qm ? Qm : []);
-                               return null !== (am = kA.find((xm => !Xm.has(xm) && 0 === rA(mm, xm).length))) && void 0 !== am ? am : kA[kA.length - 1]
+                               const mD = new Set(null !== (aD = ED.declaredNames) && void 0 !== aD ? aD : []);
+                               return null !== (cD = KM.find((ED => !mD.has(ED) && 0 === qM(DD, ED).length))) && void 0 !== cD ? cD : KM[KM.length - 1]
```

#### 1595. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16388-L16390` → after: `L16388-L16390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16388-L16390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16388-L16390) · [Before (L16388-L16390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16388-L16390)

```diff
-                             am = `!${xm}.has(${nm})`,
-                             gm = null === Ym.cond ? am : `${function(mm){return/\|\||\?(?!\.)/.test(TA(mm))?`(${mm})`:mm}(Ym.cond)} && ${am}`;
-                           return mm.code = [`if (${gm}) {`, `${DA}${xm}.add(${nm})${cm}`, ...Ym.body.map(IA), "}"].join("\n"), void(mm.once = {
+                             cD = `!${ED}.has(${TD})`,
+                             vD = null === nD.cond ? cD : `${function(DD){return/\|\||\?(?!\.)/.test(rM(DD))?`(${DD})`:DD}(nD.cond)} && ${cD}`;
+                           return DD.code = [`if (${vD}) {`, `${wM}${ED}.add(${TD})${sD}`, ...nD.body.map(zM), "}"].join("\n"), void(DD.once = {
```

#### 1596. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16392` → after: `L16392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16392) · [Before (L16392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16392)

```diff
-                             line: `const ${xm} = new Set()`,
+                             line: `const ${ED} = new Set()`,
```

#### 1597. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16398` → after: `L16398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16398) · [Before (L16398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16398)

```diff
-                       }(Xm, xm, Qm), null !== Xm.loopName && (Xm.code = [`for (const ${Xm.loopName} of api.getPlayerIds()) {`, ...fA(Xm.code).map(IA), "}"].join("\n"))), Xm
+                       }(mD, ED, aD), null !== mD.loopName && (mD.code = [`for (const ${mD.loopName} of api.getPlayerIds()) {`, ...XM(mD.code).map(zM), "}"].join("\n"))), mD
```

#### 1598. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16409-L16410` → after: `L16409-L16410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16409-L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16409-L16410) · [Before (L16409-L16410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16409-L16410)

```diff
-                       iA = (mm, xm) => `(?<${mm}>${lA})\\s*\\[\\s*(?<${xm}>${lA})\\s*\\]`,
-                       WA = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${lA})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
+                       pM = (DD, ED) => `(?<${DD}>${YM})\\s*\\[\\s*(?<${ED}>${YM})\\s*\\]`,
+                       gM = new RegExp(`^\\s*api\\s*\\.\\s*(?<call>sendMessage|sendFlyingMiddleMessage)\\s*\\(\\s*(?<id>${YM})\\s*,\\s*(?<open>\\[\\s*)?(?<quote>["'])(?<text>(?:(?!\\k<quote>)[^\\\\\\n])*)\\k<quote>(?<close>\\s*\\])?(?<rest>\\s*,[^;\\n]*)?\\)\\s*(?<semi>;?)\\s*$`),
```

#### 1599. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16414-L16415` → after: `L16414-L16415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16414-L16415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16414-L16415) · [Before (L16414-L16415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16414-L16415)

```diff
-                       LA = new RegExp(`^\\s*(?:var|let|const)\\s+(${lA})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${lA})\\s*;?\\s*$`),
-                       CA = new RegExp(`^\\s*(?:var|let|const)\\s+(${lA})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
+                       DA = new RegExp(`^\\s*(?:var|let|const)\\s+(${YM})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*-\\s*(${YM})\\s*;?\\s*$`),
+                       EA = new RegExp(`^\\s*(?:var|let|const)\\s+(${YM})\\s*=\\s*(api|Date)\\.now\\(\\)\\s*;?\\s*$`),
```

#### 1600. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16428-L16430` → after: `L16428-L16430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16428-L16430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16428-L16430) · [Before (L16428-L16430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16428-L16430)

```diff
-                       QZ = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${iA("checked","checkedId")}\\s*\\)\\s*)?${iA("table","id")}\\s*=\\s*${MA}\\s*(?:;|\\n)\\s*`),
-                       aZ = new RegExp(`^(?<now>${MA})\\s*-\\s*(?:${iA("table","id")}|\\(\\s*${iA("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
-                       XZ = new RegExp(`^!\\s*${iA("table","id")}$`),
+                       TA = new RegExp(`^\\s*(?:if\\s*\\(\\s*!\\s*${pM("checked","checkedId")}\\s*\\)\\s*)?${pM("table","id")}\\s*=\\s*${UM}\\s*(?:;|\\n)\\s*`),
+                       vA = new RegExp(`^(?<now>${UM})\\s*-\\s*(?:${pM("table","id")}|\\(\\s*${pM("orTable","orId")}\\s*\\|\\|\\s*0\\s*\\))\\s*(?<op>>=?)\\s*(?<ms>\\d+)$`),
+                       nA = new RegExp(`^!\\s*${pM("table","id")}$`),
```

#### 1601. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16436` → after: `L16436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16436) · [Before (L16436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16436)

```diff
-                       return new Set([...mm.matchAll(NK.i)].map((mm => {
+                       return new Set([...DD.matchAll(xu.d)].map((DD => {
```

#### 1602. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16445` → after: `L16445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16445) · [Before (L16445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16445)

```diff
-                       return null !== (am = mm.find((mm => !Xm.has(mm) && 0 === (0, MO.e)(xm, new RegExp(`${mm}(?![\\w$])`), MO.n).length))) && void 0 !== am ? am : null
+                       return null !== (cD = DD.find((DD => !mD.has(DD) && 0 === (0, lk.g)(ED, new RegExp(`${DD}(?![\\w$])`), lk.l).length))) && void 0 !== cD ? cD : null
```

#### 1603. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16455` → after: `L16455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16455) · [Before (L16455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16455)

```diff
-                         for (const nm of [...mm.callbacks, ...null !== (am = mm.functions) && void 0 !== am ? am : []]) {
+                         for (const TD of [...DD.callbacks, ...null !== (cD = DD.functions) && void 0 !== cD ? cD : []]) {
```

#### 1604. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16457` → after: `L16457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16457) · [Before (L16457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16457)

```diff
-                           for (const mm of null !== (Xm = null === (Om = nm.body) || void 0 === Om ? void 0 : Om.next) && void 0 !== Xm ? Xm : []) {
+                           for (const DD of null !== (mD = null === (kD = TD.body) || void 0 === kD ? void 0 : kD.next) && void 0 !== mD ? mD : []) {
```

#### 1605. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16473-L16474` → after: `L16473-L16474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16473-L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16473-L16474) · [Before (L16473-L16474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16473-L16474)

```diff
-                       for (const [Om, nm] of Qm)(0, MO.e)(mm, new RegExp(`${Om}(?![\\w$])`), MO.n).length > 0 && Xm.push(nm);
-                       for (const Om of (0, MO.e)(mm, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${lA})(?![\\w$.[(])`, "g"), MO.n)) Xm.push({
+                       for (const [kD, TD] of aD)(0, lk.g)(DD, new RegExp(`${kD}(?![\\w$])`), lk.l).length > 0 && mD.push(TD);
+                       for (const kD of (0, lk.g)(DD, new RegExp(`(api|Date)\\.now\\(\\)\\s*-\\s*(${YM})(?![\\w$.[(])`, "g"), lk.l)) mD.push({
```

#### 1606. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16479` → after: `L16479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16479) · [Before (L16479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16479)

```diff
-                         for (const xm of (0, MO.e)(mm, new RegExp(`${Om}\\s*-\\s*(${lA})(?![\\w$.[(])`, "g"), MO.n)) Xm.push({
+                         for (const ED of (0, lk.g)(DD, new RegExp(`${kD}\\s*-\\s*(${YM})(?![\\w$.[(])`, "g"), lk.l)) mD.push({
```

#### 1607. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16488` → after: `L16488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16488) · [Before (L16488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16488)

```diff
-                         return `${Qm} ${xm}`
+                         return `${aD} ${ED}`
```

#### 1608. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16527` → after: `L16527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16527) · [Before (L16527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16527)

```diff
-                       } = Pm[0], Sm = Km.slice(0, Vm.index), Tm = ["" === Sm ? null : `${cm}${Sm}${cm}`, tm, `${cm}${Km.slice(Vm.index+Vm[1].length)}${cm}`].filter((mm => null !== mm)).join(" + ");
+                       } = eD[0], ND = ID.slice(0, FD.index), GD = ["" === ND ? null : `${sD}${ND}${sD}`, bD, `${sD}${ID.slice(FD.index+FD[1].length)}${sD}`].filter((DD => null !== DD)).join(" + ");
```

#### 1609. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16529` → after: `L16529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16529) · [Before (L16529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16529)

```diff
-                         code: [`for (const ${gm} of api.getPlayerIds()) {`, `${BA}const ${tm} = Math.ceil((${Zm} - (${om}.now() - ${km})) / ${Dm})${Fm}`, `${BA}if (${tm} > 0 && ${Jm}[${gm}] !== ${tm}) {`, `${BA}${BA}${Jm}[${gm}] = ${tm}${Fm}`, `${BA}${BA}api.${nm}(${gm}, ${void 0 … [truncated]
+                         code: [`for (const ${vD} of api.getPlayerIds()) {`, `${lM}const ${bD} = Math.ceil((${MD} - (${PD}.now() - ${AD})) / ${jD})${SD}`, `${lM}if (${bD} > 0 && ${WD}[${vD}] !== ${bD}) {`, `${lM}${lM}${WD}[${vD}] = ${bD}${SD}`, `${lM}${lM}api.${TD}(${vD}, ${void 0 … [truncated]
```

#### 1610. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16544` → after: `L16544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16544) · [Before (L16544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16544)

```diff
-                       const Ym = null === nm ? mm : mm.slice(nm[0].length),
+                       const nD = null === TD ? DD : DD.slice(TD[0].length),
```

#### 1611. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16553-L16554` → after: `L16553-L16554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16553-L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16553-L16554) · [Before (L16553-L16554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16553-L16554)

```diff
-                             table: null !== (Qm = Xm.table) && void 0 !== Qm ? Qm : Xm.orTable,
-                             id: null !== (am = Xm.id) && void 0 !== am ? am : Xm.orId,
+                             table: null !== (aD = mD.table) && void 0 !== aD ? aD : mD.orTable,
+                             id: null !== (cD = mD.id) && void 0 !== cD ? cD : mD.orId,
```

#### 1612. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16585` → after: `L16585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16585) · [Before (L16585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16585)

```diff
-                         return "tick" === xm && (null !== Qm && void 0 !== Qm ? Qm : []).includes(Vm)
+                         return "tick" === ED && (null !== aD && void 0 !== aD ? aD : []).includes(FD)
```

#### 1613. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16588` → after: `L16588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16588) · [Before (L16588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16588)

```diff
-                       const Zm = null !== (am = null === Pm || void 0 === Pm ? void 0 : Pm.table) && void 0 !== am ? am : vZ(xZ, mm, Qm);
+                       const MD = null !== (cD = null === eD || void 0 === eD ? void 0 : eD.table) && void 0 !== cD ? cD : SA(kA, DD, aD);
```

#### 1614. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16590` → after: `L16590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16590) · [Before (L16590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16590)

```diff
-                       const km = new RegExp(`^${Zm.replace(/\$/g,"\\$")}\\s*\\[\\s*${Vm.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
+                       const AD = new RegExp(`^${MD.replace(/\$/g,"\\$")}\\s*\\[\\s*${FD.replace(/\$/g,"\\$")}\\s*\\]\\s*=\\s*true$`),
```

#### 1615. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16602` → after: `L16602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16602) · [Before (L16602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16602)

```diff
-                         Sm = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${Vm.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
+                         ND = new RegExp(`^api\\s*\\.\\s*\\w+\\s*\\(\\s*${FD.replace(/\$/g,"\\$")}\\s*[,)][\\s\\S]*\\)$`),
```

#### 1616. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16611-L16612` → after: `L16611-L16612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16611-L16612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16611-L16612) · [Before (L16611-L16612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16611-L16612)

```diff
-                               return (null !== xm && void 0 !== xm ? xm : []).flatMap((mm => null === mm ? [] : [mm]))
-                             })), ...[...Qm.callbacks, ...null !== (am = Qm.functions) && void 0 !== am ? am : []].flatMap((mm => {
+                               return (null !== ED && void 0 !== ED ? ED : []).flatMap((DD => null === DD ? [] : [DD]))
+                             })), ...[...aD.callbacks, ...null !== (cD = aD.functions) && void 0 !== cD ? cD : []].flatMap((DD => {
```

#### 1617. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16617` → after: `L16617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16617) · [Before (L16617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16617)

```diff
-                               return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.locals) && void 0 !== xm ? xm : []
+                               return null !== (ED = null === aD || void 0 === aD ? void 0 : aD.locals) && void 0 !== ED ? ED : []
```

#### 1618. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16625` → after: `L16625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16625) · [Before (L16625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16625)

```diff
-                           return (0, MO.e)(TA(mm), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, MO.n).every((mm => {
+                           return (0, lk.g)(rM(DD), /[A-Za-z_$][\w$]*(?![\w$])(?!\s*:)/g, lk.l).every((DD => {
```

#### 1619. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16632` → after: `L16632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16632) · [Before (L16632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16632)

```diff
-                         code: [`for (const ${Vm} of api.getPlayerIds()) {`, `${BA}if (${bm}[${Vm}] === undefined) ${bm}[${Vm}] = ${Fm}${dm}`, `${BA}if (!${Zm}[${Vm}] && ${Fm} - ${bm}[${Vm}] ${Dm} ${um}) {`, `${BA}${BA}${Zm}[${Vm}] = true${dm}`, ...Tm.map((mm => `${BA}${BA}${mm}${ … [truncated]
+                         code: [`for (const ${FD} of api.getPlayerIds()) {`, `${lM}if (${CD}[${FD}] === undefined) ${CD}[${FD}] = ${SD}${KD}`, `${lM}if (!${MD}[${FD}] && ${SD} - ${CD}[${FD}] ${jD} ${VD}) {`, `${lM}${lM}${MD}[${FD}] = true${KD}`, ...GD.map((DD => `${lM}${lM}${DD}${ … [truncated]
```

#### 1620. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16640` → after: `L16640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16640) · [Before (L16640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16640)

```diff
-                       return null === mm || null === xm || null === Qm || void 0 === Qm || void 0 === Qm.declaredNames || mm.length > lO.w || /\/\/|\/\*/.test(mm.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !fb(mm).isBalanced ? null : null !== (am = KZ(mm, xm, Qm)) && void … [truncated]
+                       return null === DD || null === ED || null === aD || void 0 === aD || void 0 === aD.declaredNames || DD.length > fk.r || /\/\/|\/\*/.test(DD.replace(/"[^"\n]*"|'[^'\n]*'|`[^`\n]*`/g, '""')) || !XF(DD).isBalanced ? null : null !== (cD = FA(DD, ED, aD)) && void … [truncated]
```

#### 1621. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16704` → after: `L16704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16704) · [Before (L16704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16704)

```diff
-                           const am = null === (Qm = new RegExp(`\\b${xm}\\s*\\(([^()]*)\\)`).exec(mm.replace(/[`*]/g, ""))) || void 0 === Qm ? void 0 : Qm[1];
+                           const cD = null === (aD = new RegExp(`\\b${ED}\\s*\\(([^()]*)\\)`).exec(DD.replace(/[`*]/g, ""))) || void 0 === aD ? void 0 : aD[1];
```

#### 1622. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16711` → after: `L16711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16711) · [Before (L16711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16711)

```diff
-                         gm = [...new Set([...FK, ...Om.filter((mm => ZZ.attacker.test(mm) || ZZ.victim.test(mm))), ...Object.keys(AZ), ...(null !== (am = Qm.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== am ? am : []).filter((mm => ZZ.attacker.test(mm) || ZZ.victim.test(mm)))])].filte … [truncated]
+                         vD = [...new Set([...eu, ...kD.filter((DD => tA.attacker.test(DD) || tA.victim.test(DD))), ...Object.keys(GA), ...(null !== (cD = aD.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== cD ? cD : []).filter((DD => tA.attacker.test(DD) || tA.victim.test(DD)))])].filte … [truncated]
```

#### 1623. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16720` → after: `L16720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16720) · [Before (L16720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16720)

```diff
-                           return (0, MO.e)(mm, new RegExp(`${xm.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), MO.n).every((Qm => !/^\s*(?:\?\.|[.[])/.test(mm.slice(Qm.index + xm.length))))
+                           return (0, lk.g)(DD, new RegExp(`${ED.replace(/\$/g,"\\$")}(?![\\w$])`, "g"), lk.l).every((aD => !/^\s*(?:\?\.|[.[])/.test(DD.slice(aD.index + ED.length))))
```

#### 1624. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16748` → after: `L16748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16748) · [Before (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16748)

```diff
-                       if (null === mm || null === xm || null === Qm || void 0 === Qm || void 0 === Qm.declaredNames || (0, JY.i)(Qm) || mm.length > lO.w || oZ.test(xm) || null !== eK(mm) || !fb(mm).isBalanced) return null;
+                       if (null === DD || null === ED || null === aD || void 0 === aD || void 0 === aD.declaredNames || (0, bn.g)(aD) || DD.length > fk.r || HA.test(ED) || null !== Vu(DD) || !XF(DD).isBalanced) return null;
```

#### 1625. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16761` → after: `L16761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16761) · [Before (L16761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16761)

```diff
-                         })) || (null !== (am = Qm.functions) && void 0 !== am ? am : []).some((mm => {
+                         })) || (null !== (cD = aD.functions) && void 0 !== cD ? cD : []).some((DD => {
```

#### 1626. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16783` → after: `L16783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16783) · [Before (L16783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16783)

```diff
-                           return (null !== xm && void 0 !== xm ? xm : []).flatMap((mm => null === mm ? [] : [mm]))
+                           return (null !== ED && void 0 !== ED ? ED : []).flatMap((DD => null === DD ? [] : [DD]))
```

#### 1627. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16787` → after: `L16787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16787) · [Before (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16787)

```diff
-                         em = null === gm.loopName ? ym : [`${TZ}for (const ${gm.loopName} of api.getPlayerIds()) {`, ...ym, `${TZ}}`];
+                         yD = null === vD.loopName ? uD : [`${rA}for (const ${vD.loopName} of api.getPlayerIds()) {`, ...uD, `${rA}}`];
```

#### 1628. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16790` → after: `L16790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16790) · [Before (L16790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16790)

```diff
-                         code: [`${Xm} = (${gm.params.join(", ")}) => {`, ...em, "}"].join("\n"),
+                         code: [`${mD} = (${vD.params.join(", ")}) => {`, ...yD, "}"].join("\n"),
```

#### 1629. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16800` → after: `L16800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16800) · [Before (L16800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16800)

```diff
-                           return `step:${mm.from}>${mm.to}`;
+                           return `step:${DD.from}>${DD.to}`;
```

#### 1630. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16802` → after: `L16802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16802) · [Before (L16802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16802)

```diff
-                           return `deaths:${mm.category}:${null!==(xm=mm.death)&&void 0!==xm?xm:""}:${mm.square.x},${mm.square.z}`;
+                           return `deaths:${DD.category}:${null!==(ED=DD.death)&&void 0!==ED?ED:""}:${DD.square.x},${DD.square.z}`;
```

#### 1631. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16804` → after: `L16804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16804) · [Before (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16804)

```diff
-                           return `place:${mm.category}:${mm.square.x},${mm.square.z}`;
+                           return `place:${DD.category}:${DD.square.x},${DD.square.z}`;
```

#### 1632. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16808` → after: `L16808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16808) · [Before (L16808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16808)

```diff
-                           return `ladder:${mm.eventType}`;
+                           return `ladder:${DD.eventType}`;
```

#### 1633. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16819-L16820` → after: `L16819-L16820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16819-L16820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16819-L16820) · [Before (L16819-L16820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16819-L16820)

```diff
-                           } = mm, am = ` ${xm.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
-                           return [`minute ${Qm}`, `${Qm} minute`, `${Qm} minutes`, `${Qm} min`, ...1 === Qm ? ["first minute"] : []].some((mm => am.includes(` ${mm} `)))
+                           } = DD, cD = ` ${ED.toLowerCase().replace(/(\d)\.(?=\d)/g,"$1d").replace(/[^a-z0-9]+/g," ")} `;
+                           return [`minute ${aD}`, `${aD} minute`, `${aD} minutes`, `${aD} min`, ...1 === aD ? ["first minute"] : []].some((DD => cD.includes(` ${DD} `)))
```

#### 1634. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16837` → after: `L16837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16837) · [Before (L16837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16837)

```diff
-                     const hZ = (0, lO.B)((() => Promise.all([Qm.e(119).then((() => Qm.t(8475, 17))), Qm.e(118).then((() => Qm.t(8470, 17)))]).then((mm => {
+                     const oA = (0, fk.u)((() => Promise.all([aD.e(119).then((() => aD.t(8502, 17))), aD.e(118).then((() => aD.t(8496, 17)))]).then((DD => {
```

#### 1635. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16850` → after: `L16850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16850) · [Before (L16850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16850)

```diff
-                       UZ = (0, lO.B)((() => Qm.e(121).then((() => Qm(8491))).then((mm => function(mm) {
+                       LA = (0, fk.u)((() => aD.e(121).then((() => aD(8535))).then((DD => function(DD) {
```

#### 1636. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16884` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16884) · [Before (L16884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16884)

```diff
-                       return /^-?\d+$/.test(Qm) ? `${mm.slice(0,xm)} ${Qm}` : /\d/.test(Qm) ? Qm : mm
+                       return /^-?\d+$/.test(aD) ? `${DD.slice(0,ED)} ${aD}` : /\d/.test(aD) ? aD : DD
```

#### 1637. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16900` → after: `L16900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16900) · [Before (L16900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16900)

```diff
-                       for (const Om of (0, MO.e)(mm, wZ, (0, MO.k)("\\w.,"))) {
+                       for (const kD of (0, lk.g)(DD, iA, (0, lk.j)("\\w.,"))) {
```

#### 1638. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16908` → after: `L16908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16908) · [Before (L16908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16908)

```diff
-                           if ((null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.shares.get(nm)) && void 0 !== am ? am : []).some((mm => {
+                           if ((null !== (cD = null === aD || void 0 === aD ? void 0 : aD.shares.get(TD)) && void 0 !== cD ? cD : []).some((DD => {
```

#### 1639. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16929` → after: `L16929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16929) · [Before (L16929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16929)

```diff
-                         return (0, MO.e)(Qm, new RegExp(`${(0,lO.h)(xm.toLowerCase())}(?![\\w])`), (0, MO.k)("\\w")).length > 0 || void 0 !== Xm && void 0 !== HZ(mm, Xm)
+                         return (0, lk.g)(aD, new RegExp(`${(0,fk.g)(ED.toLowerCase())}(?![\\w])`), (0, lk.j)("\\w")).length > 0 || void 0 !== mD && void 0 !== cP(DD, mD)
```

#### 1640. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16936` → after: `L16936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16936) · [Before (L16936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16936)

```diff
-                       for (const Qm of mm.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${xm}(?![\\w]|[.,]\\d)`, "g")))
+                       for (const aD of DD.matchAll(new RegExp(`\\b([A-Za-z][\\w-]*)\\s+${ED}(?![\\w]|[.,]\\d)`, "g")))
```

#### 1641. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16952` → after: `L16952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16952) · [Before (L16952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16952)

```diff
-                           return `don't reach ${xm}`;
+                           return `don't reach ${ED}`;
```

#### 1642. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16954` → after: `L16954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16954) · [Before (L16954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16954)

```diff
-                           return `doesn't reach ${xm}`;
+                           return `doesn't reach ${ED}`;
```

#### 1643. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16956` → after: `L16956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16956) · [Before (L16956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16956)

```diff
-                           return `didn't reach ${xm}`;
+                           return `didn't reach ${ED}`;
```

#### 1644. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16958` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16958) · [Before (L16958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16958)

```diff
-                           return `not reaching ${xm}`
+                           return `not reaching ${ED}`
```

#### 1645. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L16981` → after: `L16981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R16981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d738b3728aaaf564b4aa231c0f0afed2db300ea1...build/bloxd.io/1snwdh.321deb68#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/120.js#L16981) · [Before (L16981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d738b3728aaaf564b4aa231c0f0afed2db300ea1/bundles/bloxd.io/chunks/js/120.js#L16981)

```diff
-                         if (void 0 !== xm && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(xm)) return `${xm} ${Om}`
+                         if (void 0 !== ED && !/^(?:of|in|at|to|and|the|from|reach|reached|past)$/i.test(ED)) return `${ED} ${kD}`
```
