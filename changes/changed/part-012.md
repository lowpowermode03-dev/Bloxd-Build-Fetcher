# Changed — Bundle Modifications Report (Part 012 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `12 / 210` (**247** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1902 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 1662. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28687-L28720` → after: `L29559-L29560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29559-L29560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29559-L29560) · [Before (L28687-L28720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28687-L28720)

```diff
-                           }));
-                           return 0 === nD.length ? null : {
-                             nodes: TD,
-                             edges: nD
-                           }
-                         }(DD, ED, aD, mD)), null === TD) return null;
-                       const vD = Hm(aD, TD, !1),
-                         nD = await qz(DD, "the event flow's counts", (() => ED.getGameEventFlow({
-                           ...vD.request,
-                           requestedNodeIndices: vD.nodeKeys.map(((DD, ED) => ED))
-                         })));
-                       if (null === nD) return null;
-                       if (nD.arrowsPaused) return DD.push(rz), null;
-                       const sD = qm(vD, Qm(vD, nD), new Map),
-                         ID = Bm(TD);
-                       return {
- ... (18 more removed lines; see GitHub link above)
+                           })));
+                         return XU.length > 0 && UU.push(1 === XU.length ? XU[0] : `event heatmaps in ${XU.length} game categories`), dU
```

#### 1663. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28722-L28734` → after: `L29562-L29571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29562-L29571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29562-L29571) · [Before (L28722-L28734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28722-L28734)

```diff
-                     }
-                     async function Jz(DD, ED, aD) {
-                       const cD = await qz(DD, "player heatmaps", (() => ED.getGamePlayerHeatmap(aD)));
-                       if (null === cD) return [];
-                       const mD = Object.entries(cD.heatmapsByCategory).sort(((DD, ED) => {
-                           let [, aD] = DD, [, cD] = ED;
-                           return cD.totalCount - aD.totalCount
-                         })).slice(0, Qz),
-                         kD = [],
-                         TD = await Promise.all(mD.map((async DD => {
-                           var cD;
-                           let [mD, TD] = DD;
-                           const vD = await qz(kD, "event heatmaps in " + ("" === mD ? "the default game category" : "a game category"), (() => ED.getGameEventHeatmaps(aD, mD)));
+ 
+                       function am(UU) {
+                         const {
+                           [RE]: pU, ...aU
+                         } = UU;
+                         return aU
+                       }
+                       async function Em(UU, pU, aU, EU) {
+                         const [cU, XU, dU, HU, sU] = await Promise.all([wg(UU, "custom events", (async () => {
+                           const UU = await pU.getGameCustomEvents(aU);
```

#### 1664. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28736-L28738` → after: `L29573-L29574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29573-L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29573-L29574) · [Before (L28736-L28738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28736-L28738)

```diff
-                             gameCategoryId: mD,
-                             players: TD,
-                             events: null !== (cD = null === vD || void 0 === vD ? void 0 : vD.events) && void 0 !== cD ? cD : []
+                             byEvent: am(UU.byEvent),
+                             byGameCategory: UU.byGameCategory.filter((UU => UU.gameCategoryId !== RE))
```

#### 1665. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28740-L28752` → after: `L29576-L29578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29576-L29578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29576-L29578) · [Before (L28740-L28752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28740-L28752)

```diff
-                         })));
-                       return kD.length > 0 && DD.push(1 === kD.length ? kD[0] : `event heatmaps in ${kD.length} game categories`), TD
-                     }
- 
-                     function Rz(DD) {
-                       const {
-                         [Dc]: ED, ...aD
-                       } = DD;
-                       return aD
-                     }
-                     async function Xz(DD, ED, aD, cD) {
-                       const [mD, kD, TD, vD, nD] = await Promise.all([qz(DD, "custom events", (async () => {
-                         const DD = await ED.getGameCustomEvents(aD);
+                         })), wg(UU, "how many players sent each custom event", (async () => ({
+                           playerTotals: am((await pU.getGameCustomEventsPlayerTotals(aU)).playerTotals)
+                         }))), wg(UU, "the numbers custom events carry", (() => pU.getGameEventValues(aU))), wg(UU, "each player's latest number in custom events", (() => pU.getGamePlayerEventValues(aU))), pm(UU, pU, aU)]);
```

#### 1666. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28754-L28766` → after: `L29580-L29586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29580-L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29580-L29586) · [Before (L28754-L28766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28754-L28766)

```diff
-                           byEvent: Rz(DD.byEvent),
-                           byGameCategory: DD.byGameCategory.filter((DD => DD.gameCategoryId !== Dc))
-                         }
-                       })), qz(DD, "how many players sent each custom event", (async () => ({
-                         playerTotals: Rz((await ED.getGameCustomEventsPlayerTotals(aD)).playerTotals)
-                       }))), qz(DD, "the numbers custom events carry", (() => ED.getGameEventValues(aD))), qz(DD, "each player's latest number in custom events", (() => ED.getGamePlayerEventValues(aD))), Jz(DD, ED, aD)]);
-                       return {
-                         customEvents: mD,
-                         playerTotals: kD,
-                         eventValues: TD,
-                         playerEventValues: vD,
-                         heatmaps: nD,
-                         flow: await Bz(DD, ED, aD, cD, kD)
+                           customEvents: cU,
+                           playerTotals: XU,
+                           eventValues: dU,
+                           playerEventValues: HU,
+                           heatmaps: sU,
+                           flow: await Um(UU, pU, aU, EU, XU)
+                         }
```

#### 1667. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28768-L28776` → after: `L29588-L29615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29588-L29615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29588-L29615) · [Before (L28768-L28776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28768-L28776)

```diff
-                     }
-                     async function oz(DD, ED, aD) {
-                       var cD;
-                       const mD = aD.gameAnalyticsId;
-                       if (null === (0, vD.h)(mD)) return null;
-                       const kD = await qz(DD, sy, (() => ED.getGameWorldCodeDigest(mD)));
-                       return null !== kD && null === kD.digest && "isMissing" in kD && !0 === kD.isMissing && DD.push(sy), null !== (cD = null === kD || void 0 === kD ? void 0 : kD.digest) && void 0 !== cD ? cD : null
-                     }
-                     var Lz = aD(10358);
+                       async function cm(UU, pU, aU) {
+                         var EU;
+                         const cU = aU.gameAnalyticsId;
+                         if (null === (0, HU.j)(cU)) return null;
+                         const XU = await wg(UU, MM, (() => pU.getGameWorldCodeDigest(cU)));
+                         return null !== XU && null === XU.digest && "isMissing" in XU && !0 === XU.isMissing && UU.push(MM), null !== (EU = null === XU || void 0 === XU ? void 0 : XU.digest) && void 0 !== EU ? EU : null
+                       }
+                       async function Xm(UU, pU, aU) {
+                         const EU = [],
+                           cU = pU.gameAnalyticsId,
+                           [XU, dU, HU, sU, hU] = await Promise.all([wg(EU, "the game's daily stats", (() => UU.getGameStats(cU))), wg(EU, "the median custom game's figures", (() => UU.getCustomGameBaseline())), wg(EU, "concurrent players", (() => UU.getGameCcu(cU, "30d"))), Em(EU … [truncated]
+                         return {
+                           game: pU,
+                           exportedAtMs: Date.now(),
+                           stats: XU,
+                           baseline: dU,
+ ... (12 more added lines; see GitHub link above)
```

#### 1668. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28778-L28850` → after: `L29617-L29690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29617-L29690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29617-L29690) · [Before (L28778-L28850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28778-L28850)

```diff
-                     function xz(DD) {
-                       let {
-                         title: ED,
-                         text: aD,
-                         renderText: mD,
-                         loadingText: kD,
-                         isLoadingStopped: vD = !1,
-                         loadingAction: nD,
-                         note: sD,
-                         actions: ID,
-                         notice: uD,
-                         isExpanded: yD,
-                         onExpandedChange: SD
-                       } = DD;
-                       const {
-                         t: CD
- ... (57 more removed lines; see GitHub link above)
+                       function Hm(UU) {
+                         let {
+                           title: pU,
+                           text: aU,
+                           renderText: cU,
+                           loadingText: XU,
+                           isLoadingStopped: HU = !1,
+                           loadingAction: sU,
+                           note: hU,
+                           actions: DU,
+                           notice: vU,
+                           isExpanded: AU,
+                           onExpandedChange: nU
+                         } = UU;
+                         const {
+                           t: MU
+ ... (58 more added lines; see GitHub link above)
```

#### 1669. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28872-L28873` → after: `L29693-L29697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29693-L29697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29693-L29697) · [Before (L28872-L28873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28872-L28873)

```diff
-                       }))
-                     }
+                       }
+                       const sm = 6e4,
+                         hm = 3,
+                         Dm = 2e4,
+                         Am = 1e3;
```

#### 1670. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28875-L28878` → after: `L29699-L29711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29699-L29711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29699-L29711) · [Before (L28875-L28878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28875-L28878)

```diff
-                     function Yz(DD) {
-                       return {
-                         checkedNumbers: AF(DD),
-                         numberFacts: Zr(DD)
+                       function nm(UU, pU) {
+                         return new Promise(((aU, EU) => {
+                           if (pU.aborted) return void EU((0, yh.f)(pU));
+                           const cU = () => {
+                               clearTimeout(XU), EU((0, yh.f)(pU))
+                             },
+                             XU = setTimeout((() => {
+                               pU.removeEventListener("abort", cU), aU()
+                             }), UU);
+                           pU.addEventListener("abort", cU, {
+                             once: !0
+                           })
+                         }))
```

#### 1671. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28882-L28884` → after: `L29714-L29719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29714-L29719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29714-L29719) · [Before (L28882-L28884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28882-L28884)

```diff
-                     function Uz(DD) {
-                       return `${DD.ageBand}|${DD.gameTier}`
-                     }
+                       function Mm(UU) {
+                         return {
+                           checkedNumbers: HC(UU),
+                           numberFacts: zG(UU)
+                         }
+                       }
```

#### 1672. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28886-L28890` → after: `L29721-L29722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29721-L29722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29721-L29722) · [Before (L28886-L28890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28886-L28890)

```diff
-                     function pz(DD) {
-                       const [ED, aD] = DD.split("|");
-                       return {
-                         ageBand: ED,
-                         gameTier: aD
+                       function Km(UU) {
+                         return `${UU.ageBand}|${UU.gameTier}`
```

#### 1673. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28894-L28930` → after: `L29725-L29757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29725-L29757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29725-L29757) · [Before (L28894-L28930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28894-L28930)

```diff
-                     function gz(DD) {
-                       var ED, aD;
-                       let {
-                         game: mD,
-                         canOverride: kD,
-                         onOpenStat: TD,
-                         onAnswerShown: vD
-                       } = DD;
-                       const {
-                         t: nD
-                       } = (0, FD.H)(), {
-                         userContext: sD,
-                         isUserContextUpdating: ID
-                       } = (0, jD.d)(), [uD, yD] = (0, cD.useState)(null), [SD, CD] = (0, cD.useState)(null), [VD, eD] = (0, cD.useState)(null), [bD, MD] = (0, cD.useState)(null), [AD, PD] = (0, cD.useState)("asking"), [ND, GD] = (0, cD.useState)(0), tD = (0, cD.useRef)(null), KD  … [truncated]
-                       (0, cD.useEffect)((() => {
-                         if (ID) return;
- ... (21 more removed lines; see GitHub link above)
+                       function Vm(UU) {
+                         const [pU, aU] = UU.split("|");
+                         return {
+                           ageBand: pU,
+                           gameTier: aU
+                         }
+                       }
+ 
+                       function bm(UU) {
+                         var pU, aU;
+                         let {
+                           game: cU,
+                           canOverride: XU,
+                           onOpenStat: dU,
+                           onAnswerShown: HU
+                         } = UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 1674. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28932-L28967` → after: `L29759-L29765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29759-L29765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29759-L29765) · [Before (L28932-L28967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28932-L28967)

```diff
-                         }(new Kz(sD), JD, ED.edges.length > 0 ? ED : null).then((ED => {
-                           DD && yD(ED)
-                         })).catch((DD => {
-                           console.error("Studio AI couldn't load the game's data", DD)
-                         })), () => {
-                           DD = !1
-                         }
-                       }), [ID, sD, JD]), (0, cD.useEffect)((() => {
-                         if (!qD) return;
-                         const DD = setTimeout((() => {
-                           BD(!1)
-                         }), 2e3);
-                         return () => {
-                           clearTimeout(DD)
-                         }
-                       }), [qD]);
- ... (20 more removed lines; see GitHub link above)
+                         }), [DU, hU, YU]), (0, EU.useEffect)((() => {
+                           if (!BU) return;
+                           const UU = setTimeout((() => {
+                             uU(!1)
+                           }), 2e3);
+                           return () => {
+                             clearTimeout(UU)
```

#### 1675. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28969-L28980` → after: `L29767-L29769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29767-L29769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29767-L29769) · [Before (L28969-L28980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28969-L28980)

```diff
-                         }(uD)), [uD]),
-                         xD = (0, cD.useMemo)((() => null === uD || null === oD ? null : Yz(NC(uD, pz(oD)))), [uD, oD]),
-                         iD = null === xD ? null : NF(xD.checkedNumbers),
-                         zD = null !== SD,
-                         fD = IE(mD.name) || "game",
-                         lD = function(DD, ED) {
-                           var aD, cD;
-                           return JSON.stringify([pS, DD.gameAnalyticsId, DD.name, null !== (aD = DD.genre) && void 0 !== aD ? aD : null, null !== (cD = DD.description) && void 0 !== cD ? cD : null, DD.gameUpdatedAt, null === DD.ranks, null !== ED && void 0 !== ED ? ED : "estimate … [truncated]
-                         }(JD, null === SD ? null : Uz(SD));
-                       (0, cD.useEffect)((() => {
-                         var DD, ED;
-                         const aD = qC(lD),
+                         }), [BU]);
+                         const NU = null === vU ? null : eV(vU),
+                           LU = null !== nU && void 0 !== nU ? nU : NU,
```

#### 1676. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L28982-L29011` → after: `L29771-L29779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29771-L29779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29771-L29779) · [Before (L28982-L29011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L28982-L29011)

```diff
-                           mD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.ageBand) && void 0 !== DD ? DD : null,
-                           kD = void 0 !== (null === aD || void 0 === aD ? void 0 : aD.ageBand) && null !== mD && aD.ageBand !== mD,
-                           TD = void 0 !== (null === aD || void 0 === aD ? void 0 : aD.numbersKey) && aD.numbersKey === iD ? xD : null;
-                         if (eD(null === aD || kD ? null : {
-                             text: aD.text,
-                             trackLines: null !== (ED = aD.trackLines) && void 0 !== ED ? ED : null,
-                             checks: TD
-                           }), MD(null), PD("asking"), null === uD || null === cD || null === mD || null === iD) return;
-                         const vD = null === uD.worldCode && uD.missing.includes(sy),
-                           nD = null !== aD && function(DD, ED) {
-                             return !(void 0 !== DD.ageBand && DD.ageBand !== ED.ageBand || !0 === DD.isCodeMissing && !ED.isCodeMissing) && (DD.isFinal || DD.numbersKey === ED.numbersKey)
-                           }(aD, {
-                             ageBand: mD,
-                             isCodeMissing: vD,
-                             numbersKey: iD
-                           }) ? aD : null;
- ... (14 more removed lines; see GitHub link above)
+                           SU = (0, EU.useMemo)((() => Ql(vU)), [vU]),
+                           iU = (0, EU.useMemo)((() => null === vU || null === GU ? null : Mm(mV(vU, Vm(GU)))), [vU, GU]),
+                           jU = null === iU ? null : hC(iU.checkedNumbers),
+                           eU = null !== nU,
+                           QU = vp(cU.name) || "game",
+                           tU = ab(YU, null === nU ? null : Km(nU));
+                         (0, EU.useEffect)((() => {
+                           var UU, pU;
+                           const aU = (EU = tU, cb(Hb(), EU, Date.now()));
```

#### 1677. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29013-L29064` → after: `L29781-L29791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29781-L29791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29781-L29791) · [Before (L29013-L29064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29013-L29064)

```diff
-                           const mD = await yD.askRepair(cD, ID.signal);
-                           "unchanged" !== mD.outcome ? "answered" === mD.outcome ? (CD({
-                             text: mD.text,
-                             trackLines: null !== (aD = DD.trackLines) && void 0 !== aD ? aD : null,
-                             checks: ED
-                           }), JC(lD, {
-                             ...DD,
-                             text: mD.text,
-                             isFinal: !0
-                           })) : console.warn(`Studio AI couldn't repair its answer (${mD.outcome}), so the first one stays`) : BC(lD)
-                         };
-                         return (async () => {
-                           if (zD && await hz(lz, ID.signal), null === nD)
-                             for (let DD = 1;; DD++) {
-                               const ED = await yD.askOverview(cD, ID.signal);
-                               if ("answered" === ED.outcome) {
- ... (36 more removed lines; see GitHub link above)
+                           const cU = null === GU ? null : Vm(GU),
+                             XU = null !== (UU = null === cU || void 0 === cU ? void 0 : cU.ageBand) && void 0 !== UU ? UU : null,
+                             dU = void 0 !== (null === aU || void 0 === aU ? void 0 : aU.ageBand) && null !== XU && aU.ageBand !== XU,
+                             HU = void 0 !== (null === aU || void 0 === aU ? void 0 : aU.numbersKey) && aU.numbersKey === jU ? iU : null;
+                           if (CU(null === aU || dU ? null : {
+                               text: aU.text,
+                               trackLines: null !== (pU = aU.trackLines) && void 0 !== pU ? pU : null,
+                               checks: HU
+                             }), WU(null), lU("asking"), null === vU || null === cU || null === XU || null === jU) return;
+                           const sU = null === vU.worldCode && vU.missing.includes(MM),
+                             DU = null !== aU && sb(aU, {
```

#### 1678. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29066` → after: `L29793-L29801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29793-L29801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29793-L29801) · [Before (L29066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29066)

```diff
-                               gameTier: ED
+                               isCodeMissing: sU,
+                               numbersKey: jU
+                             }) ? aU : null;
+                           if (null !== DU && (DU.isFinal || null === IU.current)) return;
+                           const AU = new AbortController,
+                             nU = new yg(hU, YU.gameAnalyticsId, IU.current);
+                           let MU = null !== aU && !dU;
+                           const KU = UU => {
+                               MU ? WU(UU) : (MU = !0, CU(UU))
```

#### 1679. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29068-L29071` → after: `L29803-L29851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29803-L29851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29803-L29851) · [Before (L29068-L29071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29068-L29071)

```diff
-                             cD = null !== RD && Uz(RD) === Uz(aD);
-                           return {
-                             value: Uz(aD),
-                             label: cD ? `${YD(aD)} (${nD("estimate")})` : YD(aD)
+                             VU = setTimeout((() => {
+                               lU((UU => "asking" === UU ? "slow" : UU))
+                             }), Dm);
+                           PU.current = () => {
+                             AU.abort(), lU("stopped")
+                           };
+                           const bU = async (UU, pU) => {
+                             var aU;
+                             const EU = await nU.askRepair(cU, AU.signal);
+                             "unchanged" !== EU.outcome ? "answered" === EU.outcome ? (KU({
+                               text: EU.text,
+                               trackLines: null !== (aU = UU.trackLines) && void 0 !== aU ? aU : null,
+                               checks: pU
+                             }), Db(tU, {
+                               ...UU,
+                               text: EU.text,
+ ... (33 more added lines; see GitHub link above)
```

#### 1680. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29073-L29111` → after: `L29853-L29919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29853-L29919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29853-L29919) · [Before (L29073-L29111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29073-L29111)

```diff
-                         })))),
-                         pD = {
-                           value: "",
-                           label: nD("Estimating...")
-                         },
-                         gD = {
-                           asking: nD("Bot.xd is thinking"),
-                           slow: nD("Bot.xd is still thinking. When the AI is busy, this can take a few minutes."),
-                           stopped: nD("Stopped."),
-                           failed: nD("Bot.xd couldn't answer right now.")
-                         } [AD];
-                       return (0, QD.jsx)(xz, {
-                         title: nD("AI overview"),
-                         text: null !== (aD = null === VD || void 0 === VD ? void 0 : VD.text) && void 0 !== aD ? aD : null,
-                         renderText: (DD, ED) => {
-                           var aD, cD, mD, kD, vD, nD;
- ... (23 more removed lines; see GitHub link above)
+                         }), [vU, GU, iU, jU, eU, tU, hU, YU, RU]), (0, EU.useLayoutEffect)((() => {
+                           ZU || null === rU || (CU(rU), WU(null))
+                         }), [ZU, rU]);
+                         const JU = null !== (pU = null === bU || void 0 === bU ? void 0 : bU.text) && void 0 !== pU ? pU : null;
+                         (0, EU.useEffect)((() => {
+                           null !== JU && (null === HU || void 0 === HU || HU())
+                         }), [JU, HU]);
+                         const yU = UU => `${sU(IV[UU.ageBand])}, ${sU(xV.get(UU.gameTier))}`,
+                           kU = PV.flatMap((UU => ZV.map((pU => {
+                             const aU = {
+                                 ageBand: UU,
+                                 gameTier: pU
+                               },
+                               EU = null !== NU && Km(NU) === Km(aU);
+                             return {
+                               value: Km(aU),
+ ... (51 more added lines; see GitHub link above)
```

#### 1681. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29113` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29921) · [Before (L29113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29113)

```diff
-                               GD((DD => DD + 1))
+                               CU(rU), WU(null)
```

#### 1682. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29115-L29134` → after: `L29923-L29942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29923-L29942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29923-L29942) · [Before (L29115-L29134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29115-L29134)

```diff
-                             children: nD("Ask again")
-                           })]
-                         }),
-                         note: nD("Answered by AI. AI can get things wrong, so try its ideas and check your numbers afterwards."),
-                         isExpanded: HD,
-                         onExpandedChange: rD,
-                         notice: null === bD ? void 0 : (0, QD.jsxs)(WD.Y, {
-                           onClick: () => {
-                             eD(bD), MD(null)
-                           },
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "sparkle"
-                           }), nD("A better answer is available")]
-                         }),
-                         actions: (0, QD.jsxs)(QD.Fragment, {
-                           children: [kD && (0, QD.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "sparkle"
+                             }), sU("A better answer is available")]
+                           }),
+                           actions: (0, xU.jsxs)(xU.Fragment, {
+                             children: [XU && (0, xU.jsx)("div", {
+                               className: "StudioAiAskOverride",
+                               children: (0, xU.jsx)(Up.d, {
+                                 options: null === LU ? [oU] : kU,
+                                 value: null === LU ? oU : kU.find((UU => UU.value === Km(LU))),
+                                 disabled: null === LU,
+                                 onChange: UU => {
+                                   const pU = Vm(UU.value);
+                                   UU.value !== GU && zU(!1), MU(null !== NU && Km(pU) === Km(NU) ? null : pU)
+                                 }
+                               })
+ ... (4 more added lines; see GitHub link above)
```

#### 1683. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29136-L29138` → after: `L29944-L29963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29944-L29963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29944-L29963) · [Before (L29136-L29138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29136-L29138)

```diff
-                               onChange: DD => {
-                                 const ED = pz(DD.value);
-                                 DD.value !== oD && rD(!1), CD(null !== RD && Uz(ED) === Uz(RD) ? null : ED)
+                               onClick: () => {
+                                 null !== vU && (0, np.downloadBlob)(new Blob([(0, dm.c)(OV(vU))], {
+                                   type: "application/zip"
+                                 }), `${QU} - AI prompts.zip`)
+                               }
+                             }), (0, xU.jsx)(Mp, {
+                               small: !0,
+                               icon: BU ? "check" : "file-lines",
+                               label: sU("Download and copy this prompt to ask any AI about your game"),
+                               disabled: null === LU,
+                               onClick: () => {
+                                 if (null === vU || null === LU) return;
+                                 const UU = wV(vU, LU);
+                                 (0, np.downloadBlob)(new Blob([UU], {
+                                   type: "text/markdown;charset=utf-8"
+                                 }), `${QU} - AI prompt.md`), (0, kh.h)(UU).then((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1684. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29141-L29166` → after: `L29984-L30024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R29984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L29984-L30024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L29984-L30024) · [Before (L29141-L29166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29141-L29166)

```diff
-                           }), kD && (0, QD.jsx)(yE, {
-                             small: !0,
-                             icon: "layer-group",
-                             label: nD("Download the AI prompt for every age and game stage"),
-                             disabled: null === uD,
-                             onClick: () => {
-                               null !== uD && (0, uE.downloadBlob)(new Blob([(0, Lz.b)(tC(uD))], {
-                                 type: "application/zip"
-                               }), `${fD} - AI prompts.zip`)
-                             }
-                           }), (0, QD.jsx)(yE, {
-                             small: !0,
-                             icon: qD ? "check" : "file-lines",
-                             label: nD("Download and copy this prompt to ask any AI about your game"),
-                             disabled: null === XD,
-                             onClick: () => {
- ... (10 more removed lines; see GitHub link above)
+                           }
+                         }
+                         const {
+                           preview: aU
+                         } = UU;
+                         return {
+                           gameAnalyticsId: (0, HU.d)(aU.schematicId),
+                           name: aU.name,
+                           thumbnail: (0, xU.jsx)(qU.c, {
+                             game: aU
+                           })
+                         }
+                       }
+ 
+                       function lm(UU) {
+                         let {
+ ... (25 more added lines; see GitHub link above)
```

#### 1685. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29169-L29206` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30027) · [Before (L29169-L29206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29169-L29206)

```diff
-                       })
-                     }
-                     var Zz = aD(3074),
-                       Oz = aD(8691),
-                       dz = aD(2108);
-                     const Df = 8,
-                       Ef = 300;
- 
-                     function af(DD) {
-                       let {
-                         isSelected: ED,
-                         onSelect: aD,
-                         icon: cD,
-                         thumbnail: mD,
-                         name: kD
-                       } = DD;
- ... (22 more removed lines; see GitHub link above)
+                       }
```

#### 1686. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29208-L29260` → after: `L30029-L30048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30029-L30048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30029-L30048) · [Before (L29208-L29260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29208-L29260)

```diff
-                     function mf(DD) {
-                       let {
-                         selection: ED,
-                         onSelect: aD,
-                         excludeSchematicId: mD
-                       } = DD;
-                       const {
-                         t: kD
-                       } = (0, FD.H)(), {
-                         userContext: TD,
-                         isUserContextUpdating: nD
-                       } = (0, jD.d)(), [sD, ID] = (0, cD.useState)(!1), [uD, yD] = (0, cD.useState)(""), [SD, eD] = (0, cD.useState)(""), [bD, PD] = (0, cD.useState)(null), [ND, GD] = (0, cD.useState)(!1), tD = (0, cD.useRef)(null), HD = (0, cD.useRef)(null), rD = (0, cD.useRef)( … [truncated]
-                       (0, Zz.e)(tD, (() => {
-                         ID(!1)
-                       }), HD), (0, cD.useEffect)((() => {
-                         const DD = setTimeout((() => {
- ... (37 more removed lines; see GitHub link above)
+                       function Rm(UU) {
+                         let {
+                           selection: pU,
+                           onSelect: aU,
+                           excludeSchematicId: cU
+                         } = UU;
+                         const {
+                           t: XU
+                         } = (0, KU.J)(), {
+                           userContext: dU,
+                           isUserContextUpdating: HU
+                         } = (0, VU.d)(), [sU, hU] = (0, EU.useState)(!1), [DU, vU] = (0, EU.useState)(""), [AU, nU] = (0, EU.useState)(""), [CU, rU] = (0, EU.useState)(null), [qU, lU] = (0, EU.useState)(!1), RU = (0, EU.useRef)(null), FU = (0, EU.useRef)(null), PU = (0, EU.useRef … [truncated]
+                         (0, Cm.e)(RU, (() => {
+                           hU(!1)
+                         }), FU), (0, EU.useEffect)((() => {
+                           const UU = setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1687. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29262-L29269` → after: `L30050-L30095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30050-L30095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30050-L30095) · [Before (L29262-L29269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29262-L29269)

```diff
-                           const {
-                             preview: aD
-                           } = DD;
-                           return {
-                             gameAnalyticsId: (0, vD.d)(aD.schematicId),
-                             name: aD.name,
-                             thumbnail: (0, QD.jsx)(AD.d, {
-                               game: aD
+                         }), [DU]);
+                         const ZU = dU.playerHasRank("developer");
+                         (0, EU.useEffect)((() => {
+                           if (!sU || HU) return;
+                           const UU = PU.current + 1;
+                           PU.current = UU, lU(!1), bU.e.getPublishedGamePreviews(dU, {
+                             searchQuery: "" === AU ? null : AU,
+                             pageNumber: 1,
+                             pageSize: fm,
+                             onlyFavouriteGames: !1,
+                             onlyOwnedGames: !1,
+                             onlyApprovedGames: !1,
+                             schematicIdsToExclude: null === cU ? [] : [cU],
+                             gameCategories: [],
+                             upAndComing: !1,
+                             firstPartyGameNames: ZU ? MU.e : void 0
+ ... (30 more added lines; see GitHub link above)
```

#### 1688. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29271-L29317` → after: `L30097-L30104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30097-L30104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30097-L30104) · [Before (L29271-L29317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29271-L29317)

```diff
-                           }
-                         }(DD, kD))),
-                         JD = {
-                           type: "customGamePercentiles"
-                         },
-                         RD = "customGamePercentiles" === ED.type ? kD("studio:comparisonCustomGamePercentiles") : ED.name,
-                         XD = DD => {
-                           aD(DD), ID(!1)
-                         };
-                       return (0, QD.jsxs)("div", {
-                         className: "StudioComparisonPicker",
-                         children: [(0, QD.jsx)("div", {
-                           className: "StudioComparisonPickerAnchor",
-                           ref: HD,
-                           children: (0, QD.jsxs)(WD.Y, {
-                             active: sD,
- ... (31 more removed lines; see GitHub link above)
+                           }), sU && (0, xU.jsxs)(Tp.e, {
+                             level: 2,
+                             surface: "card",
+                             className: "StudioComparisonPickerPanel",
+                             ref: RU,
+                             children: [(0, xU.jsx)(lm, {
+                               isSelected: Ra(pU, BU),
+                               onSelect: () => {
```

#### 1689. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29319-L29342` → after: `L30106-L30117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30106-L30117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30106-L30117) · [Before (L29319-L29342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29319-L29342)

```diff
-                               }
-                             })]
-                           }), (0, QD.jsxs)("div", {
-                             className: "StudioComparisonPickerResults",
-                             children: [null === BD && !ND && (0, QD.jsx)("div", {
-                               className: "StudioComparisonPickerMessage",
-                               children: (0, QD.jsx)(MD.c, {
-                                 loaderType: "Secondary"
-                               })
-                             }), ND && (0, QD.jsx)("div", {
-                               className: "StudioComparisonPickerMessage SmallTextLight",
-                               children: kD("studio:comparisonSearchFailed")
-                             }), !ND && null !== BD && 0 === BD.length && (0, QD.jsx)("div", {
-                               className: "StudioComparisonPickerMessage SmallTextLight",
-                               children: kD("general:noResults")
-                             }), !ND && null !== BD && BD.map((DD => {
- ... (8 more removed lines; see GitHub link above)
+                               },
+                               icon: (0, xU.jsx)(fU.d, {
+                                 name: "globe"
+                               }),
+                               name: XU("studio:comparisonCustomGamePercentiles")
+                             }), (0, xU.jsxs)("div", {
+                               className: "StudioComparisonPickerSearch",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "magnifying-glass"
+                               }), (0, xU.jsx)(IU.e, {
+                                 placeholderText: XU("studio:comparisonSearchGames"),
+                                 onValueChange: UU => {
```

#### 1690. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29344-L29348` → after: `L30119-L30149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30119-L30149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30119-L30149) · [Before (L29344-L29348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29344-L29348)

```diff
-                                 },
-                                 thumbnail: DD.thumbnail,
-                                 name: DD.name
-                               }, DD.gameAnalyticsId)
-                             }))]
+                                 }
+                               })]
+                             }), (0, xU.jsxs)("div", {
+                               className: "StudioComparisonPickerResults",
+                               children: [null === zU && !qU && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage",
+                                 children: (0, xU.jsx)(WU.c, {
+                                   loaderType: "Secondary"
+                                 })
+                               }), qU && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage SmallTextLight",
+                                 children: XU("studio:comparisonSearchFailed")
+                               }), !qU && null !== zU && 0 === zU.length && (0, xU.jsx)("div", {
+                                 className: "StudioComparisonPickerMessage SmallTextLight",
+                                 children: XU("general:noResults")
+                               }), !qU && null !== zU && zU.map((UU => {
+ ... (15 more added lines; see GitHub link above)
```

#### 1691. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29350-L29352` → after: `L30151-L30152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30151-L30152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30151-L30152) · [Before (L29350-L29352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29350-L29352)

```diff
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1692. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29354-L29376` → after: `L30154-L30155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30154-L30155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30154-L30155) · [Before (L29354-L29376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29354-L29376)

```diff
-                     function kf(DD) {
-                       let {
-                         selection: ED,
-                         onSelect: aD,
-                         excludeSchematicId: cD,
-                         isUnavailable: mD,
-                         platformScope: kD,
-                         onPlatformScopeChange: TD
-                       } = DD;
-                       const {
-                         t: vD
-                       } = (0, FD.H)(), nD = function(DD) {
-                         return Ra.e.map((ED => ({
-                           value: ED,
-                           label: xa(ED, DD)
-                         })))
- ... (7 more removed lines; see GitHub link above)
+                       function Fm(UU) {
+                         let {
```

#### 1693. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29379-L29384` → after: `L30158-L30167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30158-L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30158-L30167) · [Before (L29379-L29384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29379-L29384)

```diff
-                           excludeSchematicId: cD
-                         }), (0, QD.jsx)(zD.c, {
-                           hoverInfo: vD("studio:comparisonInfo"),
-                           placement: "top"
-                         }), (0, QD.jsxs)("span", {
-                           className: "StudioComparisonBarDevice",
+                           excludeSchematicId: EU,
+                           isUnavailable: cU,
+                           platformScope: XU,
+                           onPlatformScopeChange: dU
+                         } = UU;
+                         const {
+                           t: HU
+                         } = (0, KU.J)(), sU = dE(HU);
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioComparisonBar",
```

#### 1694. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29387` → after: `L30170-L30174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30170-L30174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30170-L30174) · [Before (L29387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29387)

```diff
-                             children: vD("studio:device")
+                             children: HU("studio:compareAgainst")
+                           }), (0, xU.jsx)(Rm, {
+                             selection: pU,
+                             onSelect: aU,
+                             excludeSchematicId: EU
```

#### 1695. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29389-L29394` → after: `L30176-L30193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30176-L30193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30176-L30193) · [Before (L29389-L29394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29389-L29394)

```diff
-                             options: nD,
-                             value: nD.find((DD => DD.value === kD)),
-                             onChange: DD => {
-                               TD(DD.value)
-                             },
-                             keyboard: !0
+                             hoverInfo: HU("studio:comparisonInfo"),
+                             placement: "top"
+                           }), (0, xU.jsxs)("span", {
+                             className: "StudioComparisonBarDevice",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioComparisonBarLabel SmallTextLight",
+                               children: HU("studio:device")
+                             }), (0, xU.jsx)(Up.d, {
+                               options: sU,
+                               value: sU.find((UU => UU.value === XU)),
+                               onChange: UU => {
+                                 dU(UU.value)
+                               },
+                               keyboard: !0
+                             })]
+                           }), cU && (0, xU.jsx)("span", {
+ ... (2 more added lines; see GitHub link above)
```

#### 1696. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29396-L29415` → after: `L30195-L30210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30195-L30210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30195-L30210) · [Before (L29396-L29415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29396-L29415)

```diff
-                         }), mD && (0, QD.jsx)("span", {
-                           className: "StudioComparisonBarUnavailable SmallTextLight",
-                           children: vD("studio:comparisonUnavailable")
-                         })]
-                       })
-                     }
-                     var Tf = aD(5279),
-                       vf = aD(5288),
-                       nf = aD(5356),
-                       sf = aD(10365),
-                       If = aD(6377);
-                     const uf = 1e3;
- 
-                     function yf(DD, ED) {
-                       const aD = Math.max(0, Math.round(DD / 1e3));
-                       return ED("studio:boostDuration", {
- ... (4 more removed lines; see GitHub link above)
+                         })
+                       }
+                       var Pm = aU(5405),
+                         Im = aU(5414),
+                         Zm = aU(5475),
+                         xm = aU(10451),
+                         zm = aU(6503);
+                       const Bm = 1e3;
+ 
+                       function um(UU, pU) {
+                         const aU = Math.max(0, Math.round(UU / 1e3));
+                         return pU("studio:boostDuration", {
+                           minutes: Math.floor(aU / 60),
+                           seconds: String(aU % 60).padStart(2, "0")
+                         })
+                       }
```

#### 1697. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29417-L29421` → after: `L30212-L30216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30212-L30216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30212-L30216) · [Before (L29417-L29421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29417-L29421)

```diff
-                     function Sf(DD) {
-                       const ED = Math.ceil(Math.max(0, DD) / 36e5),
-                         aD = Math.floor(ED / 24);
-                       return aD >= 1 ? `${aD} day${1===aD?"":"s"}` : ED >= 1 ? `${ED} hour${1===ED?"":"s"}` : "less than an hour"
-                     }
+                       function Ym(UU) {
+                         const pU = Math.ceil(Math.max(0, UU) / 36e5),
+                           aU = Math.floor(pU / 24);
+                         return aU >= 1 ? `${aU} day${1===aU?"":"s"}` : pU >= 1 ? `${pU} hour${1===pU?"":"s"}` : "less than an hour"
+                       }
```

#### 1698. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29423-L29459` → after: `L30218-L30252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30218-L30252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30218-L30252) · [Before (L29423-L29459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29423-L29459)

```diff
-                     function Cf(DD) {
-                       var ED, aD, mD;
-                       let {
-                         schematicId: kD,
-                         published: vD,
-                         approvalInfo: nD,
-                         userContext: sD
-                       } = DD;
-                       const {
-                         t: ID
-                       } = (0, FD.H)(), {
-                         statusText: uD,
-                         rowText: yD
-                       } = (0, sf.i)(), [SD, CD] = (0, cD.useState)(null), [jD, eD] = (0, cD.useState)(!1);
-                       (0, nf.c)();
-                       const bD = (0, Tf.A)();
- ... (21 more removed lines; see GitHub link above)
+                       function Nm(UU) {
+                         var pU, aU, cU;
+                         let {
+                           schematicId: XU,
+                           published: HU,
+                           approvalInfo: sU,
+                           userContext: hU
+                         } = UU;
+                         const {
+                           t: DU
+                         } = (0, KU.J)(), {
+                           statusText: vU,
+                           rowText: AU
+                         } = (0, xm.d)(), [nU, MU] = (0, EU.useState)(null), [VU, CU] = (0, EU.useState)(!1);
+                         (0, Zm.e)();
+                         const rU = (0, Pm.A)();
+ ... (19 more added lines; see GitHub link above)
```

#### 1699. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29461-L29463` → after: `L30254-L30269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30254-L30269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30254-L30269) · [Before (L29461-L29463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29461-L29463)

```diff
-                             className: "StudioGameBoostTitle",
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "ranking-star"
+                             className: "StudioGameBoostInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGameBoostTitle",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "ranking-star"
+                               }), (0, xU.jsx)("span", {
+                                 children: DU("studio:boostTitle")
+                               })]
+                             }), (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostExplainer")
+                             })]
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioGameBoostStat",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatValue StudioGameBoostSkeletonBar"
```

#### 1700. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29465` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30271-L30272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30271-L30272) · [Before (L29465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29465)

```diff
-                               children: ID("studio:boostTitle")
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTokensLeftLabel")
```

#### 1701. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29467-L29477` → after: `L30274-L30278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30274-L30278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30274-L30278) · [Before (L29467-L29477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29467-L29477)

```diff
-                           }), (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostExplainer")
-                           })]
-                         }), (0, QD.jsxs)("div", {
-                           className: "StudioGameBoostStat",
-                           children: [(0, QD.jsx)("span", {
-                             className: "StudioGameBoostStatValue StudioGameBoostSkeletonBar"
-                           }), (0, QD.jsx)("span", {
-                             className: "StudioGameBoostStatLabel",
-                             children: ID("studio:boostTokensLeftLabel")
+                           }), (0, xU.jsxs)(TU.c, {
+                             disabled: !0,
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "ranking-star"
+                             }), " ", DU("studio:boostStart")]
```

#### 1702. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29479-L29510` → after: `L30280-L30303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30280-L30303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30280-L30303) · [Before (L29479-L29510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29479-L29510)

```diff
-                         }), (0, QD.jsxs)(WD.h, {
-                           disabled: !0,
-                           children: [(0, QD.jsx)(wD.e, {
-                             name: "ranking-star"
-                           }), " ", ID("studio:boostStart")]
-                         })]
-                       });
-                       const GD = DD => {
-                           eD(!0), DD.then((DD => {
-                             CD(DD)
-                           })).catch((DD => {
-                             var ED;
-                             console.error("Failed to change game boost", DD), uc.NotificationProvider.showAlertPopup({
-                               title: ID("studio:boostFailed"),
-                               subtitle: null !== (ED = null === DD || void 0 === DD ? void 0 : DD.errorMessageForUser) && void 0 !== ED ? ED : ""
-                             })
- ... (16 more removed lines; see GitHub link above)
+                         });
+                         const FU = UU => {
+                             CU(!0), UU.then((UU => {
+                               MU(UU)
+                             })).catch((UU => {
+                               var pU;
+                               console.error("Failed to change game boost", UU), SE.NotificationProvider.showAlertPopup({
+                                 title: DU("studio:boostFailed"),
+                                 subtitle: null !== (pU = null === UU || void 0 === UU ? void 0 : UU.errorMessageForUser) && void 0 !== pU ? pU : ""
+                               })
+                             })).finally((() => {
+                               CU(!1)
+                             }))
+                           },
+                           PU = null === qU ? 0 : Math.max(0, qU.endsAt - rU),
+                           IU = null !== WU && WU.endsAt > rU && WU.schematicId !== XU,
+ ... (8 more added lines; see GitHub link above)
```

#### 1703. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29512-L29514` → after: `L30305-L30332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30305-L30332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30305-L30332) · [Before (L29512-L29514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29512-L29514)

```diff
-                             className: "StudioGameBoostTitle",
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "ranking-star"
+                             className: "StudioGameBoostInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGameBoostTitle",
+                               children: [(0, xU.jsx)(fU.d, {
+                                 name: "ranking-star"
+                               }), (0, xU.jsx)("span", {
+                                 children: DU("studio:boostTitle")
+                               })]
+                             }), null !== qU && (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostRunning")
+                             }), null === qU && !IU && (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+                               children: DU("studio:boostExplainer")
+                             }), null === qU && !IU && !ZU && null !== nU.nextTokenAvailableAt && (0, xU.jsx)("div", {
+                               className: "StudioGameBoostDetail",
+ ... (12 more added lines; see GitHub link above)
```

#### 1704. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29516` → after: `L30334-L30335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30334-L30335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30334-L30335) · [Before (L29516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29516)

```diff
-                               children: ID("studio:boostTitle")
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTimeLeftLabel")
```

#### 1705. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29518-L29548` → after: `L30337-L30390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30337-L30390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30337-L30390) · [Before (L29518-L29548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29518-L29548)

```diff
-                           }), null !== AD && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostRunning")
-                           }), null === AD && !KD && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostExplainer")
-                           }), null === AD && !KD && !HD && null !== SD.nextTokenAvailableAt && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostNoTokensLeft", {
-                               time: Sf(SD.nextTokenAvailableAt - bD)
-                             })
-                           }), KD && (0, QD.jsx)("div", {
-                             className: "StudioGameBoostDetail",
-                             children: ID("studio:boostBusyOnOtherGame")
-                           })]
-                         }), !KD && null !== AD && (0, QD.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+                           }), !IU && null === qU && (0, xU.jsxs)("div", {
+                             className: "StudioGameBoostStat",
+                             children: [(0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatValue",
+                               children: DU("studio:boostTokensValue", {
+                                 remaining: nU.tokensRemaining,
+                                 total: nU.tokensPerPeriod
+                               })
+                             }), (0, xU.jsx)("span", {
+                               className: "StudioGameBoostStatLabel",
+                               children: DU("studio:boostTokensLeftLabel")
+                             })]
+                           }), null === qU && (0, xU.jsx)(QU.g, {
+                             hideTooltip: RU,
+                             delayShow: 0,
+                             tooltipInner: (0, xU.jsxs)("div", {
+ ... (38 more added lines; see GitHub link above)
```

#### 1706. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29550-L29574` → after: `L30392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30392) · [Before (L29550-L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29550-L29574)

```diff
-                           }), (0, QD.jsx)("span", {
-                             className: "StudioGameBoostStatLabel",
-                             children: ID("studio:boostTokensLeftLabel")
-                           })]
-                         }), null === AD && (0, QD.jsx)(zD.d, {
-                           hideTooltip: ND,
-                           delayShow: 0,
-                           tooltipInner: (0, QD.jsxs)("div", {
-                             className: "StudioGameBoostApprovalTooltip",
-                             children: [(0, QD.jsx)("div", {
-                               children: ID("studio:boostNeedsApproval")
-                             }), null !== nD && 0 === rD.length && (0, QD.jsx)("div", {
-                               children: uD(nD.status)
-                             }), rD.map((DD => {
-                               const {
-                                 label: ED,
- ... (9 more removed lines; see GitHub link above)
+                           }), null !== qU && (0, xU.jsx)(TU.K, {
```

#### 1707. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29578-L29586` → after: `L30396-L30399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30396-L30399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30396-L30399) · [Before (L29578-L29586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29578-L29586)

```diff
-                                 icon: "ranking-star",
-                                 title: "studio:boostStartConfirmTitle",
-                                 subtitle: "studio:boostStartConfirmSubtitle",
-                                 textOpts: {
-                                   subtitle: {
-                                     remaining: SD.tokensRemaining
-                                   }
-                                 },
-                                 confirmText: "studio:boostStart",
+                                 title: "studio:boostStopConfirmTitle",
+                                 subtitle: "studio:boostStopConfirmSubtitle",
+                                 confirmText: "studio:boostStop",
+                                 tone: "destructive",
```

#### 1708. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29588` → after: `L30401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30401) · [Before (L29588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29588)

```diff
-                                 unlockPointerKey: "startGameBoostPrompt"
+                                 unlockPointerKey: "stopGameBoostPrompt"
```

#### 1709. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29590` → after: `L30403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30403) · [Before (L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29590)

```diff
-                                 !0 === DD && GD(VD.b.startGameBoost(sD, kD))
+                                 !0 === UU && FU(bU.e.stopGameBoost(hU, XU))
```

#### 1710. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29593-L29639` → after: `L30406-L30446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30406-L30446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30406-L30446) · [Before (L29593-L29639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29593-L29639)

```diff
-                             children: [(0, QD.jsx)(wD.e, {
-                               name: "ranking-star"
-                             }), " ", ID("studio:boostStart")]
-                           })
-                         }), null !== AD && (0, QD.jsx)(WD.R, {
-                           loading: jD,
-                           onClick: () => {
-                             uc.NotificationProvider.showPromptPopup({
-                               title: "studio:boostStopConfirmTitle",
-                               subtitle: "studio:boostStopConfirmSubtitle",
-                               confirmText: "studio:boostStop",
-                               tone: "destructive",
-                               cancelText: "general:cancel",
-                               unlockPointerKey: "stopGameBoostPrompt"
-                             }).getResult().then((DD => {
-                               !0 === DD && GD(VD.b.stopGameBoost(sD, kD))
- ... (31 more removed lines; see GitHub link above)
+                             children: DU("studio:boostStop")
+                           })]
+                         })
+                       }
+                       var Lm = aU(10457);
+ 
+                       function Gm(UU, pU, aU) {
+                         const [cU, XU] = (0, EU.useState)(null), [dU, HU] = (0, EU.useState)(0);
+                         (0, EU.useEffect)((() => {
+                           XU(null)
+                         }), [UU, aU]), (0, EU.useEffect)((() => {
+                           if (!aU) return;
+                           let EU = !1;
+                           return bU.e.getGameApprovalInfo(pU, UU).then((UU => {
+                             EU || XU(UU)
+                           })).catch((UU => {
+ ... (25 more added lines; see GitHub link above)
```

#### 1711. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29653-L29725` → after: `L30460-L30463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30460-L30463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30460-L30463) · [Before (L29653-L29725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29653-L29725)

```diff
-                             cD.disconnect()
-                           }
-                         }), [DD, ED])
-                       }(SD, yD);
-                       const jD = (0, ef.e)(aD, ID, uD),
-                         VD = jD && "on" === ID,
-                         eD = ED ? function(DD, ED, aD) {
-                           return "manage" === DD || "customEvents" === DD || "replays" === DD && ED || "monetise" === DD && aD ? DD : Mf
-                         }(nD.get(wf), jD, aD) : Mf;
- 
-                       function bD(DD) {
-                         sD((ED => {
-                           (0, BD.i)(ED, wf, DD === Mf ? null : DD)
-                         }))
-                       }
-                       const wD = VD ? DD => {
- ... (57 more removed lines; see GitHub link above)
+                             EU.disconnect()
+                           }
+                         }), [UU, pU])
+                       }
```

#### 1712. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29727-L29729` → after: `L30465-L30547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30465-L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30465-L30547) · [Before (L29727-L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29727-L29729)

```diff
-                     function tf() {
-                       return Promise.all([aD.e(103), aD.e(102), aD.e(105), aD.e(104), aD.e(106), aD.e(101), aD.e(129), aD.e(176)]).then((() => aD(44658)))
-                     }
+                       function om(UU) {
+                         let {
+                           canManage: pU,
+                           isOwnerOrDeveloper: aU,
+                           gameAnalyticsId: cU,
+                           userContext: XU,
+                           content: dU
+                         } = UU;
+                         const {
+                           t: HU
+                         } = (0, KU.J)(), [sU, hU] = (0, YU.l)(), DU = (0, jm.p)();
+                         (0, EU.useEffect)((() => {
+                           aU && im.c.startNow()
+                         }), [aU]);
+                         const [vU] = (0, EU.useState)((() => (0, jm.f)() || "replays" === sU.get(tm))), [AU] = (0, EU.useState)((() => null !== sU.get(tm))), [nU, MU] = (0, EU.useState)(null);
+                         km(nU, AU);
+ ... (67 more added lines; see GitHub link above)
```

#### 1713. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29731-L29739` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30549-L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30549-L30551) · [Before (L29731-L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29731-L29739)

```diff
-                     function Kf(DD) {
-                       let {
-                         children: ED
-                       } = DD;
-                       return (0, QD.jsx)("div", {
-                         className: "StudioMonetise StudioGameMonetise",
-                         children: ED
-                       })
-                     }
+                       function Om() {
+                         return Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(129), aU.e(176)]).then((() => aU(44826)))
+                       }
```

#### 1714. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29741-L29748` → after: `L30553-L30559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30553-L30559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30553-L30559) · [Before (L29741-L29748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29741-L29748)

```diff
-                     function Hf() {
-                       const {
-                         t: DD
-                       } = (0, FD.H)();
-                       return (0, QD.jsx)(Kf, {
-                         children: (0, QD.jsx)("div", {
-                           className: "StudioPageMessage",
-                           children: DD("creatorMonetise:failedToLoad")
+                       function Uw(UU) {
+                         let {
+                           children: pU
+                         } = UU;
+                         return (0, xU.jsx)("div", {
+                           className: "StudioMonetise StudioGameMonetise",
+                           children: pU
```

#### 1715. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29750-L29752` → after: `L30561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30561) · [Before (L29750-L29752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29750-L29752)

```diff
-                       })
-                     }
-                     const Qf = (0, cD.lazy)((() => (0, Nf.c)(tf(), (DD => DD.default), Hf)));
+                       }
```

#### 1716. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29754-L29756` → after: `L30563-L30567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30563-L30567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30563-L30567) · [Before (L29754-L29756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29754-L29756)

```diff
-                     function rf(DD) {
-                       return (0, QD.jsx)(cD.Suspense, {
-                         fallback: (0, QD.jsx)(Kf, {
+                       function pw() {
+                         const {
+                           t: UU
+                         } = (0, KU.J)();
+                         return (0, xU.jsx)(Uw, {
```

#### 1717. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29758-L29759` → after: `L30569-L30570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30569-L30570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30569-L30570) · [Before (L29758-L29759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29758-L29759)

```diff
-                             className: "StudioPageLoader",
-                             children: (0, QD.jsx)(MD.c, {})
+                             className: "StudioPageMessage",
+                             children: UU("creatorMonetise:failedToLoad")
```

#### 1718. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29765-L29768` → after: `L30573-L30574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30573-L30574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30573-L30574) · [Before (L29765-L29768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29765-L29768)

```diff
-                       })
-                     }
-                     var qf = aD(10413);
-                     const Bf = "metrics";
+                       }
+                       const aw = (0, EU.lazy)((() => (0, mm.c)(Om(), (UU => UU.default), pw)));
```

#### 1719. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29770-L29815` → after: `L30576-L30582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30576-L30582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30576-L30582) · [Before (L29770-L29815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29770-L29815)

```diff
-                     function Jf(DD) {
-                       let {
-                         tab: ED,
-                         game: aD,
-                         ai: mD,
-                         manage: kD,
-                         statRequests: vD,
-                         replays: nD = null,
-                         monetise: sD = null
-                       } = DD;
-                       const [ID, uD] = (0, cD.useState)({
-                         type: "customGamePercentiles"
-                       }), [yD, SD] = (0, cD.useState)("all"), CD = function(DD, ED) {
-                         const {
-                           userContext: aD,
-                           isUserContextUpdating: mD
- ... (30 more removed lines; see GitHub link above)
+                       function Ew(UU) {
+                         return (0, xU.jsx)(EU.Suspense, {
+                           fallback: (0, xU.jsx)(Uw, {
+                             children: (0, xU.jsx)("div", {
+                               className: "StudioPageLoader",
+                               children: (0, xU.jsx)(WU.c, {})
+                             })
```

#### 1720. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29817-L29843` → after: `L30584-L30590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30584-L30590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30584-L30590) · [Before (L29817-L29843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29817-L29843)

```diff
-                           children: mD
-                         }), "metrics" === ED && (0, QD.jsx)(Za, {
-                           game: aD,
-                           comparisonSelection: ID,
-                           comparisonStats: CD,
-                           platformScope: yD
-                         }), "replays" === ED && nD, "customEvents" === ED && (0, QD.jsx)(Dn, {
-                           game: aD,
-                           statRequest: vD.request,
-                           onStatRequestApplied: vD.onApplied,
-                           answerId: vD.answerId
-                         }, aD.gameAnalyticsId), "manage" === ED && kD, "monetise" === ED && sD]
-                       })
-                     }
-                     const Rf = 15e3;
- 
- ... (11 more removed lines; see GitHub link above)
+                           children: (0, xU.jsx)(aw, {
+                             ...UU
+                           })
+                         })
+                       }
+                       var Xw = aU(10498);
+                       const dw = "metrics";
```

#### 1721. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29845-L29850` → after: `L30592-L30600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30592-L30600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30592-L30600) · [Before (L29845-L29850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29845-L29850)

```diff
-                     function Lf(DD, ED) {
-                       return null === ED ? {
-                         ranks: null,
-                         ranksByPlatform: {}
-                       } : da(["bloxd", (0, dz.i)(DD)], ED)
-                     }
+                       function Hw() {
+                         const [UU, pU] = (0, YU.l)();
+                         return [(aU = UU.get(Tm.B), "manage" === aU || "customEvents" === aU ? aU : dw), function(UU) {
+                           pU((pU => {
+                             (0, YU.h)(pU, Tm.B, UU === dw ? null : UU)
+                           }))
+                         }];
+                         var aU
+                       }
```

#### 1722. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29852-L29859` → after: `L30602-L30642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30602-L30642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30602-L30642) · [Before (L29852-L29859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29852-L29859)

```diff
-                     function xf(DD, ED, aD) {
-                       return {
-                         gameAnalyticsId: (0, vD.f)(DD, !0),
-                         name: (0, dz.n)(DD, aD),
-                         ...Lf(DD, ED),
-                         gameUpdatedAt: null,
-                         gameBoostHistory: [],
-                         schematicId: null
+                       function sw(UU) {
+                         let {
+                           tab: pU,
+                           game: aU,
+                           ai: cU,
+                           manage: XU,
+                           statRequests: HU,
+                           replays: sU = null,
+                           monetise: hU = null
+                         } = UU;
+                         const [DU, vU] = (0, EU.useState)({
+                           type: "customGamePercentiles"
+                         }), [AU, nU] = (0, EU.useState)("all"), MU = UE(DU, AU);
+                         return (0, xU.jsxs)(Tp.e, {
+                           level: 2,
+                           surface: "panel",
+ ... (25 more added lines; see GitHub link above)
```

#### 1723. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29861` → after: `L30644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30644) · [Before (L29861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29861)

```diff
-                     }
+                       const hw = 15e3;
```

#### 1724. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29863-L29892` → after: `L30646-L30652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30646-L30652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30646-L30652) · [Before (L29863-L29892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29863-L29892)

```diff
-                     function zf(DD, ED) {
-                       const [aD, mD] = (0, cD.useState)({
-                         ccu: DD.ccu,
-                         favourites: DD.favourites,
-                         publishedAt: DD.publishedAt,
-                         gameUpdatedAt: DD.gameUpdatedAt,
-                         gameBoostHistory: DD.gameBoostHistory
-                       }), {
-                         schematicId: kD
-                       } = DD;
-                       return (0, cD.useEffect)((() => {
-                         let DD = !1;
-                         const aD = setInterval((() => {
-                           VD.b.getGame(ED, kD, !0).then((ED => {
-                             DD || mD({
-                               ccu: ED.ccu,
- ... (14 more removed lines; see GitHub link above)
+                       function Dw(UU) {
+                         return new Date(UU).toLocaleDateString(void 0, {
+                           year: "numeric",
+                           month: "short",
+                           day: "numeric"
+                         })
+                       }
```

#### 1725. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29894-L29911` → after: `L30654-L30656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30654-L30656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30654-L30656) · [Before (L29894-L29911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29894-L29911)

```diff
-                     function ff(DD) {
-                       let {
-                         playUrl: ED
-                       } = DD;
-                       const {
-                         t: aD
-                       } = (0, FD.H)(), cD = (0, qD.useNavigatePreserveSearch)();
-                       return (0, QD.jsxs)(WD.h, {
-                         onClick: () => {
-                           bD.gameBridge.send("leaveGame", {
-                             reloadPath: "/"
-                           }), (0, eD.j)("studioLeaderboard"), cD(ED)
-                         },
-                         children: [(0, QD.jsx)(wD.e, {
-                           name: "joystick"
-                         }), " ", aD("general:playGame")]
- ... (2 more removed lines; see GitHub link above)
+                       function vw(UU, pU) {
+                         return pU.playerHasRank("developer") ? ["bloxd", "playerSchematic", UU.gameCategory] : ["playerSchematic", UU.gameCategory]
+                       }
```

#### 1726. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29913-L29992` → after: `L30658-L30663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30658-L30663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30658-L30663) · [Before (L29913-L29992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29913-L29992)

```diff
-                     function lf(DD) {
-                       let {
-                         title: ED,
-                         thumbnail: aD,
-                         playUrl: cD,
-                         category: mD,
-                         ccu: kD,
-                         favourites: vD,
-                         publishedAt: ID,
-                         gameUpdatedAt: uD,
-                         status: yD,
-                         approvalChip: SD,
-                         actions: CD
-                       } = DD;
-                       const {
-                         t: jD
- ... (64 more removed lines; see GitHub link above)
+                       function Aw(UU, pU) {
+                         return null === pU ? {
+                           ranks: null,
+                           ranksByPlatform: {}
+                         } : lE(["bloxd", (0, Tm.i)(UU)], pU)
+                       }
```

#### 1727. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L29994-L30020` → after: `L30665-L30674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30665-L30674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30665-L30674) · [Before (L29994-L30020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L29994-L30020)

```diff
-                     function hf(DD) {
-                       let {
-                         schematicId: ED,
-                         approvalInfo: aD,
-                         canOverride: cD,
-                         onApprovalChanged: mD
-                       } = DD;
-                       const {
-                         t: kD
-                       } = (0, FD.H)(), vD = aD.overallPassed, nD = (0, sf.e)(aD);
-                       return (0, QD.jsxs)("button", {
-                         type: "button",
-                         className: TD()("StudioGamePageApprovalChip", {
-                           StudioGamePageApprovalChipPassed: vD
-                         }),
-                         onClick: () => {
- ... (11 more removed lines; see GitHub link above)
+                       function nw(UU, pU) {
+                         return {
+                           gameAnalyticsId: (0, HU.d)(UU.schematicId),
+                           name: UU.name,
+                           ...lE(vw(UU, pU), UU),
+                           gameUpdatedAt: UU.gameUpdatedAt,
+                           gameBoostHistory: UU.gameBoostHistory,
+                           schematicId: UU.schematicId
+                         }
+                       }
```

#### 1728. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30022-L30042` → after: `L30676-L30685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30676-L30685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30676-L30685) · [Before (L30022-L30042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30022-L30042)

```diff
-                     function Yf(DD) {
-                       let {
-                         selectedTab: ED,
-                         setSelectedTab: aD,
-                         statRequests: mD,
-                         gameAnalyticsId: kD,
-                         aiGame: TD,
-                         isDeveloper: vD
-                       } = DD;
-                       const nD = WT(aD, mD.onRequest),
-                         sD = JSON.stringify([TD.name, TD.genre, TD.description]),
-                         [ID, uD] = (0, cD.useState)(sD);
-                       return (0, cD.useEffect)((() => {
-                         "manage" !== ED && uD(sD)
-                       }), [ED, sD]), (0, QD.jsx)(gz, {
-                         game: TD,
- ... (5 more removed lines; see GitHub link above)
+                       function Mw(UU, pU, aU) {
+                         return {
+                           gameAnalyticsId: (0, HU.f)(UU, !0),
+                           name: (0, Tm.q)(UU, aU),
+                           ...Aw(UU, pU),
+                           gameUpdatedAt: null,
+                           gameBoostHistory: [],
+                           schematicId: null
+                         }
+                       }
```

#### 1729. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30044-L30063` → after: `L30687-L30688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30687-L30688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30687-L30688) · [Before (L30044-L30063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30044-L30063)

```diff
-                     function Uf(DD) {
-                       let {
-                         game: ED,
-                         userContext: aD
-                       } = DD;
-                       const mD = zf(ED, aD),
-                         [kD, TD] = (0, cD.useState)(null);
-                       return (0, QD.jsxs)(Pf.d.Provider, {
-                         value: !0,
-                         children: [(0, QD.jsx)(Pf.b, {
-                           name: ED.owner.name,
-                           exitTo: (0, qf.i)(ED.schematicId),
-                           tabTo: null === kD ? void 0 : (0, qf.e)(kD, !0)
-                         }), (0, QD.jsx)(lf, {
-                           title: ED.name,
-                           thumbnail: (0, QD.jsx)(AD.d, {
- ... (4 more removed lines; see GitHub link above)
+                       function Kw(UU, pU) {
+                         const [aU, cU] = (0, EU.useState)({
```

#### 1730. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30068-L30122` → after: `L30693-L30707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30693-L30707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30693-L30707) · [Before (L30068-L30122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30068-L30122)

```diff
-                           status: (0, dz.h)(ED.gamePublished, null !== ED.takedown)
-                         }), (0, QD.jsx)(eE.c, {
-                           level: 2,
-                           surface: "panel",
-                           className: "StudioGamePageContent",
-                           children: (0, QD.jsx)(rf, {
-                             schematicId: ED.schematicId,
-                             gameName: ED.name,
-                             published: ED.gamePublished,
-                             earnings: (0, uD.d)(ED),
-                             isOwner: !1,
-                             isDeveloper: !0,
-                             onOwnerKnown: TD
-                           })
-                         })]
-                       })
- ... (39 more removed lines; see GitHub link above)
+                           gameBoostHistory: UU.gameBoostHistory
+                         }), {
+                           schematicId: XU
+                         } = UU;
+                         return (0, EU.useEffect)((() => {
+                           let UU = !1;
+                           const aU = setInterval((() => {
+                             bU.e.getGame(pU, XU, !0).then((pU => {
+                               UU || cU({
+                                 ccu: pU.ccu,
+                                 favourites: pU.favourites,
+                                 publishedAt: pU.publishedAt,
+                                 gameUpdatedAt: pU.gameUpdatedAt,
+                                 gameBoostHistory: pU.gameBoostHistory
+                               })
```

#### 1731. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30124-L30147` → after: `L30709-L30713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30709-L30713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30709-L30713) · [Before (L30124-L30147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30124-L30147)

```diff
-                               console.error("Failed to load game approval info", DD)
-                             })), () => {
-                               cD = !0
-                             }
-                           }), [DD, ED, aD, TD]), {
-                             approvalInfo: mD,
-                             reloadApprovalInfo: (0, cD.useCallback)((() => {
-                               vD((DD => DD + 1))
-                             }), [])
-                           }
-                         }(WD.schematicId, kD, CD && WD.gamePublished),
-                         tD = {
-                           ...ED,
-                           ...WD,
-                           ...bD
-                         },
- ... (8 more removed lines; see GitHub link above)
+                               console.error("Failed to refresh studio game stats", UU)
+                             }))
+                           }), hw);
+                           return () => {
+                             UU = !0, clearInterval(aU)
```

#### 1732. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30149-L30159` → after: `L30715-L30719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30715-L30719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30715-L30719) · [Before (L30149-L30159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30149-L30159)

```diff
-                         }(tD, kD),
-                         HD = {
-                           ...KD,
-                           genre: "Other" === tD.gameCategory ? null : (0, nD.sb)(tD.gameCategory),
-                           description: tD.description
-                         },
-                         qD = (0, SD.y)((0, ID.t)(WD.schematicId), WD),
-                         BD = aD ? (0, QD.jsx)(ND.b, {
-                           editor: sD,
-                           publishRefusal: null !== ED.takedown ? TD("creatorModeration:publishRefused") : null
-                         }) : (0, QD.jsx)(ff, {
+                         }), [XU, pU]), aU
+                       }
+ 
+                       function Vw(UU) {
+                         let {
```

#### 1733. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30161-L30167` → after: `L30721-L30740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30721-L30740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30721-L30740) · [Before (L30161-L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30161-L30167)

```diff
-                         });
-                       return (0, QD.jsxs)(QD.Fragment, {
-                         children: [(0, QD.jsx)(lf, {
-                           title: WD.name,
-                           thumbnail: (0, QD.jsx)(AD.d, {
-                             game: WD
-                           }),
+                         } = UU;
+                         const {
+                           t: aU
+                         } = (0, KU.J)(), EU = (0, uU.useNavigatePreserveSearch)();
+                         return (0, xU.jsxs)(TU.c, {
+                           onClick: () => {
+                             rU.gameBridge.send("leaveGame", {
+                               reloadPath: "/"
+                             }), (0, CU.m)("studioLeaderboard"), EU(pU)
+                           },
+                           children: [(0, xU.jsx)(fU.d, {
+                             name: "joystick"
+                           }), " ", aU("general:playGame")]
+                         })
+                       }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 1734. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30169-L30180` → after: `L30742-L30748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30742-L30748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30742-L30748) · [Before (L30169-L30180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30169-L30180)

```diff
-                           category: WD.gameCategory,
-                           ccu: bD.ccu,
-                           favourites: bD.favourites,
-                           publishedAt: bD.publishedAt,
-                           gameUpdatedAt: bD.gameUpdatedAt,
-                           status: aD ? (0, dz.h)(WD.gamePublished, null !== ED.takedown) : null,
-                           approvalChip: null !== wD && (0, QD.jsx)(hf, {
-                             schematicId: WD.schematicId,
-                             approvalInfo: wD,
-                             canOverride: yD,
-                             onApprovalChanged: MD
-                           }),
+                           category: cU,
+                           ccu: XU,
+                           favourites: HU,
+                           publishedAt: DU,
+                           gameUpdatedAt: vU,
+                           status: AU,
+                           approvalChip: nU,
```

#### 1735. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30182-L30184` → after: `L30750-L30820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30750-L30820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30750-L30820) · [Before (L30182-L30184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30182-L30184)

```diff
-                         }), mD && (0, QD.jsx)(Cf, {
-                           schematicId: WD.schematicId,
-                           published: WD.gamePublished,
+                         } = UU;
+                         const {
+                           t: VU
+                         } = (0, KU.J)();
+                         return (0, xU.jsxs)(Tp.e, {
+                           level: 2,
+                           surface: "panel",
+                           className: "StudioGamePageHeader",
+                           children: [(0, xU.jsx)("div", {
+                             className: "StudioGamePageThumbnail",
+                             children: aU
+                           }), (0, xU.jsxs)("div", {
+                             className: "StudioGamePageHeaderInfo",
+                             children: [(0, xU.jsxs)("div", {
+                               className: "StudioGamePageTitleRow",
+                               children: [(0, xU.jsxs)("div", {
+ ... (55 more added lines; see GitHub link above)
```

#### 1736. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30187-L30197` → after: `L30872-L30897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30872-L30897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30872-L30897) · [Before (L30187-L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30187-L30197)

```diff
-                         }), (0, QD.jsx)(Af, {
-                           canManage: aD,
-                           isOwnerOrDeveloper: CD,
-                           gameAnalyticsId: (0, vD.d)(ED.schematicId),
-                           userContext: kD,
-                           content: (DD, aD, cD) => (0, QD.jsx)(Jf, {
-                             tab: DD,
-                             game: KD,
-                             statRequests: eD,
-                             replays: aD,
-                             monetise: (0, QD.jsx)(rf, {
+                         } = UU;
+                         const cU = Kw(pU, aU),
+                           [XU, dU] = (0, EU.useState)(null);
+                         return (0, xU.jsxs)(gm.g.Provider, {
+                           value: !0,
+                           children: [(0, xU.jsx)(gm.e, {
+                             name: pU.owner.name,
+                             exitTo: (0, Xw.f)(pU.schematicId),
+                             tabTo: null === XU ? void 0 : (0, Xw.d)(XU, !0)
+                           }), (0, xU.jsx)(bw, {
+                             title: pU.name,
+                             thumbnail: (0, xU.jsx)(qU.c, {
+                               game: pU
+                             }),
+                             playUrl: (0, nU.A)((0, DU.w)(pU.schematicId), pU),
+                             category: pU.gameCategory,
+ ... (10 more added lines; see GitHub link above)
```

#### 1737. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30201-L30203` → after: `L30901-L30974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30901-L30974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30901-L30974) · [Before (L30201-L30203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30201-L30203)

```diff
-                               earnings: (0, uD.d)(ED),
-                               isOwner: mD,
-                               isDeveloper: yD
+                               earnings: (0, vU.g)(pU),
+                               isOwner: !1,
+                               isDeveloper: !0,
+                               onOwnerKnown: dU
+                             })
+                           })]
+                         })
+                       }
+ 
+                       function fw(UU) {
+                         let {
+                           game: pU,
+                           canManage: aU,
+                           isOwner: cU,
+                           userContext: XU
+                         } = UU;
+ ... (58 more added lines; see GitHub link above)
```

#### 1738. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30205-L30207` → after: `L30976-L30989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30976-L30989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30976-L30989) · [Before (L30205-L30207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30205-L30207)

```diff
-                             ai: CD ? (0, QD.jsx)(Yf, {
-                               selectedTab: DD,
-                               setSelectedTab: cD,
+                             actions: zU
+                           }), cU && (0, xU.jsx)(Nm, {
+                             schematicId: rU.schematicId,
+                             published: rU.gamePublished,
+                             approvalInfo: TU,
+                             userContext: XU
+                           }), (0, xU.jsx)(om, {
+                             canManage: aU,
+                             isOwnerOrDeveloper: MU,
+                             gameAnalyticsId: (0, HU.d)(pU.schematicId),
+                             userContext: XU,
+                             content: (UU, aU, EU) => (0, xU.jsx)(sw, {
+                               tab: UU,
+                               game: PU,
```

#### 1739. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30209-L30220` → after: `L30991-L31018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R30991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L30991-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L30991-L31018) · [Before (L30209-L30220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30209-L30220)

```diff
-                               gameAnalyticsId: KD.gameAnalyticsId,
-                               aiGame: HD,
-                               isDeveloper: yD
-                             }) : null,
-                             manage: (0, QD.jsxs)("div", {
-                               className: "SchematicPage",
-                               children: [(0, QD.jsxs)("div", {
-                                 className: "SchematicPageBody",
-                                 children: [null !== ED.takedown && (0, QD.jsx)(rD, {
-                                   schematicId: ED.schematicId,
-                                   takedown: ED.takedown
-                                 }), (0, QD.jsx)(PD.e, {
+                               replays: aU,
+                               monetise: (0, xU.jsx)(Ew, {
+                                 schematicId: rU.schematicId,
+                                 gameName: rU.name,
+                                 published: rU.gamePublished,
+                                 earnings: (0, vU.g)(pU),
+                                 isOwner: cU,
+                                 isDeveloper: AU
+                               }),
+                               ai: MU ? (0, xU.jsx)(rw, {
+                                 selectedTab: UU,
+                                 setSelectedTab: EU,
+                                 statRequests: bU,
+                                 gameAnalyticsId: PU.gameAnalyticsId,
+                                 aiGame: IU,
+                                 isDeveloper: AU
+ ... (12 more added lines; see GitHub link above)
```

#### 1740. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30223-L30225` → after: `L31021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31021) · [Before (L30223-L30225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30223-L30225)

```diff
-                               }), (0, QD.jsx)(PD.b, {
-                                 editor: sD
-                               })]
+                               })
```

#### 1741. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30227-L30230` → after: `L31023-L31025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31023-L31025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31023-L31025) · [Before (L30227-L30230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30227-L30230)

```diff
-                           })
-                         })]
-                       })
-                     }
+                           })]
+                         })
+                       }
```

#### 1742. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30232-L30268` → after: `L31027-L31047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31027-L31047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31027-L31047) · [Before (L30232-L30268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30232-L30268)

```diff
-                     function gf() {
-                       const {
-                         t: DD
-                       } = (0, FD.H)(), {
-                         gameAnalyticsId: ED
-                       } = (0, mD.z)(), aD = (0, qD.useNavigatePreserveSearch)(), {
-                         userContext: kD,
-                         isUserContextUpdating: TD
-                       } = (0, jD.d)(), nD = (0, Pf.f)();
-                       (0, JD.i)();
-                       const sD = (0, JD.o)(),
-                         [ID, uD] = (0, cD.useState)({
-                           status: "loading"
-                         }),
-                         [SD, eD] = function() {
-                           const [DD, ED] = (0, BD.m)();
- ... (21 more removed lines; see GitHub link above)
+                       function Ww() {
+                         const {
+                           t: UU
+                         } = (0, KU.J)(), {
+                           gameAnalyticsId: pU
+                         } = (0, cU.B)(), aU = (0, uU.useNavigatePreserveSearch)(), {
+                           userContext: XU,
+                           isUserContextUpdating: dU
+                         } = (0, VU.d)(), sU = (0, gm.l)();
+                         (0, NU.i)();
+                         const hU = (0, NU.k)(),
+                           [DU, vU] = (0, EU.useState)({
+                             status: "loading"
+                           }),
+                           [nU, CU] = Hw(),
+                           rU = uH(pU),
+ ... (5 more added lines; see GitHub link above)
```

#### 1743. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30271-L30291` → after: `L31050-L31079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31050-L31079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31050-L31079) · [Before (L30271-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30271-L30291)

```diff
-                           if (!kD.playerHasRank("developer")) return void uD({
-                             status: "notAuthorised"
-                           });
-                           let cD = !1;
-                           uD({
-                             status: "loaded",
-                             game: {
-                               type: "firstPartyGame",
-                               game: DD,
-                               rankFields: null
-                             }
-                           });
-                           const mD = (0, vD.f)(DD, !0);
-                           return VD.b.getGamesByAnalyticsIds(kD, [mD]).then((DD => {
-                             cD || uD((ED => {
-                               var aD;
- ... (5 more removed lines; see GitHub link above)
+                           const UU = (0, HU.j)(pU);
+                           if (null === UU) {
+                             const UU = (0, MU.f)(pU);
+                             if (!UU) return (0, AU.Ic)(pU) ? void aU((0, Tm.t)((0, HU.d)(pU)), {
+                               replace: !0
+                             }) : void vU({
+                               status: "error"
+                             });
+                             if (!XU.playerHasRank("developer")) return void vU({
+                               status: "notAuthorised"
+                             });
+                             let EU = !1;
+                             vU({
+                               status: "loaded",
+                               game: {
+                                 type: "firstPartyGame",
+ ... (14 more added lines; see GitHub link above)
```

#### 1744. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30294` → after: `L31103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31103) · [Before (L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30294)

```diff
-                             }))
+                             })
```

#### 1745. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30296` → after: `L31105-L31108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31105-L31108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31105-L31108) · [Before (L30296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30296)

```diff
-                             console.error("Failed to load first party game ranks", DD)
+                             console.error("Failed to load studio game", UU), cU || vU({
+                               status: "error",
+                               isTakenDown: null !== (0, bU.m)(UU)
+                             })
```

#### 1746. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30300-L30385` → after: `L31112-L31127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31112-L31127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31112-L31127) · [Before (L30300-L30385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30300-L30385)

```diff
-                         }
-                         const cD = kD.playerHasRank("developer") || kD.playerHasRank("admin");
-                         let mD = !1;
-                         return uD({
-                           status: "loading"
-                         }), VD.b.getGame(kD, DD, !0).then((DD => {
-                           if (mD) return;
-                           const ED = kD.getPlayerName() === DD.owner.name;
-                           uD({
-                             status: "loaded",
-                             game: {
-                               type: "customGame",
-                               game: DD,
-                               canManage: ED || cD,
-                               isOwner: ED
-                             }
- ... (70 more removed lines; see GitHub link above)
+                         }), [dU, pU, XU, aU]);
+                         const RU = "loaded" === DU.status ? DU.game : null;
+                         return (0, xU.jsxs)("div", {
+                           className: "StudioGamePage",
+                           children: ["loading" === DU.status && (0, xU.jsx)("div", {
+                             className: "StudioGamePageCentredMessage",
+                             children: (0, xU.jsx)(WU.c, {})
+                           }), "error" === DU.status && sU && (0, xU.jsx)(gm.e, {
+                             name: null,
+                             exitTo: Tm.A.monetise
+                           }), "error" === DU.status && (0, xU.jsxs)("div", {
+                             className: "StudioGamePageCentredMessage StudioGamePageError",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "face-dizzy"
+                             }), (0, xU.jsx)("div", {
+                               children: UU(sU && !0 === DU.isTakenDown ? "creatorMonetise:viewTakenDown" : "studio:failedToLoadGame")
```

#### 1747. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30387-L30391` → after: `L31129-L31175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31129-L31175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31129-L31175) · [Before (L30387-L30391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30387-L30391)

```diff
-                           }), (0, QD.jsx)(Jf, {
-                             tab: PD,
-                             game: xf(ND.game, ND.rankFields, DD),
-                             statRequests: bD,
-                             ai: (0, QD.jsx)(gz, {
+                           }), "notAuthorised" === DU.status && (0, xU.jsxs)("div", {
+                             className: "StudioGamePageCentredMessage StudioGamePageError",
+                             children: [(0, xU.jsx)(fU.d, {
+                               name: "face-dizzy"
+                             }), (0, xU.jsx)("div", {
+                               children: UU("studio:notAuthorised")
+                             })]
+                           }), "customGame" === (null === RU || void 0 === RU ? void 0 : RU.type) && sU && (0, xU.jsx)(Tw, {
+                             game: RU.game,
+                             userContext: XU
+                           }, RU.game.schematicId), "customGame" === (null === RU || void 0 === RU ? void 0 : RU.type) && !sU && (0, xU.jsx)(fw, {
+                             game: RU.game,
+                             canManage: RU.canManage,
+                             isOwner: RU.isOwner,
+                             userContext: XU
+                           }, RU.game.schematicId), "firstPartyGame" === (null === RU || void 0 === RU ? void 0 : RU.type) && (0, xU.jsxs)(xU.Fragment, {
+ ... (31 more added lines; see GitHub link above)
```

#### 1748. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30393-L30397` → after: `L31177-L31185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31177-L31185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31177-L31185) · [Before (L30393-L30397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30393-L30397)

```diff
-                               canOverride: !0,
-                               onOpenStat: AD,
-                               onAnswerShown: bD.onAnswerShown
-                             }, `${ND.game}|${null===ND.rankFields}`),
-                             manage: null
+                               statRequests: rU,
+                               ai: (0, xU.jsx)(bm, {
+                                 game: Mw(RU.game, RU.rankFields, UU),
+                                 canOverride: !0,
+                                 onOpenStat: qU,
+                                 onAnswerShown: rU.onAnswerShown
+                               }, `${RU.game}|${null===RU.rankFields}`),
+                               manage: null
+                             })]
```

#### 1749. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30399-L30420` → after: `L31187-L31192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31187-L31192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31187-L31192) · [Before (L30399-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30399-L30420)

```diff
-                         })]
-                       })
-                     }
-                   }, 8691: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       e: () => ID,
-                       f: () => sD
-                     });
-                     var cD = aD(715),
-                       mD = aD(1522),
-                       kD = aD(1883),
-                       TD = aD(2108),
-                       vD = aD(1435);
- 
-                     function nD(DD) {
-                       let {
- ... (6 more removed lines; see GitHub link above)
+                         })
+                       }
+                     }, 8774: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => DU,
+                         d: () => hU
```

#### 1750. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30422-L30429` → after: `L31194-L31217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31194-L31217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31194-L31217) · [Before (L30422-L30429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30422-L30429)

```diff
-                       return (0, vD.jsx)(kD.d, {
-                         tooltipInner: TD,
-                         hoverOnly: !0,
-                         children: (0, vD.jsx)("span", {
-                           className: "StudioTableThumbnailCcu SmallTextBold",
-                           role: "img",
-                           "aria-label": TD,
-                           children: (0, cD.I)(ED)
+                       var EU = aU(768),
+                         cU = aU(1609),
+                         XU = aU(1906),
+                         dU = aU(2097),
+                         HU = aU(1455);
+ 
+                       function sU(UU) {
+                         let {
+                           ccu: pU
+                         } = UU;
+                         const {
+                           t: aU
+                         } = (0, cU.J)(), dU = aU("studio:liveCcu", {
+                           players: (0, EU.H)(pU)
+                         });
+                         return (0, HU.jsx)(XU.g, {
+ ... (8 more added lines; see GitHub link above)
```

#### 1751. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30431-L30432` → after: `L31219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31219) · [Before (L30431-L30432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30431-L30432)

```diff
-                       })
-                     }
+                       }
```

#### 1752. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30434-L30445` → after: `L31221-L31236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31221-L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31221-L31236) · [Before (L30434-L30445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30434-L30445)

```diff
-                     function sD(DD) {
-                       let {
-                         thumbnail: ED,
-                         name: aD,
-                         ccu: cD = null
-                       } = DD;
-                       return (0, vD.jsxs)("div", {
-                         className: "StudioTableGameCell",
-                         children: [(0, vD.jsxs)("div", {
-                           className: "StudioTableThumbnail",
-                           children: [ED, null !== cD && (0, vD.jsx)(nD, {
-                             ccu: cD
+                       function hU(UU) {
+                         let {
+                           thumbnail: pU,
+                           name: aU,
+                           ccu: EU = null
+                         } = UU;
+                         return (0, HU.jsxs)("div", {
+                           className: "StudioTableGameCell",
+                           children: [(0, HU.jsxs)("div", {
+                             className: "StudioTableThumbnail",
+                             children: [pU, null !== EU && (0, HU.jsx)(sU, {
+                               ccu: EU
+                             })]
+                           }), (0, HU.jsx)("span", {
+                             className: "StudioTableGameName",
+                             children: aU
```

#### 1753. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30447-L30452` → after: `L31238-L31239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31238-L31239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31238-L31239) · [Before (L30447-L30452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30447-L30452)

```diff
-                         }), (0, vD.jsx)("span", {
-                           className: "StudioTableGameName",
-                           children: aD
-                         })]
-                       })
-                     }
+                         })
+                       }
```

#### 1754. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30454-L30491` → after: `L31241-L31322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31241-L31322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31241-L31322) · [Before (L30454-L30491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30454-L30491)

```diff
-                     function ID(DD) {
-                       let {
-                         game: ED
-                       } = DD;
-                       return (0, vD.jsx)("img", {
-                         className: "StudioTableThumbnailImage",
-                         src: (0, TD.m)(ED),
-                         alt: ""
-                       })
-                     }
-                   }, 10383: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       B: () => qD,
-                       C: () => SD,
-                       D: () => wD,
-                       H: () => CD,
- ... (22 more removed lines; see GitHub link above)
+                       function DU(UU) {
+                         let {
+                           game: pU
+                         } = UU;
+                         return (0, HU.jsx)("img", {
+                           className: "StudioTableThumbnailImage",
+                           src: (0, dU.p)(pU),
+                           alt: ""
+                         })
+                       }
+                     }, 10469: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         B: () => KU,
+                         D: () => nU,
+                         H: () => rU,
+                         I: () => CU,
+ ... (66 more added lines; see GitHub link above)
```

#### 1755. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30493-L30501` → after: `L31324-L31325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31324-L31325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31324-L31325) · [Before (L30493-L30501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30493-L30501)

```diff
-                     function nD(DD) {
-                       switch (vD(DD)) {
-                         case "mobile":
-                         case "tablet":
-                           return "coarse";
-                         case "desktop":
-                           return "fine";
-                         default:
-                           return null
+                       function VU(UU) {
+                         return 0 === UU.length ? null : UU.join(",")
```

#### 1756. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30525-L30527` → after: `L31328-L31331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31328-L31331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31328-L31331) · [Before (L30525-L30527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30525-L30527)

```diff
-                     function SD(DD, ED) {
-                       return uD[ED](DD)
-                     }
+                       function bU(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                         return UU.filter((UU => (null === aU || lU(UU, aU)) && pU.every((pU => AU[pU](UU)))))
+                       }
```

#### 1757. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30529-L30533` → after: `L31333-L31342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31333-L31342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31333-L31342) · [Before (L30529-L30533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30529-L30533)

```diff
-                     function CD(DD) {
-                       var ED;
-                       const aD = new Set(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.split(",")) && void 0 !== ED ? ED : []);
-                       return yD.filter((DD => aD.has(DD)))
-                     }
+                       function CU(UU, pU, aU) {
+                         return null === aU || pU.some((UU => UU.recordingId === aU)) ? pU : UU.filter((UU => UU.recordingId === aU || pU.includes(UU)))
+                       }
+                       const rU = {
+                           replay: "replay",
+                           filters: "filters",
+                           endedAt: "endedAt"
+                         },
+                         TU = 10,
+                         fU = 4;
```

#### 1758. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30535-L30537` → after: `L31344-L31354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31344-L31354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31344-L31354) · [Before (L30535-L30537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30535-L30537)

```diff
-                     function FD(DD) {
-                       return 0 === DD.length ? null : DD.join(",")
-                     }
+                       function WU(UU) {
+                         const pU = null === UU ? null : /^(\d{1,4})(\+?)$/.exec(UU);
+                         return null === pU ? null : {
+                           minute: Number(pU[1]),
+                           orLonger: "+" === pU[2]
+                         }
+                       }
+ 
+                       function qU(UU) {
+                         return null === UU ? null : `${UU.minute}${UU.orLonger?"+":""}`
+                       }
```

#### 1759. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30539-L30541` → after: `L31356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31356) · [Before (L30539-L30541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30539-L30541)

```diff
-                     function jD(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-                       return DD.filter((DD => (null === aD || function(DD, ED) {
+                       function lU(UU, pU) {
```

#### 1760. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30546-L30558` → after: `L31361-L31374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31361-L31374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31361-L31374) · [Before (L30546-L30558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30546-L30558)

```diff
-                       }(DD, aD)) && ED.every((ED => uD[ED](DD)))))
-                     }
- 
-                     function VD(DD, ED, aD) {
-                       return null === aD || ED.some((DD => DD.recordingId === aD)) ? ED : DD.filter((DD => DD.recordingId === aD || ED.includes(DD)))
-                     }
-                     const eD = {
-                         replay: "replay",
-                         filters: "filters",
-                         endedAt: "endedAt"
-                       },
-                       bD = 10,
-                       WD = 4;
+                       }
+                       const RU = {
+                           mobile: UU => "mobile" === HU(UU),
+                           tablet: UU => "tablet" === HU(UU),
+                           chromebook: AU.chromebooks,
+                           newPlayer: AU.newPlayers,
+                           quickQuit: AU.quickQuits,
+                           neverMoved: AU.neverMoved,
+                           leftAfterDying: AU.leftAfterDying,
+                           unboundKeys: AU.unboundKeys,
+                           lowFps: AU.lowFps,
+                           error: AU.errors
+                         },
+                         FU = Object.keys(RU);
```

#### 1761. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30560-L30564` → after: `L31376-L31377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31376-L31377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31376-L31377) · [Before (L30560-L30564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30560-L30564)

```diff
-                     function wD(DD) {
-                       const ED = null === DD ? null : /^(\d{1,4})(\+?)$/.exec(DD);
-                       return null === ED ? null : {
-                         minute: Number(ED[1]),
-                         orLonger: "+" === ED[2]
+                       function PU(UU) {
+                         return FU.filter((pU => RU[pU](UU)))
```

#### 1762. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30568-L30583` → after: `L31380-L31388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31380-L31388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31380-L31388) · [Before (L30568-L30583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30568-L30583)

```diff
-                     function MD(DD) {
-                       return null === DD ? null : `${DD.minute}${DD.orLonger?"+":""}`
-                     }
-                     const AD = {
-                         mobile: DD => "mobile" === vD(DD),
-                         tablet: DD => "tablet" === vD(DD),
-                         chromebook: uD.chromebooks,
-                         newPlayer: uD.newPlayers,
-                         quickQuit: uD.quickQuits,
-                         neverMoved: uD.neverMoved,
-                         leftAfterDying: uD.leftAfterDying,
-                         unboundKeys: uD.unboundKeys,
-                         lowFps: uD.lowFps,
-                         error: uD.errors
-                       },
-                       PD = Object.keys(AD);
+                       function IU(UU) {
+                         return new Date(UU).toLocaleString(void 0, {
+                           month: "short",
+                           day: "numeric",
+                           hour: "2-digit",
+                           minute: "2-digit",
+                           hourCycle: "h23"
+                         })
+                       }
```

#### 1763. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30585-L30587` → after: `L31390-L31438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31390-L31438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31390-L31438) · [Before (L30585-L30587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30585-L30587)

```diff
-                     function ND(DD) {
-                       return PD.filter((ED => AD[ED](DD)))
-                     }
+                       function ZU(UU, pU) {
+                         return UU instanceof XU.c && null !== UU.errorMessageForUser ? UU.errorMessageForUser : pU
+                       }
+                       async function xU(UU) {
+                         const pU = await fetch(UU);
+                         if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+                         return (0, dU.d)(await pU.arrayBuffer())
+                       }
+                       async function zU(UU) {
+                         const pU = await fetch(UU);
+                         if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+                         let aU = new Uint8Array(await pU.arrayBuffer());
+                         if (31 === aU[0] && 139 === aU[1]) {
+                           const UU = new Blob([aU]).stream().pipeThrough(new DecompressionStream("gzip"));
+                           aU = new Uint8Array(await new Response(UU).arrayBuffer())
+                         }
+ ... (33 more added lines; see GitHub link above)
```

#### 1764. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30589-L30597` → after: `L31440-L31467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31440-L31467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31440-L31467) · [Before (L30589-L30597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30589-L30597)

```diff
-                     function GD(DD) {
-                       return new Date(DD).toLocaleString(void 0, {
-                         month: "short",
-                         day: "numeric",
-                         hour: "2-digit",
-                         minute: "2-digit",
-                         hourCycle: "h23"
-                       })
-                     }
+                       function NU(UU) {
+                         return {
+                           videoSegments: UU.videoSegments.map((UU => {
+                             const {
+                               sequence: pU,
+                               startMs: aU,
+                               endMs: EU,
+                               width: cU,
+                               height: XU
+                             } = UU;
+                             return {
+                               ..."url" in UU ? {
+                                 url: UU.url
+                               } : {
+                                 parts: UU.parts,
+                                 partUrls: UU.partUrls
+ ... (12 more added lines; see GitHub link above)
```

#### 1765. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30599-L30636` → after: `L31469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31469) · [Before (L30599-L30636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30599-L30636)

```diff
-                     function tD(DD, ED) {
-                       return DD instanceof kD.e && null !== DD.errorMessageForUser ? DD.errorMessageForUser : ED
-                     }
-                     async function KD(DD) {
-                       const ED = await fetch(DD);
-                       if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
-                       return (0, TD.i)(await ED.arrayBuffer())
-                     }
-                     async function HD(DD) {
-                       const ED = await fetch(DD);
-                       if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
-                       let aD = new Uint8Array(await ED.arrayBuffer());
-                       if (31 === aD[0] && 139 === aD[1]) {
-                         const DD = new Blob([aD]).stream().pipeThrough(new DecompressionStream("gzip"));
-                         aD = new Uint8Array(await new Response(DD).arrayBuffer())
-                       }
- ... (22 more removed lines; see GitHub link above)
+                       function LU(UU, pU, aU) {
```

#### 1766. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30638-L30639` → after: `L31471-L31480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31471-L31480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31471-L31480) · [Before (L30638-L30639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30638-L30639)

```diff
-                           replay: cD,
-                           domEvents: await DD.loadDomEvents(cD.rrwebUrl)
+                           ...NU(UU),
+                           windows: UU.windows,
+                           domEvents: pU,
+                           recordedPointer: sU(UU),
+                           chapters: UU.windows.map(((UU, pU) => ({
+                             label: aU(pU + 1),
+                             startMs: UU.startMs,
+                             endMs: UU.endMs
+                           }))),
+                           markers: []
```

#### 1767. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30641-L30644` → after: `L31482-L31509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31482-L31509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31482-L31509) · [Before (L30641-L30644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30641-L30644)

```diff
-                       } catch (kD) {
-                         return console.warn("Failed to load a Studio replay's page events; playing the video without them", kD), {
-                           replay: cD,
-                           domEvents: []
+                       }
+                     }, 10313: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => EU
+                       });
+                       const EU = {
+                         1: aU(10318),
+                         2: aU(10325),
+                         3: aU(10330)
+                       }
+                     }, 10363: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => rU,
+                         d: () => fU
+                       });
+                       var EU = aU(76);
+ ... (12 more added lines; see GitHub link above)
```

#### 1768. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30649-L30651` → after: `L31513-L31566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31513-L31566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31513-L31566) · [Before (L30649-L30651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30649-L30651)

```diff
-                     function BD(DD) {
-                       return {
-                         videoSegments: DD.videoSegments.map((DD => {
+                       function vU(UU, pU, aU, EU) {
+                         let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                         UU.BU = pU ? Math.min(UU.BU + XU / cU * DU, XU) : 0, 0 === aU ? UU.uU = 0 : EU ? UU.uU = DU : UU.uU += DU;
+                         const vU = Math.min(UU.uU, cU) / cU,
+                           AU = (dU + vU * HU) * aU;
+                         return UU.yVelocity *= Math.pow(sU, DU), Math.abs(UU.yVelocity) < hU && (UU.yVelocity = 0), AU
+                       }
+                       var AU = aU(951),
+                         nU = aU(10368),
+                         MU = aU(2728);
+                       const KU = ["forward", "backward", "left", "right", "jump", "crouch", "sprint"],
+                         VU = new Set(["ControlLeft", "ControlRight"]),
+                         bU = 7,
+                         CU = .1;
+ 
+                       function rU(UU, pU) {
+ ... (38 more added lines; see GitHub link above)
```

#### 1769. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30653-L30664` → after: `L31568-L31596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31568-L31596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31568-L31596) · [Before (L30653-L30664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30653-L30664)

```diff
-                             sequence: ED,
-                             startMs: aD,
-                             endMs: cD,
-                             width: mD,
-                             height: kD
-                           } = DD;
-                           return {
-                             ..."url" in DD ? {
-                               url: DD.url
-                             } : {
-                               parts: DD.parts,
-                               partUrls: DD.partUrls
+                             held: EU,
+                             flyAccel: cU
+                           } = pU, XU = (EU.has("forward") ? 1 : 0) - (EU.has("backward") ? 1 : 0), hU = (EU.has("right") ? 1 : 0) - (EU.has("left") ? 1 : 0), DU = 0 !== XU || 0 !== hU;
+                           DU ? EU.has("sprint") && (pU.isRunning = !0) : pU.isRunning = !1;
+                           const MU = EU.has("jump") ? 1 : EU.has("crouch") ? -1 : 0,
+                             KU = 0 !== MU && MU !== pU.verticalDirection;
+                           pU.verticalDirection = MU;
+                           const VU = vU(cU, DU, MU, KU, aU * AU.f.clientTicksPerSecond);
+                           cU.yVelocity += VU * aU;
+                           const rU = (pU.isRunning ? nU.b.runningSpeed : nU.b.walkingSpeed) * (1 + cU.BU),
+                             TU = DU ? rU * aU * bU / Math.hypot(XU, hU) : 0,
+                             fU = {
+                               forward: XU * TU,
+                               right: hU * TU,
+                               up: cU.yVelocity * aU * bU
+                             };
+ ... (13 more added lines; see GitHub link above)
```

#### 1770. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30666-L30670` → after: `L31598-L31605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31598-L31605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31598-L31605) · [Before (L30666-L30670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30666-L30670)

```diff
-                             sequence: ED,
-                             startMs: aD,
-                             endMs: cD,
-                             width: mD,
-                             height: kD
+                             onKeyUp: UU => {
+                               if (rU("Zoom", UU.code)) return void XU(!1);
+                               const pU = TU(UU.code, aU);
+                               null !== pU && (UU.preventDefault(), HU.current.held.delete(pU))
+                             },
+                             onBlur: () => {
+                               HU.current.held.clear(), XU(!1)
+                             }
```

#### 1771. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30672-L30674` → after: `L31607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31607) · [Before (L30672-L30674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30672-L30674)

```diff
-                         })),
-                         telemetryChunks: DD.telemetrySegments,
-                         still: DD.still
+                         }
```

#### 1772. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30676` → after: `L31609-L31627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31609-L31627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31609-L31627) · [Before (L30676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30676)

```diff
-                     }
+                     }, 8898: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => EU.i,
+                         f: () => cU,
+                         j: () => EU.m
+                       });
+                       var EU = aU(8907);
+                       const cU = [!1, !0].flatMap((UU => ["terrain", "liquid", "model", "sky"].map((pU => ({
+                         strict: UU,
+                         program: pU
+                       })))))
+                     }, 8933: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         d: () => KU
+                       });
+                       var EU = aU(8939),
+ ... (3 more added lines; see GitHub link above)
```

#### 1773. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30678-L30689` → after: `L31629-L31634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31629-L31634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31629-L31634) · [Before (L30678-L30689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30678-L30689)

```diff
-                     function JD(DD, ED, aD) {
-                       return {
-                         ...BD(DD),
-                         windows: DD.windows,
-                         domEvents: ED,
-                         recordedPointer: nD(DD),
-                         chapters: DD.windows.map(((DD, ED) => ({
-                           label: aD(ED + 1),
-                           startMs: DD.startMs,
-                           endMs: DD.endMs
-                         }))),
-                         markers: []
+                       function HU(UU) {
+                         var pU, aU, EU, cU;
+                         return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.endDay) && "number" === typeof(null === (pU = UU.rankingWindow) || void 0 === pU ? void 0 : pU.uniquePlayers) && "number" === typeof(null === (aU = UU.rankingWindow) || void 0 === aU ? v … [truncated]
+                           var aU;
+                           return Array.isArray(null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.data) && UU[pU].data.length === UU.plays.data.length
+                         }))
```

#### 1774. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30691-L30718` → after: `L31636-L31639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31636-L31639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31636-L31639) · [Before (L30691-L30718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30691-L30718)

```diff
-                     }
-                   }, 10230: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       e: () => cD
-                     });
-                     const cD = {
-                       1: aD(10236),
-                       2: aD(10243),
-                       3: aD(10250)
-                     }
-                   }, 10288: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       d: () => eD,
-                       e: () => WD
-                     });
-                     var cD = aD(70);
- ... (12 more removed lines; see GitHub link above)
+ 
+                       function sU(UU) {
+                         var pU;
+                         return "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.ccuEndBucketMs) && "number" === typeof UU.bucketMinutes && Array.isArray(null === (pU = UU.ccu) || void 0 === pU ? void 0 : pU.data)
```

#### 1775. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30720-L30732` → after: `L31641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31641) · [Before (L30720-L30732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30720-L30732)

```diff
-                     }
-                     var uD = aD(879),
-                       yD = aD(10294),
-                       SD = aD(2740);
-                     const CD = ["forward", "backward", "left", "right", "jump", "crouch", "sprint"],
-                       FD = new Set(["ControlLeft", "ControlRight"]),
-                       jD = 7,
-                       VD = .1;
- 
-                     function eD(DD, ED) {
-                       var aD, cD;
-                       return null !== (aD = null === (cD = SD.C[DD]) || void 0 === cD ? void 0 : cD.includes(ED)) && void 0 !== aD && aD
-                     }
+                       const hU = ["plays", "uniquePlayers", "sessionMs", "gamesWithData"];
```

#### 1776. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30734-L30737` → after: `L31643-L31645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31643-L31645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31643-L31645) · [Before (L30734-L30737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30734-L30737)

```diff
-                     function bD(DD, ED) {
-                       var aD;
-                       return FD.has(DD) || ED.has(DD) ? null : null !== (aD = CD.find((ED => eD(ED, DD)))) && void 0 !== aD ? aD : null
-                     }
+                       function DU(UU) {
+                         return null !== UU && "object" === typeof UU && "p20" in UU && "p50" in UU && "p80" in UU
+                       }
```

#### 1777. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30739-L30754` → after: `L31647-L31835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31647-L31835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31647-L31835) · [Before (L30739-L30754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30739-L30754)

```diff
-                     function WD(DD) {
-                       let {
-                         isEnabled: ED,
-                         claimedKeyCodes: aD,
-                         UH: SD,
-                         onZoomChange: CD
-                       } = DD;
-                       const FD = (0, cD.useRef)(SD);
-                       FD.current = SD;
-                       const WD = (0, cD.useRef)({
-                         held: new Set,
-                         isRunning: !1,
-                         flyAccel: new ID,
-                         verticalDirection: 0,
-                         frame: null,
-                         lastTimeMs: 0
+                       function vU(UU) {
+                         var pU, aU;
+                         if ("string" !== typeof(null === UU || void 0 === UU ? void 0 : UU.endDay) || "number" !== typeof(null === (pU = UU.scope) || void 0 === pU ? void 0 : pU.gameCount) || "number" !== typeof(null === (aU = UU.rankingWindow) || void 0 === aU ? void 0 : aU.days … [truncated]
+                         if (!DU(UU.rankingWindow.dailyPlays) || !DU(UU.rankingWindow.sessionMs)) return !1;
+                         const EU = UU.dropoffCurve;
+                         if (null !== EU && void 0 !== EU) {
+                           if ("number" !== typeof EU.maxBucketMinute || !Array.isArray(EU.survivalPercents)) return !1;
+                           if (EU.survivalPercents.length !== EU.maxBucketMinute + 1) return !1;
+                           if (!EU.survivalPercents.every(DU)) return !1
+                         }
+                         return hU.every((pU => {
+                           var aU;
+                           return Array.isArray(null === (aU = UU[pU]) || void 0 === aU ? void 0 : aU.data) && UU[pU].data.length === UU.plays.data.length
+                         }))
+                       }
+ 
+ ... (173 more added lines; see GitHub link above)
```

#### 1778. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30756-L30789` → after: `L31837-L31851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31837-L31851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31837-L31851) · [Before (L30756-L30789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30756-L30789)

```diff
-                       (0, cD.useEffect)((() => {
-                         const DD = WD.current;
-                         return () => {
-                           null !== DD.frame && cancelAnimationFrame(DD.frame)
-                         }
-                       }), []), (0, cD.useEffect)((() => {
-                         ED || (WD.current.held.clear(), CD(!1))
-                       }), [ED, CD]);
-                       const wD = DD => {
-                         const ED = WD.current,
-                           aD = Math.min(VD, Math.max(0, (DD - ED.lastTimeMs) / 1e3));
-                         ED.lastTimeMs = DD;
-                         const {
-                           held: cD,
-                           flyAccel: ID
-                         } = ED, SD = (cD.has("forward") ? 1 : 0) - (cD.has("backward") ? 1 : 0), CD = (cD.has("right") ? 1 : 0) - (cD.has("left") ? 1 : 0), eD = 0 !== SD || 0 !== CD;
- ... (18 more removed lines; see GitHub link above)
+                       var EU = aU(10437),
+                         cU = aU(1690),
+                         XU = aU(1572),
+                         dU = aU(1566),
+                         HU = aU(10426),
+                         sU = aU(10432),
+                         hU = aU(1182);
+                       const DU = 1e3,
+                         vU = 3e4,
+                         AU = new DOMException("The join moved to its server's Cloudflare alias", "AbortError");
+ 
+                       function nU(UU) {
+                         const pU = new AbortController,
+                           aU = () => {
+                             (0, XU.f)(UU) === AU && pU.abort()
```

#### 1779. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30791-L30811` → after: `L31853-L31951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31853-L31951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31853-L31951) · [Before (L30791-L30811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30791-L30811)

```diff
-                         if (0 === GD.forward && 0 === GD.right && 0 === GD.up || FD.current(GD), !eD && 0 === bD && 0 === ID.yVelocity) return ED.frame = null, void ID.reset();
-                         ED.frame = requestAnimationFrame(wD)
-                       };
-                       return {
-                         keyHandlers: {
-                           onKeyDown: DD => {
-                             if (!ED || DD.ctrlKey || DD.metaKey || DD.altKey) return;
-                             if (eD("Zoom", DD.code)) return DD.preventDefault(), void CD(!0);
-                             const cD = bD(DD.code, aD);
-                             if (null === cD) return;
-                             DD.preventDefault();
-                             const mD = WD.current;
-                             mD.held.add(cD), null === mD.frame && (mD.lastTimeMs = performance.now(), mD.frame = requestAnimationFrame(wD))
-                           },
-                           onKeyUp: DD => {
-                             if (eD("Zoom", DD.code)) return void CD(!1);
- ... (5 more removed lines; see GitHub link above)
+                         return aU(), null === UU || void 0 === UU || UU.addEventListener("abort", aU, {
+                           once: !0
+                         }), pU.signal
+                       }
+                       class MU {
+                         constructor(UU) {
+                           this.deps = UU, this.country = null
+                         }
+                         isOn() {
+                           return this.deps.isOn(this.country)
+                         }
+                         async silentAddress(UU, pU) {
+                           const aU = this.deps.seats.answered;
+                           if (!await this.deps.seats.whenSlow(pU) || !this.isOn()) return null;
+                           const EU = UU();
+                           if (null === EU) return null;
+ ... (83 more added lines; see GitHub link above)
```

#### 1780. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30815-L30886` → after: `L31955-L31958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31955-L31958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31955-L31958) · [Before (L30815-L30886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30815-L30886)

```diff
-                     }
-                   }, 8816: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       c: () => cD.j,
-                       e: () => mD,
-                       i: () => cD.t
-                     });
-                     var cD = aD(8818);
-                     const mD = [!1, !0].flatMap((DD => ["terrain", "liquid", "model", "sky"].map((ED => ({
-                       strict: DD,
-                       program: ED
-                     })))))
-                   }, 8845: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       c: () => sD
-                     });
- ... (56 more removed lines; see GitHub link above)
+ 
+                       function KU(UU, pU) {
+                         const aU = () => {
+                           (0, hU.j)() === ("hidden" === UU) && pU()
```

#### 1781. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30888` → after: `L31960-L31962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31960-L31962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31960-L31962) · [Before (L30888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30888)

```diff
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-timings-absolute", DD, cD)
+                         return aU(), document.addEventListener("visibilitychange", aU), () => {
+                           document.removeEventListener("visibilitychange", aU)
+                         }
```

#### 1782. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30890-L30894` → after: `L31964-L31982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31964-L31982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31964-L31982) · [Before (L30890-L30894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30890-L30894)

```diff
-                       async getGameEventTimingsRelative(DD, ED) {
-                         const aD = {
-                           gameAnalyticsId: ED
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-timings-relative", DD, aD)
+ 
+                       function VU() {
+                         return new MU({
+                           isOn: UU => !0 === (0, dU.j)(cU.m, {
+                             country: UU
+                           }),
+                           isOnNow: async UU => {
+                             const pU = {
+                               maxAgeMs: vU,
+                               timeoutMs: DU,
+                               country: UU
+                             };
+                             return !0 === await (0, dU.v)(cU.m, pU)
+                           },
+                           probe: sU.d,
+                           seats: HU.F,
+ ... (3 more added lines; see GitHub link above)
```

#### 1783. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30896-L30900` → after: `L31984-L32014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R31984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L31984-L32014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L31984-L32014) · [Before (L30896-L30900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30896-L30900)

```diff
-                       async getGamePlayerHeatmap(DD, ED) {
-                         const aD = {
-                           gameAnalyticsId: ED
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-player-heatmap", DD, aD)
+                     }, 10426: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         A: () => rU,
+                         D: () => nU,
+                         F: () => VU,
+                         I: () => bU,
+                         L: () => KU,
+                         d: () => dU,
+                         g: () => DU,
+                         i: () => AU,
+                         m: () => HU,
+                         n: () => sU,
+                         r: () => hU,
+                         s: () => cU,
+                         w: () => XU,
+                         x: () => vU
+ ... (15 more added lines; see GitHub link above)
```

#### 1784. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30902-L30908` → after: `L32016-L32045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32016-L32045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32016-L32045) · [Before (L30902-L30908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30902-L30908)

```diff
-                       async getGamePlayerHeatmapTime(DD, ED, aD, cD) {
-                         const mD = {
-                           gameAnalyticsId: ED,
-                           gameCategoryId: aD,
-                           startInterval: cD
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-player-heatmap-time", DD, mD)
+                       class MU {
+                         constructor() {
+                           this.count = 0, this.answers = 0, this.waiting = new Set
+                         }
+                         get answered() {
+                           return this.answers
+                         }
+                         answer() {
+                           this.answers++
+                         }
+                         get awaited() {
+                           return this.waiting.size > 0
+                         }
+                         add() {
+                           this.count++;
+                           for (const UU of this.waiting) UU()
+ ... (14 more added lines; see GitHub link above)
```

#### 1785. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30910-L30915` → after: `L32047-L32065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32047-L32065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32047-L32065) · [Before (L30910-L30915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30910-L30915)

```diff
-                       async getGameEventHeatmaps(DD, ED, aD) {
-                         const cD = {
-                           gameAnalyticsId: ED,
-                           gameCategoryId: aD
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-heatmaps", DD, cD)
+                       const KU = new MU,
+                         VU = new MU,
+                         bU = new MU;
+                       class CU {
+                         constructor(UU, pU, aU) {
+                           this.legs = pU, this.countdown = void 0, this.stopped = !1, this.counted = !1, this.countdown = new EU.b(UU, (() => {
+                             void 0 !== aU ? this.countdown = new EU.b(DU, (() => {
+                               pU.awaited && aU(), setTimeout((() => {
+                                 this.count()
+                               }), 0)
+                             })) : this.count()
+                           }))
+                         }
+                         count() {
+                           this.stopped || (this.counted = !0, this.legs.add())
+                         }
+ ... (3 more added lines; see GitHub link above)
```

#### 1786. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30917-L30921` → after: `L32067-L32087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32067-L32087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32067-L32087) · [Before (L30917-L30921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30917-L30921)

```diff
-                       async getGameEventValues(DD, ED) {
-                         const aD = {
-                           gameAnalyticsId: ED
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-values", DD, aD)
+                       class rU {
+                         constructor(UU) {
+                           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "socket",
+                             aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+                           this.readAnswers = aU, this.timeout = void 0, this.slow = new CU(8e3, KU), this.quiet = void 0, this.silentRoom = null, this.stopped = !1, this.timeout = new EU.b(45e3, (() => {
+                             this.readAnswers(), UU()
+                           })), this.quiet = "seat" === pU ? new CU(cU, VU) : null
+                         }
+                         stop() {
+                           var UU, pU;
+                           this.stopped = !0, this.timeout.stop(), this.slow.stop(), null === (UU = this.quiet) || void 0 === UU || UU.stop(), null === (pU = this.silentRoom) || void 0 === pU || pU.stop()
+                         }
+                         heard() {
+                           VU.answer()
+                         }
+                         answered() {
+ ... (5 more added lines; see GitHub link above)
```

#### 1787. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30923-L30927` → after: `L32089-L32103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32089-L32103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32089-L32103) · [Before (L30923-L30927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30923-L30927)

```diff
-                       async getGameAnalyticsLimits(DD, ED) {
-                         const aD = {
-                           gameAnalyticsId: ED
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-analytics-limits", DD, aD)
+                     }, 10339: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => cU
+                       });
+                       const EU = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
+                         granularity: "grapheme"
+                       }) : null;
+ 
+                       function cU(UU) {
+                         return null === EU ? Array.from(UU) : Array.from(EU.segment(UU), (UU => {
+                           let {
+                             segment: pU
+                           } = UU;
+                           return pU
+                         }))
```

#### 1788. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30929-L30933` → after: `L32105-L32130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32105-L32130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32105-L32130) · [Before (L30929-L30933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30929-L30933)

```diff
-                       async getGamePlayerEventValues(DD, ED) {
-                         const aD = {
-                           gameAnalyticsId: ED
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-player-event-values", DD, aD)
+                     }, 10432: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         d: () => dU,
+                         h: () => XU
+                       });
+                       var EU = aU(10437),
+                         cU = aU(1572);
+ 
+                       function XU(UU) {
+                         return `https://${UU}/version`
+                       }
+                       async function dU(UU, pU) {
+                         const aU = performance.now(),
+                           EU = await (0, cU.p)(UU, {
+                             cache: "no-store"
+                           }, pU, (async UU => {
+ ... (10 more added lines; see GitHub link above)
```

#### 1789. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30935-L30936` → after: `L32132-L32160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32132-L32160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32132-L32160) · [Before (L30935-L30936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30935-L30936)

```diff
-                       async getGameEventValueSpread(DD, ED) {
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-value-spread", DD, ED)
+                       async function HU(UU) {
+                         if (!UU.ok) {
+                           const pU = await UU.text().catch((() => ""));
+                           return 403 === UU.status && pU === EU.b ? "ipv6Refused" : "other"
+                         }
+                         const pU = await UU.json().catch((() => null));
+                         return "object" === typeof pU && null !== pU && Number.isFinite(pU.version) ? "ours" : "other"
+                       }
+                     }, 10439: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         A: () => HU,
+                         d: () => hU,
+                         g: () => XU,
+                         k: () => dU,
+                         m: () => cU,
+                         q: () => nU,
+ ... (13 more added lines; see GitHub link above)
```

#### 1790. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30938-L30942` → after: `L32162-L32165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32162-L32165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32162-L32165) · [Before (L30938-L30942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30938-L30942)

```diff
-                       async getGameCustomEventsPlayerTotals(DD, ED) {
-                         const aD = {
-                           gameAnalyticsId: ED
-                         };
-                         return await this.makeStudioApiRequest("/index/studio/get-game-custom-events-player-totals", DD, aD)
+                       class sU extends Error {
+                         constructor() {
+                           super("the game was left while it reconnected"), this.name = "AbortError"
+                         }
```

#### 1791. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30944-L30945` → after: `L32167-L32173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32167-L32173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32167-L32173) · [Before (L30944-L30945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30944-L30945)

```diff
-                       async getGameEventFlow(DD, ED) {
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-flow", DD, ED)
+                       class hU extends Error {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+                             EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+                             cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+                           super(UU), this.stage = pU, this.code = aU, this.serverText = EU, this.socketOpened = cU, this.name = "JoinError"
+                         }
```

#### 1792. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30947-L30948` → after: `L32175-L32178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32175-L32178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32175-L32178) · [Before (L30947-L30948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30947-L30948)

```diff
-                       async getGameEventPairCounts(DD, ED) {
-                         return await this.makeStudioApiRequest("/index/studio/get-game-event-pair-counts", DD, ED)
+                       class DU extends Error {
+                         constructor(UU) {
+                           super(UU), this.final = !0, this.name = "ResumeRefusedError"
+                         }
```

#### 1793. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30950-L30957` → after: `L32180-L32185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32180-L32185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32180-L32185) · [Before (L30950-L30957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30950-L30957)

```diff
-                       async getGameWorldCodeDigest(DD, ED) {
-                         const aD = {
-                             gameAnalyticsId: ED
-                           },
-                           cD = await this.makeStudioApiRequest("/index/studio/get-game-world-code-digest", DD, aD),
-                           mD = null === cD || void 0 === cD ? void 0 : cD.digest;
-                         if (null !== mD && !(Array.isArray(null === mD || void 0 === mD ? void 0 : mD.events) && Array.isArray(mD.callbacks) && Array.isArray(mD.constants) && Array.isArray(mD.playerText))) throw new Error("Malformed studio World Code digest response");
-                         return cD
+                       class vU extends Error {
+                         constructor(UU) {
+                           super((0, EU.h)(UU), {
+                             cause: UU
+                           }), this.name = "TrafficCheckError"
+                         }
```

#### 1794. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30959-L30979` → after: `L32187-L32193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32187-L32193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32187-L32193) · [Before (L30959-L30979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30959-L30979)

```diff
-                       async getCustomGameBaseline(DD, ED) {
-                         const aD = {
-                             platformScope: ED
-                           },
-                           cD = await this.makeStudioApiRequest("/index/studio/get-custom-game-baseline", DD, aD);
-                         if (! function(DD) {
-                             var ED, aD;
-                             if ("string" !== typeof(null === DD || void 0 === DD ? void 0 : DD.endDay) || "number" !== typeof(null === (ED = DD.scope) || void 0 === ED ? void 0 : ED.gameCount) || "number" !== typeof(null === (aD = DD.rankingWindow) || void 0 === aD ? void 0 : aD. … [truncated]
-                             if (!nD(DD.rankingWindow.dailyPlays) || !nD(DD.rankingWindow.sessionMs)) return !1;
-                             const cD = DD.dropoffCurve;
-                             if (null !== cD && void 0 !== cD) {
-                               if ("number" !== typeof cD.maxBucketMinute || !Array.isArray(cD.survivalPercents)) return !1;
-                               if (cD.survivalPercents.length !== cD.maxBucketMinute + 1) return !1;
-                               if (!cD.survivalPercents.every(nD)) return !1
-                             }
-                             return vD.every((ED => {
- ... (5 more removed lines; see GitHub link above)
+                       class AU extends Error {
+                         constructor(UU, pU, aU) {
+                           let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+                           super(UU, {
+                             cause: aU
+                           }), this.networkLost = pU, this.httpStatus = EU, this.name = "SeatRequestError"
+                         }
```

#### 1795. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30981-L30991` → after: `L32195-L32199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32195-L32199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32195-L32199) · [Before (L30981-L30991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30981-L30991)

```diff
-                       async getCustomGameBaselineCcu(DD, ED, aD) {
-                         const cD = {
-                             period: ED,
-                             platformScope: aD
-                           },
-                           mD = await this.makeStudioApiRequest("/index/studio/get-custom-game-baseline-ccu", DD, cD);
-                         if (! function(DD) {
-                             var ED;
-                             return "number" === typeof(null === DD || void 0 === DD ? void 0 : DD.ccuEndBucketMs) && "number" === typeof DD.bucketMinutes && Array.isArray(null === (ED = DD.ccu) || void 0 === ED ? void 0 : ED.data)
-                           }(mD)) throw new Error("Malformed studio custom game baseline ccu response");
-                         return mD
+                       class nU extends Error {
+                         constructor(UU, pU) {
+                           let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                           super(UU), this.code = pU, this.serverText = aU, this.name = "MatchmakeError"
+                         }
```

#### 1796. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L30993-L31001` → after: `L32201-L32203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32201-L32203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32201-L32203) · [Before (L30993-L31001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L30993-L31001)

```diff
-                       async listReplays(DD, ED) {
-                         const aD = {
-                             gameAnalyticsId: ED
-                           },
-                           cD = await this.makeStudioApiRequest("/index/studio/list-replays", DD, aD);
-                         if (! function(DD) {
-                             return Array.isArray(null === DD || void 0 === DD ? void 0 : DD.recordings) && "number" === typeof DD.dailyQuota
-                           }(cD)) throw new Error("Malformed studio replay list response");
-                         return cD
+                     }, 8923: (UU, pU, aU) => {
+                       function EU(UU, pU) {
+                         return dU(UU, pU)
```

#### 1797. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31003-L31012` → after: `L32205-L32207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32205-L32207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32205-L32207) · [Before (L31003-L31012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31003-L31012)

```diff
-                       async getReplay(DD, ED, aD) {
-                         const cD = {
-                             gameAnalyticsId: ED,
-                             recordingId: aD
-                           },
-                           mD = await this.makeStudioApiRequest("/index/studio/get-replay", DD, cD);
-                         if (! function(DD) {
-                             return Array.isArray(null === DD || void 0 === DD ? void 0 : DD.windows) && Array.isArray(DD.videoSegments) && Array.isArray(DD.telemetrySegments) && ("ready" === DD.rrwebStatus || "preparing" === DD.rrwebStatus) && ("string" === typeof DD.rrwebUrl ||  … [truncated]
-                           }(mD)) throw new Error("Malformed studio replay response");
-                         return mD
+ 
+                       function cU(UU, pU) {
+                         return dU(XU(UU), XU(pU))
```

#### 1798. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31014-L31019` → after: `L32209-L32218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32209-L32218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32209-L32218) · [Before (L31014-L31019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31014-L31019)

```diff
-                       async getReplaySegmentUrls(DD, ED, aD, mD, kD) {
-                         const TD = {
-                             gameAnalyticsId: ED,
-                             recordingId: aD,
-                             sequences: mD,
-                             telemetrySequences: kD
+ 
+                       function XU(UU) {
+                         var pU, aU, EU, cU, XU;
+                         return {
+                           textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
+                           modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
+                           skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
+                           customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
+                             fontFaces: [],
+                             classStyles: {}
```

#### 1799. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31021-L31023` → after: `L32220-L32221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32220-L32221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32220-L32221) · [Before (L31021-L31023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31021-L31023)

```diff
-                           vD = await this.makeStudioApiRequest(cD.g, DD, TD);
-                         if (!Array.isArray(null === vD || void 0 === vD ? void 0 : vD.videoSegments) || !Array.isArray(vD.telemetrySegments)) throw new Error("Malformed studio replay segment URLs response");
-                         return vD
+                           animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
+                         }
```

#### 1800. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31052-L31096` → after: `L32224-L32230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32224-L32230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32224-L32230) · [Before (L31052-L31096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31052-L31096)

```diff
-                     function VD(DD) {
-                       return new URL(DD).hostname
-                     }
-                     async function eD(DD, ED) {
-                       const aD = performance.now(),
-                         cD = await (0, vD.u)(DD, {
-                           cache: "no-store"
-                         }, ED, (async DD => {
-                           const ED = Math.round(performance.now() - aD);
-                           return {
-                             answer: await bD(DD),
-                             ms: ED
-                           }
-                         }));
-                       return null !== cD && void 0 !== cD ? cD : {
-                         answer: "none",
- ... (29 more removed lines; see GitHub link above)
+                       function dU(UU, pU) {
+                         if (UU === pU) return !0;
+                         if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
+                         const aU = UU,
+                           EU = pU,
+                           cU = Object.keys(aU);
+                         return cU.length === Object.keys(EU).length && cU.every((UU => Object.prototype.hasOwnProperty.call(EU, UU) && dU(aU[UU], EU[UU])))
```

#### 1801. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31098-L31126` → after: `L32232-L32248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32232-L32248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32232-L32248) · [Before (L31098-L31126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31098-L31126)

```diff
-                       async afterEarlySilence(DD, ED) {
-                         const aD = VD(DD),
-                           mD = this.stored();
-                         if ((0, cD.k)(aD) && "cloudflare" === (null === mD || void 0 === mD ? void 0 : mD.route) && mD.until - this.deps.now() <= SD && this.deps.storage.removeItem(FD), !this.deps.enabled || !(0, cD.l)(aD)) return null;
-                         const kD = (0, cD.e)(aD),
-                           TD = this.probeHost(kD, 4e3);
-                         if (await this.deps.silenceSwitchOff()) return null;
-                         const {
-                           answer: vD
-                         } = await TD;
-                         return "ours" !== vD ? "none" === vD ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", ED), jD(DD, kD))
-                       }
-                       afterCarried(DD) {
-                         this.deps.report("game_server_route", "early_silence_carried", DD), "cloudflare" !== this.heldRoute() && this.store({
-                           route: "cloudflare",
-                           until: this.deps.now() + SD
- ... (13 more removed lines; see GitHub link above)
+                       aU.d(pU, {
+                         d: () => cU,
+                         g: () => EU
+                       })
+                     }, 8919: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         d: () => dU,
+                         f: () => HU
+                       });
+                       var EU = aU(3255),
+                         cU = aU(8923);
+                       let XU = null;
+ 
+                       function dU(UU) {
+                         XU = {
+                           pack: UU.metaData.id === EU.e ? null : UU
+ ... (1 more added lines; see GitHub link above)
```

#### 1802. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31128-L31130` → after: `L32250-L32252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32250-L32252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32250-L32252) · [Before (L31128-L31130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31128-L31130)

```diff
-                       async waitToRetry(DD) {
-                         const ED = 1e3 + 2e3 * this.deps.random();
-                         return await this.deps.sleep(ED, DD).then((() => !0), (() => !1))
+ 
+                       function HU(UU) {
+                         return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
```

#### 1803. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31132-L31133` → after: `L32254-L32256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32254-L32256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32254-L32256) · [Before (L31132-L31133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31132-L31133)

```diff
-                       afterAutoRetryJoined(DD) {
-                         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", DD)
+                     }, 10506: (UU, pU, aU) => {
+                       function EU(UU) {
+                         return Math.round(10 * UU) >= 1e3 ? 0 : Math.round(100 * UU) < 100 ? 2 : 1
```

#### 1804. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31135-L31137` → after: `L32258-L32259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32258-L32259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32258-L32259) · [Before (L31135-L31137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31135-L31137)

```diff
-                       afterAutoRetryFailed(DD) {
-                         if (!this.deps.enabled) return;
-                         if (null === DD) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+ 
+                       function cU(UU) {
```

#### 1805. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31139` → after: `L32261-L32263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32261-L32263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32261-L32263) · [Before (L31139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31139)

```diff
-                           joinFailure: ED
+                           earningsPerPlayer_total: pU,
+                           earningsPerPlayer_superGems: aU,
+                           earningsPerPlayer_memberCores: EU
```

#### 1806. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31141-L31146` → after: `L32265-L32269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32265-L32269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32265-L32269) · [Before (L31141-L31146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31141-L31146)

```diff
-                         void 0 === ED ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ED.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ED.code) : this.deps.report("game_server_route", `cf_retry_failed:${ED.at}`, ED.code)
-                       }
-                       afterMatchmade(DD) {
-                         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-                         const ED = (0, cD.k)(VD(DD));
-                         this.deps.report("game_server_route", ED ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+                         return void 0 === pU || void 0 === aU || void 0 === EU ? null : {
+                           total: pU,
+                           superGems: aU,
+                           memberCores: EU
+                         }
```

#### 1807. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31148-L31153` → after: `L32271-L32296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32271-L32296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32271-L32296) · [Before (L31148-L31153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31148-L31153)

```diff
-                       async checkStalledJoin(DD, ED, aD) {
-                         const cD = VD(DD);
-                         if (!this.deps.enabled || !this.checksJoinsTo(cD) || !await this.deps.seatLegs.whenSlow(ED)) return null;
-                         const mD = this.deps.seatLegs.answered,
-                           kD = await this.check(cD);
-                         return aD() ? this.settle(kD) ? "blocked" : "reported" : "blocked" !== kD.outcome || ED.aborted || this.deps.seatLegs.answered !== mD ? null : (this.settle(kD), "blocked")
+                       aU.d(pU, {
+                         c: () => EU,
+                         g: () => cU
+                       })
+                     }, 8644: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         A: () => MU,
+                         D: () => nU,
+                         d: () => vU,
+                         e: () => EU,
+                         i: () => dU,
+                         k: () => bU,
+                         o: () => VU,
+                         p: () => HU,
+                         s: () => cU,
+                         v: () => XU,
+ ... (10 more added lines; see GitHub link above)
```

#### 1808. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31155-L31156` → after: `L32298-L32300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32298-L32300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32298-L32300) · [Before (L31155-L31156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31155-L31156)

```diff
-                       afterAliasJoinLeft(DD) {
-                         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", DD)
+ 
+                       function XU(UU) {
+                         return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
```

#### 1809. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31158-L31172` → after: `L32302-L32305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32302-L32305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32302-L32305) · [Before (L31158-L31172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31158-L31172)

```diff
-                       afterJoined(DD) {
-                         if (!this.deps.enabled) return;
-                         this.aliasFailedAt = null;
-                         const ED = VD(DD),
-                           aD = (0, cD.k)(ED);
-                         if (!aD && !(0, cD.l)(ED)) return;
-                         aD && this.deps.report("game_server_route", "cf_join", 0);
-                         const mD = aD || this.deps.random() < .01,
-                           kD = this.deps.sampledPage && !this.directRttTimed;
-                         if (!mD && !kD) return;
-                         this.directRttTimed = !0;
-                         const TD = aD ? (0, cD.g)(ED) : ED;
-                         this.deps.delay(2e4).then((async () => {
-                           await this.reportRtt(TD, "direct", "direct_failed"), mD && await this.reportRtt((0, cD.e)(TD), "cf", "cf_failed")
-                         }))
+                       const dU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${EU.source}`, "g");
+ 
+                       function HU(UU, pU) {
+                         return 2 === UU.length ? pU.replace(/^ (.*) $/, "$1") : pU
```

#### 1810. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31174-L31183` → after: `L32307-L32309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32307-L32309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32307-L32309) · [Before (L31174-L31183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31174-L31183)

```diff
-                       async afterAliasJoinFailed(DD, ED, aD) {
-                         var cD;
-                         let {
-                           gameServerUnreachable: mD,
-                           joinFailure: kD
-                         } = ED;
-                         return void 0 === kD ? null : "refused" === kD.at ? (this.deps.report("game_server_route", "cf_join_refused", kD.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${kD.at}`, kD.code), null !== aD && this.deps.report("game_server_route", … [truncated]
-                           route: "direct",
-                           until: this.deps.now() + 36e5
-                         }), null))
+ 
+                       function sU(UU) {
+                         return "" === UU.trim()
```

#### 1811. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31185-L31186` → after: `L32311-L32315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32311-L32315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32311-L32315) · [Before (L31185-L31186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31185-L31186)

```diff
-                       checksJoinsTo(DD) {
-                         return (0, cD.l)(DD) && "direct" !== this.heldRoute()
+ 
+                       function hU(UU) {
+                         const pU = [];
+                         for (const aU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) pU.length > 0 && pU[pU.length - 1].endsWith("\\") ? pU[pU.length - 1] += `|${aU}` : pU.push(aU);
+                         return pU.map((UU => UU.trim().replaceAll("\\|", "|")))
```

#### 1812. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31188-L31216` → after: `L32317-L32341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32317-L32341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32317-L32341) · [Before (L31188-L31216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31188-L31216)

```diff
-                       settle(DD) {
-                         let {
-                           outcome: ED,
-                           cfMs: aD
-                         } = DD;
-                         return this.deps.report("game_server_route", ED, aD), "blocked" === ED && (this.store({
-                           route: "cloudflare",
-                           until: this.deps.now() + 1728e5
-                         }), !0)
-                       }
-                       async check(DD) {
-                         const ED = this.probeHost((0, cD.e)(DD));
-                         if ("none" !== (await this.probeHost(DD)).answer) return {
-                           outcome: "direct_reachable",
-                           cfMs: 0
-                         };
- ... (13 more removed lines; see GitHub link above)
+                       const DU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/,
+                         vU = /^[ \t]*!\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+)\)[ \t]*$/;
+ 
+                       function AU(UU) {
+                         const pU = [],
+                           aU = [{
+                             indent: -1,
+                             items: pU
+                           }];
+                         let EU = null;
+                         for (const cU of UU) {
+                           const UU = cU.match(DU);
+                           if (!UU) {
+                             EU && (EU.text += ` ${cU.trim()}`);
+                             continue
+                           }
+ ... (9 more added lines; see GitHub link above)
```

#### 1813. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31219-L31236` → after: `L32345-L32422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32345-L32422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32345-L32422) · [Before (L31219-L31236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31219-L31236)

```diff
-                       async reportRtt(DD, ED, aD) {
-                         const cD = "ours" === (await this.probeHost(DD)).answer ? await this.probeHost(DD) : null;
-                         "ours" === (null === cD || void 0 === cD ? void 0 : cD.answer) ? this.deps.report("game_server_rtt", ED, cD.ms): this.deps.report("game_server_rtt", aD, 0)
-                       }
-                       probeHost(DD) {
-                         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
-                         return this.deps.probe(`https://${DD}/version`, ED)
-                       }
-                       stored() {
-                         return function(DD) {
-                           if ("object" !== typeof DD || null === DD) return null;
-                           const {
-                             route: ED,
-                             until: aD
-                           } = DD;
-                           return "cloudflare" !== ED && "direct" !== ED || "number" !== typeof aD ? null : {
- ... (2 more removed lines; see GitHub link above)
+ 
+                       function nU(UU) {
+                         const pU = UU.replace(/\r\n/g, "\n").split("\n"),
+                           aU = [];
+                         let EU = 0;
+                         for (; EU < pU.length;) {
+                           const UU = pU[EU];
+                           if (sU(UU)) {
+                             EU++;
+                             continue
+                           }
+                           const cU = UU.match(/^\s*```\s*(\w*)\s*$/);
+                           if (cU) {
+                             const UU = [];
+                             for (EU++; EU < pU.length && !/^\s*```\s*$/.test(pU[EU]);) UU.push(pU[EU]), EU++;
+                             EU++, aU.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 1814. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31238-L31300` → after: `L32424-L32428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32424-L32428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32424-L32428) · [Before (L31238-L31300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31238-L31300)

```diff
-                         }(this.deps.storage.getItem(FD))
-                       }
-                       heldRoute() {
-                         const DD = this.stored();
-                         return null !== DD && DD.until > this.deps.now() ? DD.route : null
-                       }
-                       store(DD) {
-                         this.deps.storage.setItem(FD, DD)
-                       }
-                     }({
-                       storage: kD.h,
-                       silenceSwitchOff: () => (0, yD.b)(mD.j, {
-                         maxAgeMs: 0,
-                         timeoutMs: 4e3
-                       }),
-                       probe: eD,
- ... (47 more removed lines; see GitHub link above)
+                           const MU = [];
+                           for (; EU < pU.length && !sU(pU[EU]) && !/^\s*```/.test(pU[EU]) && !/^#{1,6}\s/.test(pU[EU]) && !pU[EU].startsWith(">") && !DU.test(pU[EU]) && !vU.test(pU[EU]) && (!pU[EU].trim().startsWith("|") || 0 !== MU.length);) MU.push(pU[EU].trim()), EU++;
+                           0 === MU.length && (MU.push(pU[EU].trim()), EU++), aU.push({
+                             kind: "paragraph",
+                             text: MU.join(" ")
```

#### 1815. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31302-L31312` → after: `L32430-L32431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32430-L32431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32430-L32431) · [Before (L31302-L31312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31302-L31312)

```diff
-                         }))
-                       }
-                     };
-                     class TD {
-                       constructor(DD) {
-                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new cD.c(45e3, DD), this.slow = new cD.c(8e3, (() => {
-                           this.countedSlow = !0, kD.add()
-                         }))
-                       }
-                       restart() {
-                         kD.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+                         }
+                         return aU
```

#### 1816. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31314-L31315` → after: `L32433-L32474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32433-L32474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32433-L32474) · [Before (L31314-L31315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31314-L31315)

```diff
-                       stop() {
-                         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+ 
+                       function MU(UU) {
+                         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                         const aU = nU(UU);
+                         let EU = "";
+                         const cU = [],
+                           XU = [],
+                           dU = new Map;
+                         for (const hU of aU) {
+                           if ("heading" === hU.kind) {
+                             var HU;
+                             const UU = (null !== (HU = dU.get(hU.anchor)) && void 0 !== HU ? HU : 0) + 1;
+                             dU.set(hU.anchor, UU), UU > 1 && (hU.anchor = `${hU.anchor}-${UU}`)
+                           }
+                           if ("heading" === hU.kind && 1 === hU.level && !EU) {
+                             EU = hU.text;
+ ... (26 more added lines; see GitHub link above)
```

#### 1817. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31317-L31318` → after: `L32476-L32484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32476-L32484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32476-L32484) · [Before (L31317-L31318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31317-L31318)

```diff
-                       answered() {
-                         this.stop(), kD.answer()
+ 
+                       function KU(UU) {
+                         return [{
+                           heading: null,
+                           blocks: UU.intro
+                         }, ...UU.sections.map((UU => ({
+                           heading: UU.heading,
+                           blocks: UU.blocks
+                         })))]
```

#### 1818. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31320-L31321` → after: `L32486-L32488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32486-L32488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32486-L32488) · [Before (L31320-L31321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31320-L31321)

```diff
-                       socketOpened() {
-                         this.slow.stop(), this.uncountSlow(), kD.answer()
+ 
+                       function VU(UU) {
+                         return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? VU(UU.blocks) : []))
```

#### 1819. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31323-L31324` → after: `L32490-L32510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32490-L32510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32490-L32510) · [Before (L31323-L31324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31323-L31324)

```diff
-                       uncountSlow() {
-                         this.countedSlow && (this.countedSlow = !1, kD.remove())
+ 
+                       function bU(UU) {
+                         switch (UU.kind) {
+                           case "heading":
+                           case "paragraph":
+                             return UU.text;
+                           case "code":
+                             return UU.code;
+                           case "table":
+                             return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
+                           case "list": {
+                             const pU = UU => UU.map((UU => `${UU.text} ${pU(UU.children)}`)).join(" ");
+                             return pU(UU.items)
+                           }
+                           case "quote":
+                             return UU.blocks.map(bU).join(" ");
+ ... (5 more added lines; see GitHub link above)
```

#### 1820. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31326-L31346` → after: `L32512-L32520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32512-L32520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32512-L32520) · [Before (L31326-L31346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31326-L31346)

```diff
-                     }
-                   }, 10263: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       d: () => mD
-                     });
-                     const cD = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
-                       granularity: "grapheme"
-                     }) : null;
- 
-                     function mD(DD) {
-                       return null === cD ? Array.from(DD) : Array.from(cD.segment(DD), (DD => {
-                         let {
-                           segment: ED
-                         } = DD;
-                         return ED
-                       }))
- ... (5 more removed lines; see GitHub link above)
+                     }, 10437: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => sU,
+                         c: () => cU,
+                         e: () => XU,
+                         f: () => dU,
+                         j: () => HU
+                       });
+                       const EU = "cf-";
```

#### 1821. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31348-L31350` → after: `L32522-L32524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32522-L32524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32522-L32524) · [Before (L31348-L31350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31348-L31350)

```diff
-                     function mD(DD, ED) {
-                       return TD(kD(DD), kD(ED))
-                     }
+                       function cU(UU) {
+                         return `${EU}${UU}`
+                       }
```

#### 1822. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31352-L31362` → after: `L32526-L32527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32526-L32527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32526-L32527) · [Before (L31352-L31362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31352-L31362)

```diff
-                     function kD(DD) {
-                       var ED, aD, cD, mD, kD;
-                       return {
-                         textureOverrides: null !== (ED = DD.textureOverrides) && void 0 !== ED ? ED : {},
-                         modelOverrides: null !== (aD = DD.modelOverrides) && void 0 !== aD ? aD : {},
-                         skyBoxes: null !== (cD = DD.skyBoxes) && void 0 !== cD ? cD : {},
-                         customCss: null !== (mD = DD.customCss) && void 0 !== mD ? mD : {
-                           fontFaces: [],
-                           classStyles: {}
-                         },
-                         animations: null !== (kD = DD.animations) && void 0 !== kD ? kD : {}
+                       function XU(UU) {
+                         return UU.slice(EU.length)
```

#### 1823. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31366-L31389` → after: `L32530-L32531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32530-L32531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32530-L32531) · [Before (L31366-L31389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31366-L31389)

```diff
-                     function TD(DD, ED) {
-                       if (DD === ED) return !0;
-                       if ("object" !== typeof DD || "object" !== typeof ED || null === DD || null === ED || Array.isArray(DD) !== Array.isArray(ED)) return !1;
-                       const aD = DD,
-                         cD = ED,
-                         mD = Object.keys(aD);
-                       return mD.length === Object.keys(cD).length && mD.every((DD => Object.prototype.hasOwnProperty.call(cD, DD) && TD(aD[DD], cD[DD])))
-                     }
-                     aD.d(ED, {
-                       e: () => mD,
-                       h: () => cD
-                     })
-                   }, 8829: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       e: () => TD,
-                       i: () => vD
- ... (8 more removed lines; see GitHub link above)
+                       function dU(UU) {
+                         return UU.startsWith(cU("game-server-"))
```

#### 1824. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31393-L31399` → after: `L32534-L32550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32534-L32550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32534-L32550) · [Before (L31393-L31399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31393-L31399)

```diff
-                     function vD(DD) {
-                       return !(null === kD || !(0, mD.h)(kD.pack, DD)) && (kD = null, !0)
-                     }
-                   }, 10419: (DD, ED, aD) => {
-                     function cD(DD) {
-                       return Math.round(10 * DD) >= 1e3 ? 0 : Math.round(100 * DD) < 100 ? 2 : 1
-                     }
+                       function HU(UU) {
+                         return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
+                       }
+                       const sU = "ipv6_unsupported"
+                     }, 10472: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => EU,
+                         c: () => XU,
+                         e: () => cU,
+                         f: () => dU,
+                         h: () => sU,
+                         j: () => HU
+                       });
+                       const EU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                         cU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                         XU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (1 more added lines; see GitHub link above)
```

#### 1825. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31401-L31437` → after: `L32552-L32553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32552-L32553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32552-L32553) · [Before (L31401-L31437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31401-L31437)

```diff
-                     function mD(DD) {
-                       const {
-                         earningsPerPlayer_total: ED,
-                         earningsPerPlayer_superGems: aD,
-                         earningsPerPlayer_memberCores: cD
-                       } = DD;
-                       return void 0 === ED || void 0 === aD || void 0 === cD ? null : {
-                         total: ED,
-                         superGems: aD,
-                         memberCores: cD
-                       }
-                     }
-                     aD.d(ED, {
-                       c: () => cD,
-                       d: () => mD
-                     })
- ... (21 more removed lines; see GitHub link above)
+                       function HU(UU) {
+                         return void 0 === UU ? -1 : cU.indexOf(UU)
```

#### 1826. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31446-L31448` → after: `L32556-L32573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32556-L32573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32556-L32573) · [Before (L31446-L31448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31446-L31448)

```diff
-                     function vD(DD, ED) {
-                       return 2 === DD.length ? ED.replace(/^ (.*) $/, "$1") : ED
-                     }
+                       function sU(UU, pU) {
+                         return HU(pU) > HU(UU) ? pU : UU
+                       }
+                     }, 10481: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => EU,
+                         f: () => XU,
+                         j: () => HU,
+                         k: () => hU
+                       });
+                       const EU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+                           length: 10
+                         }, ((UU, pU) => `Digit${pU}`)), ...Array.from({
+                           length: 12
+                         }, ((UU, pU) => `F${pU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Ar … [truncated]
+                           length: 10
+ ... (2 more added lines; see GitHub link above)
```

#### 1827. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31450-L31452` → after: `L32575-L32579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32575-L32579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32575-L32579) · [Before (L31450-L31452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31450-L31452)

```diff
-                     function nD(DD) {
-                       return "" === DD.trim()
-                     }
+                       function XU(UU) {
+                         var pU;
+                         return null !== (pU = cU.get(UU)) && void 0 !== pU ? pU : 0
+                       }
+                       const dU = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 1828. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31454-L31460` → after: `L32581-L32584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32581-L32584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32581-L32584) · [Before (L31454-L31460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31454-L31460)

```diff
-                     function sD(DD) {
-                       const ED = [];
-                       for (const aD of DD.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) ED.length > 0 && ED[ED.length - 1].endsWith("\\") ? ED[ED.length - 1] += `|${aD}` : ED.push(aD);
-                       return ED.map((DD => DD.trim().replaceAll("\\|", "|")))
-                     }
-                     const ID = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/,
-                       uD = /^[ \t]*!\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+)\)[ \t]*$/;
+                       function HU(UU) {
+                         return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : dU.has(UU) ? "symbol" : null
+                       }
+                       const sU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 1829. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31462-L31483` → after: `L32586-L32587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32586-L32587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32586-L32587) · [Before (L31462-L31483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31462-L31483)

```diff
-                     function yD(DD) {
-                       const ED = [],
-                         aD = [{
-                           indent: -1,
-                           items: ED
-                         }];
-                       let cD = null;
-                       for (const mD of DD) {
-                         const DD = mD.match(ID);
-                         if (!DD) {
-                           cD && (cD.text += ` ${mD.trim()}`);
-                           continue
-                         }
-                         const ED = DD[1].replace(/\t/g, "  ").length;
-                         for (; ED <= aD[aD.length - 1].indent;) aD.pop();
-                         cD = {
- ... (6 more removed lines; see GitHub link above)
+                       function hU(UU) {
+                         return 1 << sU.indexOf(UU)
```

#### 1830. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31485-L31486` → after: `L32589-L32624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32589-L32624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32589-L32624) · [Before (L31485-L31486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31485-L31486)

```diff
-                       return ED
-                     }
+                     }, 8939: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => cU,
+                         e: () => EU,
+                         g: () => XU
+                       });
+                       const EU = "/index/studio/replay-segment-urls",
+                         cU = 20,
+                         XU = 50
+                     }, 10474: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         b: () => FU,
+                         d: () => PU
+                       });
+                       var EU = aU(10481);
+                       const cU = 827609666,
+ ... (20 more added lines; see GitHub link above)
```

#### 1831. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31488-L31496` → after: `L32626-L32631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32626-L32631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32626-L32631) · [Before (L31488-L31496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31488-L31496)

```diff
-                     function SD(DD) {
-                       const ED = DD.replace(/\r\n/g, "\n").split("\n"),
-                         aD = [];
-                       let cD = 0;
-                       for (; cD < ED.length;) {
-                         const DD = ED[cD];
-                         if (nD(DD)) {
-                           cD++;
-                           continue
+                       function RU(UU) {
+                         return Math.max(0, Math.min(fU, Math.round(UU)))
+                       }
+                       class FU {
+                         constructor(UU) {
+                           this.buffer = new ArrayBuffer(65536), this.view = new DataView(this.buffer), this.length = 0, this.baseEpochMs = 0, this.startChunk(UU)
```

#### 1832. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31498-L31507` → after: `L32633-L32634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32633-L32634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32633-L32634) · [Before (L31498-L31507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31498-L31507)

```diff
-                         const mD = DD.match(/^\s*```\s*(\w*)\s*$/);
-                         if (mD) {
-                           const DD = [];
-                           for (cD++; cD < ED.length && !/^\s*```\s*$/.test(ED[cD]);) DD.push(ED[cD]), cD++;
-                           cD++, aD.push({
-                             kind: "code",
-                             lang: mD[1] || "text",
-                             code: DD.join("\n").replace(/\s+$/, "")
-                           });
-                           continue
+                         get chunkStartMs() {
+                           return this.baseEpochMs
```

#### 1833. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31509-L31518` → after: `L32636-L32637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32636-L32637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32636-L32637) · [Before (L31509-L31518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31509-L31518)

```diff
-                         const TD = DD.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-                         if (TD) {
-                           const DD = TD[2].trim();
-                           aD.push({
-                             kind: "heading",
-                             level: TD[1].length,
-                             text: DD,
-                             anchor: kD(DD)
-                           }), cD++;
-                           continue
+                         get recordBytes() {
+                           return this.length - HU
```

#### 1834. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31520-L31524` → after: `L32639-L32643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32639-L32643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32639-L32643) · [Before (L31520-L31524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31520-L31524)

```diff
-                         if (/^\s*(-{3,}|\*{3,})\s*$/.test(DD)) {
-                           aD.push({
-                             kind: "rule"
-                           }), cD++;
-                           continue
+                         writeFrame(UU, pU) {
+                           this.reserve(nU);
+                           const aU = this.view,
+                             EU = this.length;
+                           aU.setUint8(EU, sU), aU.setUint32(EU + 1, this.timeUnits(UU), !0), aU.setUint16(EU + 5, RU(100 * pU), !0), this.length += nU
```

#### 1835. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31526-L31535` → after: `L32645-L32649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32645-L32649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32645-L32649) · [Before (L31526-L31535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31526-L31535)

```diff
-                         if (DD.trim().startsWith("|") && cD + 1 < ED.length && /^\s*\|[\s:|-]+\|\s*$/.test(ED[cD + 1])) {
-                           const mD = sD(DD),
-                             kD = [];
-                           for (cD += 2; cD < ED.length && ED[cD].trim().startsWith("|");) kD.push(sD(ED[cD])), cD++;
-                           aD.push({
-                             kind: "table",
-                             header: mD,
-                             rows: kD
-                           });
-                           continue
+                         writeState(UU, pU) {
+                           this.reserve(MU);
+                           const aU = this.view,
+                             EU = this.length;
+                           aU.setUint8(EU, hU), aU.setUint32(EU + 1, this.timeUnits(UU), !0), aU.setUint16(EU + 5, RU(pU.backingWidth), !0), aU.setUint16(EU + 7, RU(pU.backingHeight), !0), aU.setUint16(EU + 9, RU(pU.cssWidth), !0), aU.setUint16(EU + 11, RU(pU.cssHeight), !0), aU.s … [truncated]
```

#### 1836. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31537-L31544` → after: `L32651-L32654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32651-L32654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32651-L32654) · [Before (L31537-L31544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31537-L31544)

```diff
-                         if (DD.startsWith(">")) {
-                           const DD = [];
-                           for (; cD < ED.length && ED[cD].startsWith(">");) DD.push(ED[cD].replace(/^>\s?/, "")), cD++;
-                           aD.push({
-                             kind: "quote",
-                             blocks: SD(DD.join("\n"))
-                           });
-                           continue
+                         writeEvent(UU, pU) {
+                           this.reserve(KU);
+                           const aU = this.length;
+                           this.view.setUint8(aU, DU), this.view.setUint32(aU + 1, this.timeUnits(UU), !0), this.view.setUint8(aU + 5, lU.indexOf(pU)), this.length += KU
```

#### 1837. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31546-L31553` → after: `L32656-L32659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32656-L32659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32656-L32659) · [Before (L31546-L31553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31546-L31553)

```diff
-                         const vD = DD.match(uD);
-                         if (vD) {
-                           aD.push({
-                             kind: "image",
-                             alt: vD[1],
-                             src: vD[2]
-                           }), cD++;
-                           continue
+                         writeActions(UU, pU) {
+                           this.reserve(VU);
+                           const aU = this.length;
+                           this.view.setUint8(aU, vU), this.view.setUint32(aU + 1, this.timeUnits(UU), !0), this.view.setUint16(aU + 5, pU, !0), this.length += VU
```

#### 1838. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31555-L31564` → after: `L32661-L32664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32661-L32664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32661-L32664) · [Before (L31555-L31564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31555-L31564)

```diff
-                         if (ID.test(DD)) {
-                           const mD = [],
-                             kD = /^\s*\d+\./.test(DD);
-                           for (; cD < ED.length && !nD(ED[cD]) && (ID.test(ED[cD]) || /^\s+\S/.test(ED[cD]));) mD.push(ED[cD]), cD++;
-                           aD.push({
-                             kind: "list",
-                             ordered: kD,
-                             items: yD(mD)
-                           });
-                           continue
+                         writeKey(UU, pU, aU, EU, cU) {
+                           this.reserve(bU);
+                           const XU = this.length;
+                           this.view.setUint8(XU, AU), this.view.setUint32(XU + 1, this.timeUnits(UU), !0), this.view.setUint8(XU + 5, pU), this.view.setUint8(XU + 6, (aU ? CU : 0) | (EU ? rU : 0) | (cU ? TU : 0)), this.length += bU
```

#### 1839. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31566-L31587` → after: `L32666-L32668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32666-L32668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32666-L32668) · [Before (L31566-L31587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31566-L31587)

```diff
-                         const CD = [];
-                         for (; cD < ED.length && !nD(ED[cD]) && !/^\s*```/.test(ED[cD]) && !/^#{1,6}\s/.test(ED[cD]) && !ED[cD].startsWith(">") && !ID.test(ED[cD]) && !uD.test(ED[cD]) && (!ED[cD].trim().startsWith("|") || 0 !== CD.length);) CD.push(ED[cD].trim()), cD++;
-                         0 === CD.length && (CD.push(ED[cD].trim()), cD++), aD.push({
-                           kind: "paragraph",
-                           text: CD.join(" ")
-                         })
-                       }
-                       return aD
-                     }
- 
-                     function CD(DD) {
-                       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-                       const aD = SD(DD);
-                       let cD = "";
-                       const mD = [],
-                         kD = [],
- ... (6 more removed lines; see GitHub link above)
+                         takeChunk(UU) {
+                           const pU = this.buffer.slice(0, this.length);
+                           return this.startChunk(UU), pU
```

#### 1840. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31589-L31591` → after: `L32670-L32671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32670-L32671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32670-L32671) · [Before (L31589-L31591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31589-L31591)

```diff
-                         if ("heading" === sD.kind && 1 === sD.level && !cD) {
-                           cD = sD.text;
-                           continue
+                         startChunk(UU) {
+                           this.baseEpochMs = UU, this.view.setUint32(0, cU, !0), this.view.setUint8(4, XU), this.view.setFloat64(5, UU, !0), this.length = HU
```

#### 1841. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31593-L31598` → after: `L32673-L32674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32673-L32674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32673-L32674) · [Before (L31593-L31598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31593-L31598)

```diff
-                         if ("heading" === sD.kind && sD.level <= ED) {
-                           kD.push({
-                             heading: sD,
-                             blocks: []
-                           });
-                           continue
+                         timeUnits(UU) {
+                           return Math.max(0, Math.round((UU - this.baseEpochMs) * WU))
```

#### 1842. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31600-L31607` → after: `L32676-L32679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32676-L32679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32676-L32679) · [Before (L31600-L31607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31600-L31607)

```diff
-                         const DD = kD.at(-1);
-                         DD ? DD.blocks.push(sD) : mD.push(sD)
-                       }
-                       const nD = DD => {
-                         for (;
-                           "rule" === (null === (ED = DD.at(-1)) || void 0 === ED ? void 0 : ED.kind);) {
-                           var ED;
-                           DD.pop()
+                         reserve(UU) {
+                           if (this.length + UU <= this.buffer.byteLength) return;
+                           const pU = new ArrayBuffer(2 * this.buffer.byteLength);
+                           new Uint8Array(pU).set(new Uint8Array(this.buffer, 0, this.length)), this.buffer = pU, this.view = new DataView(pU)
```

#### 1843. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31825-L31865` → after: `L32683-L32701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32683-L32701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32683-L32701) · [Before (L31825-L31865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31825-L31865)

```diff
-                     function tD(DD) {
-                       const ED = new DataView(DD),
-                         aD = DD.byteLength < vD ? 0 : ED.getUint8(4);
-                       if (aD < TD || aD > kD || ED.getUint32(0, !0) !== mD) throw new Error(`Not a version ${TD}-${kD} replay telemetry chunk`);
-                       const ND = ED.getFloat64(5, !0),
-                         GD = {
-                           baseEpochMs: ND,
-                           inputRecorded: aD >= 2,
-                           frames: [],
-                           states: [],
-                           events: [],
-                           actions: [],
-                           keys: []
-                         },
-                         tD = DD => ND + ED.getUint32(DD, !0) / MD;
-                       let KD = vD;
- ... (25 more removed lines; see GitHub link above)
+                       function PU(UU) {
+                         const pU = new DataView(UU),
+                           aU = UU.byteLength < HU ? 0 : pU.getUint8(4);
+                         if (aU < dU || aU > XU || pU.getUint32(0, !0) !== cU) throw new Error(`Not a version ${dU}-${XU} replay telemetry chunk`);
+                         const RU = pU.getFloat64(5, !0),
+                           FU = {
+                             baseEpochMs: RU,
+                             inputRecorded: aU >= 2,
+                             frames: [],
+                             states: [],
+                             events: [],
+                             actions: [],
+                             keys: []
+                           },
+                           PU = UU => RU + pU.getUint32(UU, !0) / WU;
+                         let IU = HU;
+ ... (3 more added lines; see GitHub link above)
```

#### 1844. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31867-L31875` → after: `L32703-L32721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32703-L32721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32703-L32721) · [Before (L31867-L31875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31867-L31875)

```diff
-                             event: null !== (QD = PD[ED.getUint8(KD + 5)]) && void 0 !== QD ? QD : "none"
-                           }), KD += FD
-                         } else if (DD === uD && GD.inputRecorded) GD.actions.push({
-                           atMs: tD(KD + 1),
-                           bits: ED.getUint16(KD + 5, !0)
-                         }), KD += jD;
-                         else {
-                           if (DD !== yD || !GD.inputRecorded) throw new Error(`Unknown replay telemetry record type ${DD} at byte ${KD}`);
-                           {
+                             cpuFrameMs: pU.getUint16(IU + 5, !0) / 100
+                           }), IU += nU;
+                           else if (UU === hU) {
+                             var ZU;
+                             const UU = pU.getUint16(IU + 16, !0),
+                               aU = pU.getUint8(IU + 18);
+                             FU.states.push({
+                               atMs: PU(IU + 1),
+                               backingWidth: pU.getUint16(IU + 5, !0),
+                               backingHeight: pU.getUint16(IU + 7, !0),
+                               cssWidth: pU.getUint16(IU + 9, !0),
+                               cssHeight: pU.getUint16(IU + 11, !0),
+                               devicePixelRatio: pU.getUint16(IU + 13, !0) / 100,
+                               renderer: null !== (ZU = qU[pU.getUint8(IU + 15)]) && void 0 !== ZU ? ZU : "unknown",
+                               pingMs: UU === fU ? null : UU,
+                               hidden: 1 === (1 & aU),
+ ... (3 more added lines; see GitHub link above)
```

#### 1845. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31877-L31878` → after: `L32723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32723) · [Before (L31877-L31878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31877-L31878)

```diff
-                             const DD = ED.getUint8(KD + 6);
-                             GD.keys.push({
+                             FU.events.push({
```

#### 1846. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31880-L31883` → after: `L32725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32725) · [Before (L31880-L31883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31880-L31883)

```diff
-                               code: null !== (rD = cD.b[ED.getUint8(KD + 5)]) && void 0 !== rD ? rD : cD.b[0],
-                               down: 0 !== (DD & eD),
-                               bound: 0 !== (DD & bD),
-                               inPlay: 0 !== (DD & WD)
+                               event: null !== (xU = lU[pU.getUint8(IU + 5)]) && void 0 !== xU ? xU : "none"
```

#### 1847. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31888-L31909` → after: `L32748-L32768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32748-L32768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32748-L32768) · [Before (L31888-L31909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31888-L31909)

```diff
-                       return GD
-                     }
-                   }, 10278: (DD, ED, aD) => {
-                     function cD(DD) {
-                       const ED = {};
-                       for (const [mD, kD] of Object.entries(DD.frequencies)) {
-                         const DD = Number(mD);
-                         for (const mD of Object.values(kD))
-                           for (const [kD, TD] of Object.entries(mD)) {
-                             var aD, cD;
-                             const mD = Number(kD),
-                               vD = null !== (aD = ED[DD]) && void 0 !== aD ? aD : ED[DD] = {},
-                               nD = (null !== (cD = vD[mD]) && void 0 !== cD ? cD : 0) + TD;
-                             vD[mD] = nD
-                           }
-                       }
- ... (6 more removed lines; see GitHub link above)
+                     }, 10348: (UU, pU, aU) => {
+                       function EU(UU) {
+                         const pU = {};
+                         for (const [cU, XU] of Object.entries(UU.frequencies)) {
+                           const UU = Number(cU);
+                           for (const cU of Object.values(XU))
+                             for (const [XU, dU] of Object.entries(cU)) {
+                               var aU, EU;
+                               const cU = Number(XU),
+                                 HU = null !== (aU = pU[UU]) && void 0 !== aU ? aU : pU[UU] = {},
+                                 sU = (null !== (EU = HU[cU]) && void 0 !== EU ? EU : 0) + dU;
+                               HU[cU] = sU
+                             }
+                         }
+                         return {
+                           minX: UU.min[0],
+ ... (5 more added lines; see GitHub link above)
```

#### 1848. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31911-L31948` → after: `L32770-L32804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32770-L32804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32770-L32804) · [Before (L31911-L31948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31911-L31948)

```diff
-                     }
-                     aD.d(ED, {
-                       C: () => yD,
-                       G: () => MD,
-                       J: () => nD,
-                       L: () => SD,
-                       P: () => PD,
-                       Q: () => jD,
-                       U: () => FD,
-                       X: () => bD,
-                       Y: () => cD,
-                       b: () => eD,
-                       d: () => TD,
-                       f: () => wD,
-                       g: () => KD,
-                       j: () => GD,
- ... (22 more removed lines; see GitHub link above)
+                       aU.d(pU, {
+                         A: () => nU,
+                         E: () => lU,
+                         F: () => VU,
+                         G: () => KU,
+                         I: () => rU,
+                         J: () => EU,
+                         d: () => CU,
+                         h: () => dU,
+                         i: () => fU,
+                         j: () => IU,
+                         k: () => FU,
+                         m: () => bU,
+                         o: () => HU,
+                         r: () => ZU,
+                         t: () => qU,
+ ... (19 more added lines; see GitHub link above)
```

#### 1849. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31950-L31954` → after: `L32806-L32813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32806-L32813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32806-L32813) · [Before (L31950-L31954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31950-L31954)

```diff
-                           var uD;
-                           const kD = DD[mD * aD + cD];
-                           TD[cD] = Math.min(TD[cD], kD), vD[cD] = Math.max(vD[cD], kD), nD[cD].set(kD, (null !== (uD = nD[cD].get(kD)) && void 0 !== uD ? uD : 0) + ED[mD]);
-                           const ID = sD[cD].get(kD);
-                           void 0 === ID ? sD[cD].set(kD, [mD]) : ID.push(mD)
+                           DU += pU[cU];
+                           for (let EU = 0; EU < aU; EU++) {
+                             var vU;
+                             const XU = UU[cU * aU + EU];
+                             dU[EU] = Math.min(dU[EU], XU), HU[EU] = Math.max(HU[EU], XU), sU[EU].set(XU, (null !== (vU = sU[EU].get(XU)) && void 0 !== vU ? vU : 0) + pU[cU]);
+                             const DU = hU[EU].get(XU);
+                             void 0 === DU ? hU[EU].set(XU, [cU]) : DU.push(cU)
+                           }
```

#### 1850. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31956-L31984` → after: `L32815-L32843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32815-L32843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32815-L32843) · [Before (L31956-L31984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31956-L31984)

```diff
-                       }
-                       const yD = new Uint8Array(kD);
-                       let SD = ID;
-                       for (;;) {
-                         let mD = null;
-                         for (let DD = 0; DD < aD; DD++)
-                           if (TD[DD] !== vD[DD])
-                             for (const ED of [!0, !1]) {
-                               var CD;
-                               const aD = null !== (CD = nD[DD].get(ED ? TD[DD] : vD[DD])) && void 0 !== CD ? CD : 0,
-                                 cD = null !== mD && vD[DD] - TD[DD] > vD[mD.axis] - TD[mD.axis];
-                               (null === mD || aD < mD.count || aD === mD.count && cD) && (mD = {
-                                 axis: DD,
-                                 isLow: ED,
-                                 count: aD
-                               })
- ... (13 more removed lines; see GitHub link above)
+                         const AU = new Uint8Array(XU);
+                         let nU = DU;
+                         for (;;) {
+                           let cU = null;
+                           for (let UU = 0; UU < aU; UU++)
+                             if (dU[UU] !== HU[UU])
+                               for (const pU of [!0, !1]) {
+                                 var MU;
+                                 const aU = null !== (MU = sU[UU].get(pU ? dU[UU] : HU[UU])) && void 0 !== MU ? MU : 0,
+                                   EU = null !== cU && HU[UU] - dU[UU] > HU[cU.axis] - dU[cU.axis];
+                                 (null === cU || aU < cU.count || aU === cU.count && EU) && (cU = {
+                                   axis: UU,
+                                   isLow: pU,
+                                   count: aU
+                                 })
+                               }
+ ... (13 more added lines; see GitHub link above)
```

#### 1851. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31990-L31992` → after: `L32872-L32886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32872-L32886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32872-L32886) · [Before (L31990-L31992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31990-L31992)

```diff
-                       return {
-                         min: TD,
-                         max: vD
+ 
+                       function HU(UU) {
+                         const pU = [],
+                           aU = [];
+                         for (const [cU, XU] of Object.entries(UU.frequencies))
+                           for (const [UU, EU] of Object.entries(XU))
+                             for (const [XU, dU] of Object.entries(EU)) dU > 0 && (pU.push(Number(cU), Number(UU), Number(XU)), aU.push(dU));
+                         const EU = XU(pU, aU, 3);
+                         return null === EU ? {
+                           min: UU.min,
+                           max: UU.max
+                         } : {
+                           min: EU.min,
+                           max: EU.max
+                         }
```

#### 1852. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L31996-L32011` → after: `L32889-L32892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32889-L32892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32889-L32892) · [Before (L31996-L32011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L31996-L32011)

```diff
-                     function TD(DD) {
-                       const ED = [],
-                         aD = [];
-                       for (const [mD, kD] of Object.entries(DD.values))
-                         for (const [DD, cD] of Object.entries(kD)) cD > 0 && (ED.push(Number(mD), Number(DD)), aD.push(cD));
-                       const cD = kD(ED, aD, 2);
-                       return null === cD ? {
-                         minX: DD.minX,
-                         maxX: DD.maxX,
-                         minZ: DD.minZ,
-                         maxZ: DD.maxZ
-                       } : {
-                         minX: cD.min[0],
-                         maxX: cD.max[0],
-                         minZ: cD.min[1],
-                         maxZ: cD.max[1]
+                       function sU(UU) {
+                         const pU = Math.pow(10, Math.floor(Math.log10(Math.max(1, UU)))),
+                           aU = [1, 2, 5, 10].find((aU => aU * pU >= UU));
+                         return Math.max(1, aU * pU)
```

#### 1853. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32013` → after: `L32894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32894) · [Before (L32013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32013)

```diff
-                     }
+                       const hU = .05;
```

#### 1854. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32015-L32027` → after: `L32896-L32899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32896-L32899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32896-L32899) · [Before (L32015-L32027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32015-L32027)

```diff
-                     function vD(DD) {
-                       const ED = [],
-                         aD = [];
-                       for (const [mD, kD] of Object.entries(DD.frequencies))
-                         for (const [DD, cD] of Object.entries(kD))
-                           for (const [kD, TD] of Object.entries(cD)) TD > 0 && (ED.push(Number(mD), Number(DD), Number(kD)), aD.push(TD));
-                       const cD = kD(ED, aD, 3);
-                       return null === cD ? {
-                         min: DD.min,
-                         max: DD.max
-                       } : {
-                         min: cD.min,
-                         max: cD.max
+                       function DU(UU, pU) {
+                         const aU = UU.length - pU,
+                           EU = pU + Math.floor(aU / 2);
+                         return aU % 2 === 1 ? UU[EU] : (UU[EU - 1] + UU[EU]) / 2
```

#### 1855. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32031-L32036` → after: `L32902-L32910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32902-L32910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32902-L32910) · [Before (L32031-L32036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32031-L32036)

```diff
-                     function nD(DD) {
-                       const ED = Math.pow(10, Math.floor(Math.log10(Math.max(1, DD)))),
-                         aD = [1, 2, 5, 10].find((aD => aD * ED >= DD));
-                       return Math.max(1, aD * ED)
-                     }
-                     const sD = .05;
+                       function vU(UU, pU) {
+                         let aU = 0,
+                           EU = UU.length;
+                         for (; aU < EU;) {
+                           const cU = aU + EU >> 1;
+                           UU[cU] < pU ? aU = cU + 1 : EU = cU
+                         }
+                         return aU
+                       }
```

#### 1856. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32038-L32042` → after: `L32912-L32932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32912-L32932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32912-L32932) · [Before (L32038-L32042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32038-L32042)

```diff
-                     function ID(DD, ED) {
-                       const aD = DD.length - ED,
-                         cD = ED + Math.floor(aD / 2);
-                       return aD % 2 === 1 ? DD[cD] : (DD[cD - 1] + DD[cD]) / 2
-                     }
+                       function AU(UU) {
+                         const pU = Float64Array.from(UU).filter((UU => UU > 0));
+                         if (0 === pU.length) return {
+                           max: 0,
+                           median: 0,
+                           hiddenBelow: 0
+                         };
+                         pU.sort();
+                         let aU = 0,
+                           EU = DU(pU, aU);
+                         for (;;) {
+                           const UU = vU(pU, EU * hU);
+                           if (UU === aU) break;
+                           aU = UU, EU = DU(pU, aU)
+                         }
+                         return {
+ ... (5 more added lines; see GitHub link above)
```

#### 1857. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32044-L32049` → after: `L32934-L32935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32934-L32935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32934-L32935) · [Before (L32044-L32049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32044-L32049)

```diff
-                     function uD(DD, ED) {
-                       let aD = 0,
-                         cD = DD.length;
-                       for (; aD < cD;) {
-                         const mD = aD + cD >> 1;
-                         DD[mD] < ED ? aD = mD + 1 : cD = mD
+                       function nU(UU, pU) {
+                         return pU.max <= 0 || UU <= 0 ? 0 : Math.sqrt(Math.min(1, UU / pU.max))
```

#### 1858. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32051-L32052` → after: `L32937-L32945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32937-L32945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32937-L32945) · [Before (L32051-L32052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32051-L32052)

```diff
-                       return aD
-                     }
+                       const MU = [
+                           [60, 15, 100],
+                           [130, 30, 160],
+                           [215, 45, 100],
+                           [250, 130, 25],
+                           [255, 215, 0]
+                         ],
+                         KU = [200, 228, 248],
+                         VU = `rgb(${KU.join(", ")})`;
```

#### 1859. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32054-L32072` → after: `L32947-L32953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32947-L32953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32947-L32953) · [Before (L32054-L32072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32054-L32072)

```diff
-                     function yD(DD) {
-                       const ED = Float64Array.from(DD).filter((DD => DD > 0));
-                       if (0 === ED.length) return {
-                         max: 0,
-                         median: 0,
-                         hiddenBelow: 0
-                       };
-                       ED.sort();
-                       let aD = 0,
-                         cD = ID(ED, aD);
-                       for (;;) {
-                         const DD = uD(ED, cD * sD);
-                         if (DD === aD) break;
-                         aD = DD, cD = ID(ED, aD)
-                       }
-                       return {
- ... (3 more removed lines; see GitHub link above)
+                       function bU(UU) {
+                         const pU = Math.max(0, Math.min(1, UU)) * (MU.length - 1),
+                           aU = Math.min(MU.length - 2, Math.floor(pU)),
+                           EU = pU - aU,
+                           cU = MU[aU],
+                           XU = MU[aU + 1];
+                         return [0, 1, 2].map((UU => Math.round(cU[UU] + (XU[UU] - cU[UU]) * EU)))
```

#### 1860. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32074` → after: `L32955-L32957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32955-L32957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32955-L32957) · [Before (L32074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32074)

```diff
-                     }
+                       const CU = .2,
+                         rU = .5,
+                         TU = .03;
```

#### 1861. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32076-L32099` → after: `L32959-L32961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32959-L32961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32959-L32961) · [Before (L32076-L32099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32076-L32099)

```diff
-                     function SD(DD, ED) {
-                       return ED.max <= 0 || DD <= 0 ? 0 : Math.sqrt(Math.min(1, DD / ED.max))
-                     }
-                     const CD = [
-                         [60, 15, 100],
-                         [130, 30, 160],
-                         [215, 45, 100],
-                         [250, 130, 25],
-                         [255, 215, 0]
-                       ],
-                       FD = [200, 228, 248],
-                       jD = `rgb(${FD.join(", ")})`;
- 
-                     function VD(DD) {
-                       const ED = Math.max(0, Math.min(1, DD)) * (CD.length - 1),
-                         aD = Math.min(CD.length - 2, Math.floor(ED)),
- ... (8 more removed lines; see GitHub link above)
+                       function fU(UU) {
+                         return Object.values(UU.values).flatMap((UU => Object.values(UU)))
+                       }
```

#### 1862. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32101-L32103` → after: `L32963-L33022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R32963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L32963-L33022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L32963-L33022) · [Before (L32101-L32103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32101-L32103)

```diff
-                     function wD(DD) {
-                       return Object.values(DD.values).flatMap((DD => Object.values(DD)))
-                     }
+                       function WU(UU) {
+                         return Object.values(UU.frequencies).flatMap((UU => Object.values(UU).flatMap((UU => Object.values(UU)))))
+                       }
+ 
+                       function qU(UU, pU, aU) {
+                         if (UU <= 0 || UU < pU.hiddenBelow) return 0;
+                         if (aU <= 0) return 1;
+                         const EU = Math.min(1, nU(UU, pU) / aU),
+                           cU = EU * EU;
+                         return cU < TU ? 0 : cU
+                       }
+                       const lU = [62, 82, 106],
+                         RU = [.16, .55];
+ 
+                       function FU(UU, pU) {
+                         if (UU <= 0 || UU < pU.hiddenBelow) return 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 1863. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32105-L32107` → after: `L33024-L33026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33024-L33026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33024-L33026) · [Before (L32105-L32107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32105-L32107)

```diff
-                     function MD(DD) {
-                       return Object.values(DD.frequencies).flatMap((DD => Object.values(DD).flatMap((DD => Object.values(DD)))))
-                     }
+                       function XU(UU, pU) {
+                         return null === UU || null === pU || 0 === pU ? null : UU / pU
+                       }
```

#### 1864. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32109-L32117` → after: `L33028-L33044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33028-L33044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33028-L33044) · [Before (L32109-L32117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32109-L32117)

```diff
-                     function AD(DD, ED, aD) {
-                       if (DD <= 0 || DD < ED.hiddenBelow) return 0;
-                       if (aD <= 0) return 1;
-                       const cD = Math.min(1, SD(DD, ED) / aD),
-                         mD = cD * cD;
-                       return mD < WD ? 0 : mD
-                     }
-                     const PD = [62, 82, 106],
-                       ND = [.16, .55];
+                       function dU(UU) {
+                         const pU = UU.plays.data.length,
+                           aU = Date.parse(`${UU.endDay}T00:00:00Z`);
+                         return UU.plays.data.map(((EU, dU) => {
+                           const HU = UU.totalDurationMs.data[dU],
+                             sU = UU.playtimeSamples.data[dU];
+                           return {
+                             dateMs: aU - (pU - 1 - dU) * cU,
+                             plays: EU,
+                             uniquePlayers: UU.uniquePlayers.data[dU],
+                             avgSessionMs: XU(HU, sU),
+                             totalDurationMs: HU,
+                             playtimeSamples: sU,
+                             sessionsPerPlayer: UU.sessionsPerPlayer.data[dU]
+                           }
+                         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 1865. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32119-L32136` → after: `L33046-L33048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33046-L33048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33046-L33048) · [Before (L32119-L32136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32119-L32136)

```diff
-                     function GD(DD, ED) {
-                       if (DD <= 0 || DD < ED.hiddenBelow) return 0;
-                       const [aD, cD] = ND;
-                       return aD + (cD - aD) * SD(DD, ED)
-                     }
-                     const tD = 5;
- 
-                     function KD() {
-                       const [DD, ED] = ND;
-                       return `linear-gradient(to right, ${Array.from({length:tD},((aD,cD)=>{var mD;return`
-                       rgb($ {
-                         (mD = DD + (ED - DD) * cD / (tD - 1), [0, 1, 2].map((DD => Math.round(FD[DD] + (PD[DD] - FD[DD]) * mD)))).join(", ")
-                       }) $ {
-                         cD / tD * 100
-                       } % $ {
-                         (cD + 1) / tD * 100
- ... (2 more removed lines; see GitHub link above)
+                       function HU(UU, pU) {
+                         return UU.slice(Math.max(0, UU.length - pU))
+                       }
```

#### 1866. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32138-L32168` → after: `L33050-L33055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33050-L33055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33050-L33055) · [Before (L32138-L32168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32138-L32168)

```diff
-                     function HD() {
-                       return `linear-gradient(to right, ${CD.map(((DD,ED)=>`rgb(${DD[0]}, ${DD[1]}, ${DD[2]}) ${ED/(CD.length-1)*100}%`)).join(", ")})`
-                     }
-                   }, 8857: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       A: () => KD,
-                       E: () => WD,
-                       I: () => rD,
-                       M: () => jD,
-                       O: () => FD,
-                       Q: () => vD,
-                       S: () => QD,
-                       W: () => ID,
-                       _: () => nD,
-                       cb: () => wD,
-                       d: () => sD,
- ... (15 more removed lines; see GitHub link above)
+                       function sU(UU, pU) {
+                         return UU.map((UU => ({
+                           dateMs: UU.dateMs,
+                           value: UU[pU]
+                         })))
+                       }
```

#### 1867. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32170-L32186` → after: `L33057-L33063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33057-L33063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33057-L33063) · [Before (L32170-L32186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32170-L32186)

```diff
-                     function TD(DD) {
-                       const ED = DD.plays.data.length,
-                         aD = Date.parse(`${DD.endDay}T00:00:00Z`);
-                       return DD.plays.data.map(((cD, TD) => {
-                         const vD = DD.totalDurationMs.data[TD],
-                           nD = DD.playtimeSamples.data[TD];
-                         return {
-                           dateMs: aD - (ED - 1 - TD) * mD,
-                           plays: cD,
-                           uniquePlayers: DD.uniquePlayers.data[TD],
-                           avgSessionMs: kD(vD, nD),
-                           totalDurationMs: vD,
-                           playtimeSamples: nD,
-                           sessionsPerPlayer: DD.sessionsPerPlayer.data[TD]
-                         }
-                       }))
- ... (1 more removed lines; see GitHub link above)
+                       function hU(UU, pU) {
+                         const aU = pU.bucketMinutes * EU,
+                           cU = pU.ccuEndBucketMs - (UU - 1) * aU;
+                         return Array.from({
+                           length: UU
+                         }, ((UU, pU) => cU + pU * aU))
+                       }
```

#### 1868. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32188-L32190` → after: `L33065-L33075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33065-L33075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33065-L33075) · [Before (L32188-L32190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32188-L32190)

```diff
-                     function vD(DD, ED) {
-                       return DD.slice(Math.max(0, DD.length - ED))
-                     }
+                       function DU(UU, pU) {
+                         const aU = hU(UU.data.length, pU);
+                         return UU.data.map(((UU, pU) => ({
+                           dateMs: aU[pU],
+                           value: UU
+                         })))
+                       }
+                       const vU = 7,
+                         AU = 12,
+                         nU = 48,
+                         MU = 8;
```

#### 1869. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32192-L32197` → after: `L33077-L33091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33077-L33091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33077-L33091) · [Before (L32192-L32197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32192-L32197)

```diff
-                     function nD(DD, ED) {
-                       return DD.map((DD => ({
-                         dateMs: DD.dateMs,
-                         value: DD[ED]
-                       })))
-                     }
+                       function KU(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                         const EU = UU.reduce(((UU, pU) => {
+                           var aU, EU, cU, XU;
+                           const dU = Math.max(null !== (aU = pU.value) && void 0 !== aU ? aU : 0, null !== (EU = pU.comparisonValue) && void 0 !== EU ? EU : 0, null !== (cU = null === (XU = pU.comparisonBand) || void 0 === XU ? void 0 : XU[1]) && void 0 !== cU ? cU : 0);
+                           return Math.max(UU, dU)
+                         }), 0);
+                         let cU = 0;
+                         for (let XU = 0; XU <= MU; XU++) {
+                           const UU = 1.1 * EU * XU / MU,
+                             dU = aU ? UU : Math.round(UU);
+                           cU = Math.max(cU, pU(dU).length)
+                         }
+                         return bU(cU)
+                       }
```

#### 1870. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32199-L32205` → after: `L33093-L33095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33093-L33095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33093-L33095) · [Before (L32199-L32205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32199-L32205)

```diff
-                     function sD(DD, ED) {
-                       const aD = ED.bucketMinutes * cD,
-                         mD = ED.ccuEndBucketMs - (DD - 1) * aD;
-                       return Array.from({
-                         length: DD
-                       }, ((DD, ED) => mD + ED * aD))
-                     }
+                       function VU(UU, pU) {
+                         return bU(Math.max(0, ...UU.map((UU => pU(UU).length))))
+                       }
```

#### 1871. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32207-L32233` → after: `L33097-L33101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33097-L33101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33097-L33101) · [Before (L32207-L32233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32207-L32233)

```diff
-                     function ID(DD, ED) {
-                       const aD = sD(DD.data.length, ED);
-                       return DD.data.map(((DD, ED) => ({
-                         dateMs: aD[ED],
-                         value: DD
-                       })))
-                     }
-                     const uD = 7,
-                       yD = 12,
-                       SD = 48,
-                       CD = 8;
- 
-                     function FD(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-                       const cD = DD.reduce(((DD, ED) => {
-                         var aD, cD, mD, kD;
- ... (11 more removed lines; see GitHub link above)
+                       function bU(UU) {
+                         return Math.max(nU, Math.ceil(UU * vU) + AU)
+                       }
+                       const CU = [1, 2, 5],
+                         rU = 6;
```

#### 1872. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32235-L32237` → after: `L33103-L33126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33103-L33126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33103-L33126) · [Before (L32235-L32237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32235-L32237)

```diff
-                     function jD(DD, ED) {
-                       return VD(Math.max(0, ...DD.map((DD => ED(DD).length))))
-                     }
+                       function TU(UU, pU) {
+                         if (!(UU > 0)) return;
+                         const aU = 10 ** Math.floor(Math.log10(UU / rU)),
+                           EU = pU ? aU : Math.max(1, aU);
+                         let cU;
+                         for (const HU of [EU, 10 * EU])
+                           for (const aU of CU) {
+                             const EU = aU * HU;
+                             if (!pU && !Number.isInteger(EU)) continue;
+                             const XU = Math.ceil(UU / EU - 1e-9);
+                             XU > rU || (void 0 === cU || XU * EU < cU.intervals * cU.step) && (cU = {
+                               step: EU,
+                               intervals: XU
+                             })
+                           }
+                         if (void 0 === cU) return;
+ ... (8 more added lines; see GitHub link above)
```

#### 1873. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32239-L32258` → after: `L33128-L33143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33128-L33143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33128-L33143) · [Before (L32239-L32258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32239-L32258)

```diff
-                     function VD(DD) {
-                       return Math.max(SD, Math.ceil(DD * uD) + yD)
-                     }
-                     const eD = [1, 2, 5],
-                       bD = 6;
- 
-                     function WD(DD, ED) {
-                       if (!(DD > 0)) return;
-                       const aD = 10 ** Math.floor(Math.log10(DD / bD)),
-                         cD = ED ? aD : Math.max(1, aD);
-                       let mD;
-                       for (const vD of [cD, 10 * cD])
-                         for (const aD of eD) {
-                           const cD = aD * vD;
-                           if (!ED && !Number.isInteger(cD)) continue;
-                           const kD = Math.ceil(DD / cD - 1e-9);
- ... (4 more removed lines; see GitHub link above)
+                       function fU(UU, pU) {
+                         const aU = UU.reduce(((UU, pU) => UU + pU), 0);
+                         if (0 === aU) return null;
+                         let EU = aU;
+                         const cU = UU.map(((UU, pU) => {
+                           const cU = {
+                             minute: pU,
+                             percent: EU / aU * 100,
+                             sessions: EU
+                           };
+                           return EU -= UU, cU
+                         }));
+                         return {
+                           totalSessions: aU,
+                           maxBucketMinute: pU,
+                           points: cU
```

#### 1874. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32287-L32289` → after: `L33146-L33147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33146-L33147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33146-L33147) · [Before (L32287-L32289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32287-L32289)

```diff
-                     }
-                     const MD = 2,
-                       AD = 10;
+                       const WU = 2,
+                         qU = 10;
```

#### 1875. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32291-L32294` → after: `L33149-L33152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33149-L33152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33149-L33152) · [Before (L32291-L32294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32291-L32294)

```diff
-                     function PD(DD, ED) {
-                       var aD, cD;
-                       return null !== (aD = null === (cD = DD[ED]) || void 0 === cD ? void 0 : cD.percent) && void 0 !== aD ? aD : null
-                     }
+                       function lU(UU, pU) {
+                         var aU, EU;
+                         return null !== (aU = null === (EU = UU[pU]) || void 0 === EU ? void 0 : EU.percent) && void 0 !== aU ? aU : null
+                       }
```

#### 1876. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32296-L32301` → after: `L33154-L33160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33154-L33160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33154-L33160) · [Before (L32296-L32301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32296-L32301)

```diff
-                     function ND(DD) {
-                       const ED = DD.points.findIndex((DD => DD.percent <= 50));
-                       return {
-                         percentStayedSessions: PD(DD.points, MD),
-                         percentLongSessions: PD(DD.points, AD),
-                         medianMinute: -1 === ED ? DD.maxBucketMinute : ED
+                       function RU(UU) {
+                         const pU = UU.points.findIndex((UU => UU.percent <= 50));
+                         return {
+                           percentStayedSessions: lU(UU.points, WU),
+                           percentLongSessions: lU(UU.points, qU),
+                           medianMinute: -1 === pU ? UU.maxBucketMinute : pU
+                         }
```

#### 1877. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32305-L32307` → after: `L33163-L33165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33163-L33165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33163-L33165) · [Before (L32305-L32307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32305-L32307)

```diff
-                     function GD(DD) {
-                       return `${Math.round(DD)}%`
-                     }
+                       function FU(UU) {
+                         return `${Math.round(UU)}%`
+                       }
```

#### 1878. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32309-L32311` → after: `L33167-L33169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33167-L33169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33167-L33169) · [Before (L32309-L32311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32309-L32311)

```diff
-                     function tD(DD) {
-                       return `${DD.toFixed(1)}%`
-                     }
+                       function PU(UU) {
+                         return `${UU.toFixed(1)}%`
+                       }
```

#### 1879. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32313-L32315` → after: `L33171-L33173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33171-L33173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33171-L33173) · [Before (L32313-L32315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32313-L32315)

```diff
-                     function KD(DD, ED) {
-                       return DD >= ED ? `${DD}m+` : `${DD}m`
-                     }
+                       function IU(UU, pU) {
+                         return UU >= pU ? `${UU}m+` : `${UU}m`
+                       }
```

#### 1880. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32317-L32319` → after: `L33175-L33177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33175-L33177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33175-L33177) · [Before (L32317-L32319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32317-L32319)

```diff
-                     function HD(DD) {
-                       return Math.round(DD).toLocaleString("en-US")
-                     }
+                       function ZU(UU) {
+                         return Math.round(UU).toLocaleString("en-US")
+                       }
```

#### 1881. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32321-L32325` → after: `L33179-L33184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33179-L33184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33179-L33184) · [Before (L32321-L32325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32321-L32325)

```diff
-                     function QD(DD) {
-                       return {
-                         avgDailyPlays: 0 === DD.activeDays ? null : DD.plays / DD.activeDays,
-                         avgSessionMs: kD(DD.totalDurationMs, DD.playtimeSamples),
-                         sessionsPerPlayer: 0 === DD.uniquePlayers ? null : DD.plays / DD.uniquePlayers
+                       function xU(UU) {
+                         return {
+                           avgDailyPlays: 0 === UU.activeDays ? null : UU.plays / UU.activeDays,
+                           avgSessionMs: XU(UU.totalDurationMs, UU.playtimeSamples),
+                           sessionsPerPlayer: 0 === UU.uniquePlayers ? null : UU.plays / UU.uniquePlayers
+                         }
```

#### 1882. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32329-L32337` → after: `L33187-L33196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33187-L33196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33187-L33196) · [Before (L32329-L32337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32329-L32337)

```diff
-                     function rD(DD, ED) {
-                       if (null === DD || null === ED || 0 === ED) return null;
-                       const aD = Math.round((DD - ED) / ED * 100);
-                       return 0 === aD ? {
-                         direction: "unchanged",
-                         percent: 0
-                       } : {
-                         direction: aD > 0 ? "up" : "down",
-                         percent: Math.abs(aD)
+                       function zU(UU, pU) {
+                         if (null === UU || null === pU || 0 === pU) return null;
+                         const aU = Math.round((UU - pU) / pU * 100);
+                         return 0 === aU ? {
+                           direction: "unchanged",
+                           percent: 0
+                         } : {
+                           direction: aU > 0 ? "up" : "down",
+                           percent: Math.abs(aU)
+                         }
```

#### 1883. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32341-L32358` → after: `L33199-L33216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33199-L33216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33199-L33216) · [Before (L32341-L32358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32341-L32358)

```diff
-                     function qD(DD) {
-                       const ED = Math.round(DD / 1e3);
-                       if (ED < 60) return `${ED}s`;
-                       const aD = Math.floor(ED / 60);
-                       if (aD < 60) return `${aD}m ${ED%60}s`;
-                       return `${Math.floor(aD/60)}h ${aD%60}m`
-                     }
-                   }, 10358: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       b: () => kD
-                     });
-                     const cD = Array.from({
-                       length: 256
-                     }, ((DD, ED) => {
-                       let aD = ED;
-                       for (let cD = 0; cD < 8; cD++) aD = 1 & aD ? 3988292384 ^ aD >>> 1 : aD >>> 1;
- ... (2 more removed lines; see GitHub link above)
+                       function BU(UU) {
+                         const pU = Math.round(UU / 1e3);
+                         if (pU < 60) return `${pU}s`;
+                         const aU = Math.floor(pU / 60);
+                         if (aU < 60) return `${aU}m ${pU%60}s`;
+                         return `${Math.floor(aU/60)}h ${aU%60}m`
+                       }
+                     }, 10447: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         c: () => XU
+                       });
+                       const EU = Array.from({
+                         length: 256
+                       }, ((UU, pU) => {
+                         let aU = pU;
+                         for (let EU = 0; EU < 8; EU++) aU = 1 & aU ? 3988292384 ^ aU >>> 1 : aU >>> 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 1884. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32360-L32364` → after: `L33218-L33222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33218-L33222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33218-L33222) · [Before (L32360-L32364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32360-L32364)

```diff
-                     function mD(DD) {
-                       let ED = 4294967295;
-                       for (const aD of DD) ED = cD[255 & (ED ^ aD)] ^ ED >>> 8;
-                       return (4294967295 ^ ED) >>> 0
-                     }
+                       function cU(UU) {
+                         let pU = 4294967295;
+                         for (const aU of UU) pU = EU[255 & (pU ^ aU)] ^ pU >>> 8;
+                         return (4294967295 ^ pU) >>> 0
+                       }
```

#### 1885. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32366-L32368` → after: `L33224-L33286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33224-L33286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33224-L33286) · [Before (L32366-L32368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32366-L32368)

```diff
-                     function kD(DD) {
-                       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-                       const aD = new TextEncoder,
+                       function XU(UU) {
+                         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+                         const aU = new TextEncoder,
+                           EU = {
+                             time: (XU = pU).getHours() << 11 | XU.getMinutes() << 5 | Math.floor(XU.getSeconds() / 2),
+                             date: Math.max(1980, XU.getFullYear()) - 1980 << 9 | XU.getMonth() + 1 << 5 | XU.getDate()
+                           };
+                         var XU;
+                         const dU = [],
+                           HU = [];
+                         let sU = 0;
+                         for (const nU of UU) {
+                           const UU = aU.encode(nU.name),
+                             pU = aU.encode(nU.text),
+                             XU = cU(pU),
+                             hU = new DataView(new ArrayBuffer(30));
+ ... (47 more added lines; see GitHub link above)
```

#### 1886. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32370-L32371` → after: `L33288-L33294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33288-L33294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33288-L33294) · [Before (L32370-L32371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32370-L32371)

```diff
-                           time: (kD = ED).getHours() << 11 | kD.getMinutes() << 5 | Math.floor(kD.getSeconds() / 2),
-                           date: Math.max(1980, kD.getFullYear()) - 1980 << 9 | kD.getMonth() + 1 << 5 | kD.getDate()
+                           defaultGamemode: "survival",
+                           mapType: "default",
+                           plugins: {
+                             dayNight: !0,
+                             fallDamage: !1,
+                             survivalGuns: !1
+                           }
```

#### 1887. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32439-L32441` → after: `L33297-L33299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33297-L33299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33297-L33299) · [Before (L32439-L32441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32439-L32441)

```diff
-                     function CD(DD) {
-                       return ID.includes(DD)
-                     }
+                       function MU(UU) {
+                         return DU.includes(UU)
+                       }
```

#### 1888. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32443-L32470` → after: `L33301-L33324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33301-L33324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33301-L33324) · [Before (L32443-L32470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32443-L32470)

```diff
-                     function FD(DD) {
-                       return uD.includes(DD)
-                     }
-                     const jD = ["global", "perLobby", "none"]
-                   }, 10282: () => {}, 10416: () => {}, 10323: () => {}, 10236: DD => {
-                     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSu … [truncated]
-                   }, 10243: DD => {
-                     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAw … [truncated]
-                   }, 10250: DD => {
-                     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2Pj … [truncated]
-                   }, 8818: (DD, ED, aD) => {
-                     aD.d(ED, {
-                       B: () => ID,
-                       D: () => yD,
-                       d: () => vD,
-                       f: () => TD,
- ... (12 more removed lines; see GitHub link above)
+                       function KU(UU) {
+                         return vU.includes(UU)
+                       }
+                       const VU = ["global", "perLobby", "none"]
+                     }, 10354: () => {}, 10504: () => {}, 10415: () => {}, 10318: UU => {
+                       UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTk … [truncated]
+                     }, 10325: UU => {
+                       UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMj … [truncated]
+                     }, 10330: UU => {
+                       UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2 … [truncated]
+                     }, 8907: (UU, pU, aU) => {
+                       aU.d(pU, {
+                         B: () => nU,
+                         d: () => HU,
+                         e: () => dU,
+                         i: () => EU,
+ ... (8 more added lines; see GitHub link above)
```

#### 1889. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32472-L32477` → after: `L33326-L33328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33326-L33328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33326-L33328) · [Before (L32472-L32477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32472-L32477)

```diff
-                     function kD(DD) {
-                       return [...DD.features]
-                     }
-                     const TD = 262144,
-                       vD = 256,
-                       nD = 256;
+                       function cU(UU) {
+                         return UU === EU
+                       }
```

#### 1890. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32479-L32487` → after: `L33330-L33331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33330-L33331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33330-L33331) · [Before (L32479-L32487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32479-L32487)

```diff
-                     function sD(DD) {
-                       if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return "The pack has no files.";
-                       const ED = [];
-                       for (const [aD, cD] of Object.entries(DD)) {
-                         if ("string" !== typeof cD) return `${aD} isn't text.`;
-                         ED.push({
-                           path: aD,
-                           source: cD
-                         })
+                       function XU(UU) {
+                         return [...UU.features]
```

#### 1891. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32489-L32501` → after: `L33333-L33342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33333-L33342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33333-L33342) · [Before (L32489-L32501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32489-L32501)

```diff
-                       return ED.sort(((DD, ED) => uD(DD.path, ED.path))),
-                         function(DD) {
-                           if (0 === DD.length) return "The pack has no .wgsl files.";
-                           if (DD.length > vD) return `The pack has more than ${vD} .wgsl files.`;
-                           const ED = new Set;
-                           for (const {
-                               path: aD
-                             }
-                             of DD) {
-                             const DD = SD(aD);
-                             if (null !== DD) return DD;
-                             if (ED.has(aD)) return `The pack has two files at ${aD}.`;
-                             ED.add(aD)
+                       const dU = 262144,
+                         HU = 256,
+                         sU = 256;
+ 
+                       function hU(UU) {
+                         if (0 === UU.length) return "The pack has no .wgsl files.";
+                         if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
+                         const pU = new Set;
+                         for (const {
+                             path: aU
```

#### 1892. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32503-L32505` → after: `L33344-L33351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33344-L33351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33344-L33351) · [Before (L32503-L32505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32503-L32505)

```diff
-                           return yD(DD) > TD ? `The pack's .wgsl files are over ${TD/1024} KB in total.` : null
-                         }(ED) ?? ED
-                     }
+                           of UU) {
+                           const UU = MU(aU);
+                           if (null !== UU) return UU;
+                           if (pU.has(aU)) return `The pack has two files at ${aU}.`;
+                           pU.add(aU)
+                         }
+                         return nU(UU) > dU ? `The pack's .wgsl files are over ${dU/1024} KB in total.` : null
+                       }
```

#### 1893. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32507-L32511` → after: `L33353-L33364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33353-L33364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33353-L33364) · [Before (L32507-L32511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32507-L32511)

```diff
-                     function ID(DD) {
-                       const ED = {};
-                       for (const aD of DD) ED[aD.path] = aD.source;
-                       return ED
-                     }
+                       function DU(UU) {
+                         if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return "The pack has no files.";
+                         const pU = [];
+                         for (const [aU, EU] of Object.entries(UU)) {
+                           if ("string" !== typeof EU) return `${aU} isn't text.`;
+                           pU.push({
+                             path: aU,
+                             source: EU
+                           })
+                         }
+                         return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
+                       }
```

#### 1894. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32513-L32515` → after: `L33366-L33370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33366-L33370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33366-L33370) · [Before (L32513-L32515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32513-L32515)

```diff
-                     function uD(DD, ED) {
-                       return DD < ED ? -1 : DD > ED ? 1 : 0
-                     }
+                       function vU(UU) {
+                         const pU = {};
+                         for (const aU of UU) pU[aU.path] = aU.source;
+                         return pU
+                       }
```

#### 1895. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32517-L32525` → after: `L33372-L33374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33372-L33374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33372-L33374) · [Before (L32517-L32525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32517-L32525)

```diff
-                     function yD(DD) {
-                       const ED = new TextEncoder;
-                       let aD = 0;
-                       for (const {
-                           source: cD
-                         }
-                         of DD) aD += ED.encode(cD).byteLength;
-                       return aD
-                     }
+                       function AU(UU, pU) {
+                         return UU < pU ? -1 : UU > pU ? 1 : 0
+                       }
```

#### 1896. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32527-L32533` → after: `L33376-L33384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33376-L33384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33376-L33384) · [Before (L32527-L32533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32527-L32533)

```diff
-                     function SD(DD) {
-                       if (!DD.toLowerCase().endsWith(".wgsl")) return `${DD} isn't a .wgsl file.`;
-                       if (DD.length > nD) return `A file path is over ${nD} characters.`;
-                       if (DD.includes("\\") || /[\u0000-\u001f]/.test(DD)) return `${DD} isn't a valid file path.`;
-                       return DD.split("/").some((DD => "" === DD || "." === DD || ".." === DD)) ? `${DD} isn't a valid file path.` : null
-                     }
-                     const CD = /^(.*)\[rot\[([1-4])$/;
+                       function nU(UU) {
+                         const pU = new TextEncoder;
+                         let aU = 0;
+                         for (const {
+                             source: EU
+                           }
+                           of UU) aU += pU.encode(EU).byteLength;
+                         return aU
+                       }
```

#### 1897. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32535-L32549` → after: `L33386-L33390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33386-L33390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33386-L33390) · [Before (L32535-L32549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32535-L32549)

```diff
-                     function FD(DD, ED) {
-                       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-                       const cD = new Map;
-                       ED.forEach(((DD, ED) => {
-                         let {
-                           numAnimStates: aD,
-                           animStartIdx: mD
-                         } = DD;
-                         for (let kD = 1; kD < aD; kD++) cD.set(mD + kD - 1, ED)
-                       }));
-                       const mD = Object.entries(DD),
-                         kD = new Map;
-                       for (const [FD, jD] of mD) {
-                         const DD = CD.exec(FD);
-                         "1" === DD?.[2] && kD.set(DD[1], jD + 1)
+                       function MU(UU) {
+                         if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
+                         if (UU.length > sU) return `A file path is over ${sU} characters.`;
+                         if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
+                         return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
```

#### 1898. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32551` → after: `L33392-L33406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33392-L33406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33392-L33406) · [Before (L32551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32551)

```diff
-                       const TD = DD => {
+                       const KU = /^(.*)\[rot\[([1-4])$/;
+ 
+                       function VU(UU, pU) {
+                         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+                         const EU = new Map;
+                         pU.forEach(((UU, pU) => {
+                           let {
+                             numAnimStates: aU,
+                             animStartIdx: cU
+                           } = UU;
+                           for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
+                         }));
+                         const cU = Object.entries(UU),
+                           XU = new Map;
+                         for (const [MU, VU] of cU) {
```

#### 1899. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32553-L32594` → after: `L33408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33408) · [Before (L32553-L32594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32553-L32594)

```diff
-                           return ED && kD.has(ED[1]) ? {
-                             root: ED[1],
-                             rotation: Number(ED[2]) - 1
-                           } : null
-                         },
-                         vD = new Set(mD.map((DD => {
-                           let [ED] = DD;
-                           return TD(ED)?.root ?? ED
-                         }))),
-                         nD = (DD, aD) => {
-                           const cD = DD.replace(/_?0$/, "");
-                           return (ED[aD]?.numAnimStates ?? 0) > 1 && !vD.has(cD) ? cD : DD
-                         },
-                         sD = new Map;
-                       for (const [CD, FD] of mD) sD.set(FD, nD(TD(CD)?.root ?? CD, FD));
-                       const ID = mD.reduce(((DD, ED) => {
- ... (26 more removed lines; see GitHub link above)
+                           "1" === UU?.[2] && XU.set(UU[1], VU + 1)
```

#### 1900. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32596-L32627` → after: `L33410-L33453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33410-L33453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33410-L33453) · [Before (L32596-L32627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32596-L32627)

```diff
-                         const aD = sD.get(FD),
-                           mD = DD?.root ?? CD;
-                         if (aD !== mD && SD.set(mD, {
-                             name: mD,
-                             texture: aD,
-                             kind: "frame"
-                           }), DD) {
-                           const ED = kD.get(DD.root);
-                           uD[FD] = {
-                             id: ED,
-                             rotation: DD.rotation
-                           }, yD.set(aD, ED), SD.set(CD, {
-                             name: CD,
-                             texture: aD,
-                             kind: "rotation"
-                           })
- ... (16 more removed lines; see GitHub link above)
+                         const dU = UU => {
+                             const pU = KU.exec(UU);
+                             return pU && XU.has(pU[1]) ? {
+                               root: pU[1],
+                               rotation: Number(pU[2]) - 1
+                             } : null
+                           },
+                           HU = new Set(cU.map((UU => {
+                             let [pU] = UU;
+                             return dU(pU)?.root ?? pU
+                           }))),
+                           sU = (UU, aU) => {
+                             const EU = UU.replace(/_?0$/, "");
+                             return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
+                           },
+                           hU = new Map;
+ ... (28 more added lines; see GitHub link above)
```

#### 1901. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32629-L32631` → after: `L33455-L33491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33455-L33491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33455-L33491) · [Before (L32629-L32631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32629-L32631)

```diff
-                         })),
-                         aliases: [...SD.values()],
-                         layers: uD
+                           const aU = hU.get(KU),
+                             cU = UU?.root ?? MU;
+                           if (aU !== cU && nU.set(cU, {
+                               name: cU,
+                               texture: aU,
+                               kind: "frame"
+                             }), UU) {
+                             const pU = XU.get(UU.root);
+                             vU[KU] = {
+                               id: pU,
+                               rotation: UU.rotation
+                             }, AU.set(aU, pU), nU.set(MU, {
+                               name: MU,
+                               texture: aU,
+                               kind: "rotation"
+                             })
+ ... (21 more added lines; see GitHub link above)
```

#### 1902. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L32634-L32636` → after: `L33494-L33495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R33494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L33494-L33495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L33494-L33495) · [Before (L32634-L32636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/120.js#L32634-L32636)

```diff
-                   }
-                 };Object.freeze(modules);
-                 for (const DD in modules) Object.freeze(modules[DD]);
+                   };Object.freeze(modules);
+                   for (const UU in modules) Object.freeze(modules[UU]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 1. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/121.js#L4)

```diff
-   8535: (DD, ED, aD) => {
+   8649: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3875` → after: `L3875-L3878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3875-L3878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/121.js#L3875-L3878) · [Before (L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/121.js#L3875)

```diff
- 	/** Overrides \`canAutoStep\` for particular blocks, by block name. Unlisted blocks use \`canAutoStep\`. */
+ 	/**
+ 	 * Overrides \`canAutoStep\` for particular blocks, by block name. A name also covers the block's
+ 	 * variants (upside down, open, lit), unless a variant's full name has a value. Unlisted blocks use \`canAutoStep\`.
+ 	 */
```

#### 3. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L3903` → after: `L3906-L3907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR3906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L3906-L3907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/121.js#L3906-L3907) · [Before (L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/121.js#L3903)

```diff
- 	 * value furthest from \`1\` wins.
+ 	 * value furthest from \`1\` wins. A name also covers the block's variants (upside down, open, lit),
+ 	 * unless a variant's full name has a value.
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (95 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/122.js#L4)

```diff
-   8624: (DD, ED, aD) => {
+   8711: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/122.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/122.js#L6-L7)

```diff
-       c: () => jD,
-       e: () => VD
+       b: () => VU,
+       d: () => bU
```

#### 3. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/122.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/122.js#L9)

```diff
-     var cD = aD(1399),
+     var EU = aU(1423),
```
