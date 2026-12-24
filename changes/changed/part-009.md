# Changed — Bundle Modifications Report (Part 009 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `9 / 87` (**327** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 92. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L18046-L18048` → after: `L1587-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1587-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/124.js#L1587-L1592) · [Before (L18046-L18048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/124.js#L18046-L18048)

```diff
-   function IV(VV) {
-     var GV, FV, kV, iV, IV, dV, XV;
-     return VV.messages.length > fV || VV.messages.some((VV => VV.content.length > KV)) || (null !== (GV = null === (FV = VV.toolsJson) || void 0 === FV ? void 0 : FV.length) && void 0 !== GV ? GV : 0) > yV || (null !== (kV = null === (iV = VV.request) || void 0 === iV ? void 0 :  … [truncated]
+     function li(ii, ui) {
+       let Ui = mi.get(ui);
+       void 0 === Ui && (Ui = new Map, mi.set(ui, Ui));
+       let Ri = Ui.get(ii);
+       return void 0 === Ri && (Ri = `${ii}${(0,ei.p)(ui)}`, Ui.set(ii, Ri)), Ri
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   13311: (VV, GV, FV) => {
+   44070: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L6)

```diff
-       c: () => oV
+       c: () => Wi,
+       e: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L8-L24` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L9-L10) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L8-L24)

```diff
-     var kV = FV(1649),
-       iV = FV(1410),
-       lV = FV(1414),
-       fV = FV.n(lV),
-       KV = FV(76),
-       yV = FV(2019),
-       IV = FV(5029),
-       dV = FV(1565),
-       XV = FV(4056),
-       MV = FV(1988),
-       LV = FV(4969),
-       jV = FV(4703),
-       RV = FV(5086),
-       eV = FV(1472),
-       gV = FV(1444);
-     const YV = 15e3,
- ... (1 more removed lines; see GitHub link above)
+     var ei = Ui(31);
+     let Ri = !1;
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L26-L242` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L12-L13) · [Before (L26-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L26-L242)

```diff
-     function oV(VV) {
-       var GV;
-       let {
-         eventName: FV,
-         inPlace: lV = !1,
-         children: oV
-       } = VV;
-       const {
-         t: tV
-       } = (0, dV.D)(), qV = iV.f[FV], [AV, TV] = (0, KV.useState)((() => Date.now() >= qV.endsAt.getTime())), [cV, pV] = (0, KV.useState)("overall"), aV = function(VV, GV) {
-         const {
-           userContext: FV,
-           isUserContextUpdating: kV
-         } = (0, eV.e)(), iV = `${VV}:${GV}`, [lV, fV] = (0, KV.useState)({
-           requestKey: iV,
-           leaderboard: {
- ... (201 more removed lines; see GitHub link above)
+     function Wi() {
+       return Ri
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L246-L290` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L17) · [Before (L246-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L246-L290)

```diff
-       let {
-         event: GV,
-         progress: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, dV.D)(), iV = null !== FV && GV.prizeGoals.some(((VV, GV) => FV[GV] >= VV.target));
-       let lV = 1 === GV.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return iV && (lV = "gameEvents:prizeEarned"), (0, gV.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, gV.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: kV(lV)
-         }), (0, gV.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: GV.prizeGoals.map(((VV, GV) => {
- ... (29 more removed lines; see GitHub link above)
+       Ri !== ii && (Ri = ii, ei.h.dS("replayViewer|videoExportChanged"))
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L293-L295` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L20-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L20-L22) · [Before (L293-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L293-L295)

```diff
-   13305: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => cF
+   44094: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L297-L508` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L24) · [Before (L297-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L297-L508)

```diff
-     var kV = FV(1649),
-       iV = FV(481),
-       lV = FV(5241),
-       fV = FV(5179),
-       KV = FV(5254),
-       yV = FV(6555),
-       IV = FV(1565),
-       dV = FV(36),
-       XV = FV(2423),
-       MV = FV(1878),
-       LV = FV(1979),
-       jV = FV(1414),
-       RV = FV.n(jV),
-       eV = FV(2351),
-       gV = FV(76),
-       YV = FV(89),
- ... (196 more removed lines; see GitHub link above)
+     let ei = null;
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L511-L521` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L27) · [Before (L511-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L511-L521)

```diff
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vV();
-       const GV = [];
-       for (const FV of VV) {
-         const VV = "" === FV.shorthand ? FV.name : FV.name.slice(0, -(FV.shorthand.length + 1)),
-           kV = GV[GV.length - 1];
-         (null === kV || void 0 === kV ? void 0 : kV.name) === VV ? kV.tiers.push(FV) : GV.push({
-           name: VV,
-           tiers: [FV]
-         })
-       }
-       return GV.map((VV => {
+       return ei ??= Ui.e(77).then((() => Ui(55590))).then((ii => {
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L523-L524` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L29) · [Before (L523-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L523-L524)

```diff
-           name: GV,
-           tiers: FV
+           TEXTURE_NAMES: ui
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L526-L666` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L31-L34) · [Before (L526-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L526-L666)

```diff
-         const {
-           color: kV,
-           icon: iV,
-           min: lV
-         } = FV[0];
-         return {
-           name: GV,
-           color: kV,
-           icon: iV,
-           min: lV,
-           max: FV[FV.length - 1].max,
-           divisions: FV.length > 1 ? FV : []
-         }
-       }))
-     }
-     var PV = FV(169);
- ... (125 more removed lines; see GitHub link above)
+         return ui
+       }), (ii => {
+         throw ei = null, ii
+       })), ei
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L668-L669` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L36-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L36-L43) · [Before (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L668-L669)

```diff
-     var wG = FV(1863),
-       oG = FV(1683);
+   },
+   10475: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li,
+       e: () => Wi,
+       i: () => Ri
+     });
+     let ei = "/";
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L672-L676` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L46) · [Before (L672-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L672-L676)

```diff
-       let {
-         min: GV,
-         max: FV
-       } = VV;
-       return FV === 1 / 0 ? `${GV}+` : `${GV}\u2013${FV-1}`
+       ei = ii
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L680-L734` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L50) · [Before (L680-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L680-L734)

```diff
-       const {
-         t: VV
-       } = (0, IV.D)();
-       return (0, EV.jsxs)(EV.Fragment, {
-         children: [(0, EV.jsx)(oG.d, {
-           children: VV("homePage:rankGuide")
-         }), (0, EV.jsx)("div", {
-           className: "RankGuideScroller",
-           children: (0, EV.jsxs)("table", {
-             className: "RankGuide",
-             children: [(0, EV.jsx)("thead", {
-               children: (0, EV.jsxs)("tr", {
-                 children: [(0, EV.jsx)("th", {
-                   scope: "col",
-                   children: VV("homePage:rankGuideRank")
-                 }), (0, EV.jsx)("th", {
- ... (39 more removed lines; see GitHub link above)
+       return ei
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L737-L744` → after: `L53-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L53-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L53-L72) · [Before (L737-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L737-L744)

```diff
- 
-     function AG() {
-       if (qG) return;
-       qG = !0;
-       wG.NotificationProvider.showCustomPopup({
-         body: (0, EV.jsx)(tG, {}),
-         middleScreenPopupClassName: "RankGuidePopup"
-       }).getResult().then((() => {
+     async function li(ii, ui) {
+       if (!mi) {
+         mi = !0;
+         try {
+           const [{
+             reloadBloxd: ei
+           }, {
+             NotificationProvider: Ri
+           }] = await Promise.all([Promise.resolve().then((() => Ui(2365))), Promise.resolve().then((() => Ui(1803)))]);
+           if (!ii || !0 === await Ri.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+               unlockPointerKey: "replayExitUnsavedChanges"
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L746` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L74) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L746)

```diff
-       }))
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L748` → after: `L76-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L76-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L76-L94) · [Before (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L748)

```diff
-     const TG = vV();
+   },
+   42208: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Pi,
+       e: () => vi,
+       i: () => Di,
+       l: () => Si
+     });
+     var ei = Ui(171),
+       Ri = Ui(1125),
+       Wi = Ui(1200),
+       mi = Ui(45);
+     const li = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L750-L751` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L96-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L96-L98) · [Before (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L750-L751)

```diff
-     function cG(VV) {
-       return `rankedStandingLines:${VV}`
+     function vi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       (0, Wi.i)(ii, li)
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L754-L757` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L101-L102) · [Before (L754-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L754-L757)

```diff
-     function pG(VV, GV) {
-       try {
-         localStorage.setItem(cG(VV), String(GV))
-       } catch {}
+     function Si() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).setItem(Ii, !0)
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L760-L792` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L105-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L105-L107) · [Before (L760-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L760-L792)

```diff
-     function aG(VV) {
-       var GV;
-       let {
-         standing: FV
-       } = VV;
-       const {
-         t: kV
-       } = (0, IV.D)(), iV = TG.find((VV => {
-         let {
-           name: GV
-         } = VV;
-         return GV === FV.tierName
-       }));
-       return (0, EV.jsxs)("span", {
-         className: "RankedStanding",
-         children: [(0, EV.jsx)(zV.e, {
- ... (17 more removed lines; see GitHub link above)
+     function Pi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l;
+       return (0, Wi.e)(ii, li)
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L796-L844` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L111-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L111-L118) · [Before (L796-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L796-L844)

```diff
-       let {
-         gameNameWithVariation: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, IV.D)(), {
-         userContext: kV,
-         isUserContextUpdating: iV
-       } = (0, tV.e)(), lV = (0, PV.vb)(GV), fV = (0, PV.Ab)(GV) === HV && function(VV) {
-         return nV.includes(VV)
-       }(lV), [KV, yV] = (0, gV.useState)(null), dV = `${kV.getPlayerName()}|${GV}`;
-       (0, gV.useEffect)((() => {
-         let VV = !0;
-         return fV && !iV && async function(VV, GV) {
-           try {
-             const FV = await (0, sV.postJsonWithMetricsCookiesAndJsonResponse)(`${xV.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
- ... (33 more removed lines; see GitHub link above)
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.l;
+       const Ui = (0, Wi.e)(ui, li),
+         vi = function(ii) {
+           const ui = ii.getItem(Gi);
+           return "string" !== typeof ui ? null : ui
+         }(ui),
+         Si = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).getItem(Ii)
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L846-L1025` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L120-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L120-L130) · [Before (L846-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L846-L1025)

```diff
-         return 0 === VV ? null : (0, EV.jsx)("div", {
-           className: "RankedStandings",
-           style: {
-             "--ranked-standing-lines": VV
-           }
-         })
-       }
-       return 0 === XV.length ? null : (0, EV.jsxs)("button", {
-         ref: MV,
-         type: "button",
-         className: "RankedStandings",
-         "aria-haspopup": "dialog",
-         onClick: (0, NV.f)(AG),
-         children: [(0, EV.jsx)("span", {
-           className: "RankedStandingsLabel",
-           children: FV("homePage:rankGuide")
- ... (164 more removed lines; see GitHub link above)
+       let Pi;
+       return Pi = null !== Ui && null !== vi && (0, Wi.h)(ui, li) && function(ii, ui, Ui) {
+           const Ri = (0, ei.Lb)(ii),
+             Wi = (0, ei.Lb)(ui),
+             mi = (0, ei.Fb)(ii),
+             li = (0, ei.Fb)(ui);
+           return !(Ri !== Wi || !Ui) || Ri === Wi && mi === li
+         }(vi, ii, Si) ? Ui : (0, Ri.d)(), (0, Wi.j)(ui, li, Pi), ui.setItem(Gi, ii),
+         function() {
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.l).removeItem(Ii)
+         }(ui), Pi
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1027-L1087` → after: `L132-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L132-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L132-L144) · [Before (L1027-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1027-L1087)

```diff
-     var lF = FV(7344),
-       fF = FV(7091);
-     const KF = 8,
-       yF = 12;
- 
-     function IF(VV) {
-       let {
-         customLobbies: GV,
-         favouriteLobbies: FV,
-         toggleLikeLobby: kV,
-         showReport: iV
-       } = VV;
-       const [lV, fV] = (0, gV.useState)(KF);
-       return (0, gV.useEffect)((() => {
-         if (lV >= GV.length) return;
-         let VV = !0;
- ... (45 more removed lines; see GitHub link above)
+   },
+   44143: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Pi,
+       e: () => li,
+       h: () => vi,
+       k: () => mi,
+       l: () => Gi,
+       m: () => Si
+     });
+     var ei = Ui(6212);
+     let Ri = null,
+       Wi = null;
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1090-L1106` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L147-L148) · [Before (L1090-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1090-L1106)

```diff
-       const FV = hG.j[VV.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, fV.h)(VV, "large"),
-         badges: (0, XV.filterBadges)(null === FV || void 0 === FV ? void 0 : FV.badges),
-         category: VV.gameCategory,
-         title: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.title) ? GV(FV.title) : VV.name,
-         variationTitle: null,
-         description: void 0 !== (null === FV || void 0 === FV ? void 0 : FV.description) ? GV(FV.description) : VV.description,
-         ownerSocialPreviewWithoutLocation: "owner" in VV ? VV.owner : null,
-         ccu: VV.ccu,
-         favourites: VV.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in VV ? VV.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (1 more removed lines; see GitHub link above)
+       return Ri = ii, Wi = null, Gi(ui), () => {
+         Ri === ii && (Ri = null, Wi = null)
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1123-L1174` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L153-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L153-L155) · [Before (L1123-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1123-L1174)

```diff
-       const {
-         gameNameWithVariation: VV
-       } = (0, EG.r)();
-       if ((0, gV.useEffect)(LF.p, []), VV && (0, SG.v)(VV)) return (0, EV.jsx)(pF, {
-         urlId: VV
-       }, VV);
-       const GV = VV && (0, PG.j)(VV) ? VV : "firstParty";
-       return (0, EV.jsx)(BF, {}, GV)
-     }
- 
-     function pF(VV) {
-       let {
-         urlId: GV
-       } = VV;
-       const {
-         t: FV
- ... (36 more removed lines; see GitHub link above)
+       return null === Wi ? null : {
+         ...Wi
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1224-L1865` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L160-L161) · [Before (L1224-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1224-L1865)

```diff
-       QV = NV.gameNameWithVariation, (0, gV.useEffect)((() => {
-         if (!eF.g.has(QV)) return gF.c.setViewingGame(QV), () => {
-           gF.c.setViewingGame(null)
-         }
-       }), [QV]);
-       const [VG, GG] = (0, gV.useState)(""), FG = gV.useRef(null), [kG, iG] = (0, gV.useState)(), lG = (0, PG.j)(bV.gameNameWithVariation), fG = (0, gV.useMemo)((() => lG ? null : function(VV, GV, FV) {
-         var kV, iV;
-         const lV = hG.d[VV];
-         return (0, OF.E)(lV) ? null : {
-           listedVariations: AF(VV),
-           backgroundImage: (0, fV.j)(VV, (0, fV.e)(lV)),
-           badges: (0, XV.filterBadges)(lV.badges),
-           category: lV.type,
-           title: FV(lV.title),
-           variationTitle: lV.variationTitle ? FV(lV.variationTitle) : null,
-           description: FV(lV.description),
- ... (626 more removed lines; see GitHub link above)
+       null !== (ui = Ri) && void 0 !== ui && ui(ii) && (Wi = {
+         ...ii
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1868-L1882` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L164) · [Before (L1868-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1868-L1882)

```diff
-   },
-   10196: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       e: () => IV
-     });
-     var kV = FV(7907);
-     const iV = "#35436e",
-       lV = 3,
-       fV = "#35436e",
-       KV = 4.5;
- 
-     function yV(VV) {
-       return dV(VV, iV, lV)
-     }
+     const Ii = 1;
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1884-L1885` → after: `L166-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L166-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L166-L174) · [Before (L1884-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1884-L1885)

```diff
-     function IV(VV) {
-       return dV(VV, fV, KV)
+     function vi() {
+       return function(ii, ui) {
+         return null === ii ? ui : null === ui ? ii : Math.min(ii, ui)
+       }("undefined" === typeof location ? null : function(ii) {
+         const ui = new URLSearchParams(ii).get("renderDistanceMax");
+         if (null === ui || !/^\d{1,2}$/.test(ui)) return null;
+         const Ui = Number(ui);
+         return Ui >= 1 && Ui <= 64 ? Ui : null
+       }(location.search), (0, ei.l)() ? Ii : null)
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1888-L1898` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L177-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L177-L180) · [Before (L1888-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1888-L1898)

```diff
-     function dV(VV, GV, FV) {
-       const iV = XV((0, kV.d)(GV)),
-         lV = VV => {
-           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
-           var GV, kV
-         },
-         fV = (0, kV.d)(VV);
-       if (lV(fV)) return VV;
-       for (let KV = 5; KV < 100; KV += 5) {
-         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
-         if (lV(VV)) return (0, kV.f)(VV)
+     function Si(ii, ui) {
+       return null === ui ? ii : {
+         horizontal: Math.min(ii.horizontal, ui),
+         vertical: ii.vertical
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1903-L1908` → after: `L184-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L184-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L184-L188) · [Before (L1903-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1903-L1908)

```diff
-     function XV(VV) {
-       const [GV, FV, kV] = VV.map((VV => {
-         const GV = VV / 255;
-         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * GV + .7152 * FV + .0722 * kV
+     function Pi(ii, ui) {
+       return null === ui ? ii : Si(null !== ii && void 0 !== ii ? ii : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, ui)
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1911` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L191) · [Before (L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1911)

```diff
-   9679: (VV, GV, FV) => {
+   8131: (ii, ui, Ui) => {
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1913` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L193-L195) · [Before (L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1913)

```diff
-       e: () => wV
+       b: () => Gi,
+       c: () => Wi,
+       f: () => li
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1915-L1926` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L197-L198) · [Before (L1915-L1926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1915-L1926)

```diff
-     var kV = FV(76),
-       iV = FV(1979),
-       lV = FV(2019),
-       fV = FV(3024),
-       KV = FV(1472),
-       yV = FV(1988),
-       IV = FV(1878),
-       dV = FV(1897),
-       XV = FV(1414),
-       MV = FV.n(XV),
-       LV = FV(9675),
-       jV = FV(1444);
+     var ei = Ui(4500),
+       Ri = Ui(8140);
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1930-L1931` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L202-L203) · [Before (L1930-L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1930-L1931)

```diff
-         info: GV,
-         className: FV
+         action: ui,
+         flags: Ui
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1933-L1970` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L205) · [Before (L1933-L1970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1933-L1970)

```diff
-       const {
-         statusText: kV,
-         rowText: iV
-       } = (0, LV.f)();
-       return (0, jV.jsxs)("div", {
-         className: MV()("GameApprovalInfoDetails", FV),
-         children: [(0, jV.jsxs)("div", {
-           className: MV()("GameApprovalInfoSummary", GV.overallPassed ? "Passed" : "Failed"),
-           children: [(0, jV.jsx)(dV.e, {
-             name: GV.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, jV.jsx)("span", {
-             children: kV(GV.status)
-           })]
-         }), GV.rows.length > 0 && (0, jV.jsx)("div", {
-           className: "GameApprovalInfoRows",
-           children: GV.rows.map((VV => {
- ... (22 more removed lines; see GitHub link above)
+       return "mid-fire" === ui && 0 !== (Ui & ei.b.AltLeftClick)
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1972-L1974` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L207) · [Before (L1972-L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1972-L1974)

```diff
-     var eV = FV(1565),
-       gV = FV(1863),
-       YV = FV(1683);
+     const mi = new Set;
```

#### 36. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1977-L1984` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L210-L212) · [Before (L1977-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1977-L1984)

```diff
-       gV.NotificationProvider.showCustomPopup({
-         body: () => (0, jV.jsx)(oV, {
-           ...VV
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+       return mi.add(ii), () => {
+         mi.delete(ii)
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L1988-L2078` → after: `L216-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L216-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L216-L225) · [Before (L1988-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L1988-L2078)

```diff
-       let {
-         schematicId: GV,
-         canOverride: FV,
-         onApprovalChanged: XV
-       } = VV;
-       const {
-         t: MV
-       } = (0, eV.D)(), {
-         userContext: LV
-       } = (0, KV.e)(), gV = (0, fV.d)(), [wV, oV] = (0, kV.useState)(null), [OV, tV] = (0, kV.useState)(null), [qV, AV] = (0, kV.useState)(!1), TV = (0, kV.useCallback)((() => {
-         tV(null), lV.e.getGameApprovalInfo(LV, GV).then((VV => {
-           gV.current && oV(VV)
-         })).catch((VV => {
-           console.error("Failed to get game approval info", VV), gV.current && tV(MV("studio:approvalLoadFailed"))
-         }))
-       }), [LV, GV, gV, MV]);
- ... (75 more removed lines; see GitHub link above)
+       const ui = Ri.d[255 & ii];
+       if (void 0 === ui) return;
+       const Ui = ii >>> 8 & 255,
+         Wi = {
+           action: ui,
+           down: 0 !== (Ui & ei.b.Down),
+           flags: Ui,
+           press: ii >>> 16
+         };
+       for (const ei of mi) ei(Wi)
```

#### 38. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2081` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L228) · [Before (L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2081)

```diff
-   9675: (VV, GV, FV) => {
+   44161: (ii, ui, Ui) => {
```

#### 39. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2083` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L230) · [Before (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2083)

```diff
-       e: () => KV,
+       d: () => Ri,
```

#### 40. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2086-L2095` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L233) · [Before (L2086-L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2086-L2095)

```diff
-     var kV = FV(169),
-       iV = FV(1565);
-     const lV = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     let ei = null;
```

#### 41. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2097-L2155` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L235-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L235-L238) · [Before (L2097-L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2097-L2155)

```diff
-     function fV() {
-       const {
-         t: VV,
-         selectedLanguage: GV
-       } = (0, iV.D)();
-       return {
-         statusText: GV => VV(lV[GV]),
-         rowText: FV => {
-           const lV = (VV, FV) => (0, kV.R)((0, iV.p)(GV.code, VV), 0, FV),
-             fV = (GV, FV) => null === FV ? GV : VV("studio:approvalWithMinDays", {
-               value: GV,
-               days: FV
-             });
-           switch (FV.kind) {
-             case "ownerAccountAge": {
-               const GV = FV.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
- ... (43 more removed lines; see GitHub link above)
+     function Ri(ii, ui) {
+       ei = {
+         conn: ii,
+         reason: ui
```

#### 42. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2160` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L243-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L243-L245) · [Before (L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2160)

```diff
-       return null === VV.manualOverride && VV.rows.some((VV => "reportHold" === VV.kind && !VV.passed))
+       var ui;
+       const Ui = (null === (ui = ei) || void 0 === ui ? void 0 : ui.conn) === ii ? ei.reason : null;
+       return ei = null, Ui
```

#### 43. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2163` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L248) · [Before (L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2163)

```diff
-   13133: (VV, GV, FV) => {
+   41723: (ii, ui, Ui) => {
```

#### 44. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2166` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L251-L253) · [Before (L2166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2166)

```diff
-       i: () => gV
+       i: () => Gi,
+       k: () => li,
+       m: () => Ii
```

#### 45. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2168-L2214` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L255-L258) · [Before (L2168-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2168-L2214)

```diff
-     var kV = FV(453),
-       iV = FV(948),
-       lV = FV(167),
-       fV = FV(1387),
-       KV = FV(786),
-       yV = FV(2645),
-       IV = FV(3122),
-       dV = FV(2019),
-       XV = FV(1863),
-       MV = FV(1475),
-       LV = FV(13126),
-       jV = FV(2043),
-       RV = FV(2069);
- 
-     function eV(VV, GV) {
-       const FV = !0 === GV.debugResult.gameRefused,
- ... (31 more removed lines; see GitHub link above)
+     var ei = Ui(2622);
+     let Ri = null,
+       Wi = 0;
+     const mi = new Set;
```

#### 46. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2216-L2219` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L260-L261) · [Before (L2216-L2219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2216-L2219)

```diff
-     function gV(VV, GV) {
-       !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
-         game: GV.name
-       }), VV("studio:viewInStudio"), GV.schematicId)
+     function li() {
+       return Ri
```

#### 47. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2223-L2238` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L265) · [Before (L2223-L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2223-L2238)

```diff
-       return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function wV(VV, GV, FV, kV, iV) {
-       !0 === await XV.NotificationProvider.showPromptPopup({
-         icon: GV,
-         title: FV,
-         confirmText: kV,
-         cancelText: VV("general:cancel")
-       }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
-     }
-     async function oV(VV) {
-       try {
-         return await dV.e.getGame(await MV.userContextManager.getCurrentUserContext(), VV, !0)
-       } catch (GV) {
-         return (0, dV.f)(GV) || console.error(`Failed to get game ${VV}`, GV), null
-       }
+       return Wi
```

#### 48. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2253` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L269-L270) · [Before (L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2253)

```diff
-       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
+       Ri = ii, Wi++, (0, ei.d)();
+       for (const ui of mi) ui()
```

#### 49. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2257` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L274) · [Before (L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2257)

```diff
-       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
+       mi.add(ii)
```

#### 50. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2264` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L277) · [Before (L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2264)

```diff
-   13126: (VV, GV, FV) => {
+   44255: (ii, ui, Ui) => {
```

#### 51. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2266-L2272` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L279-L280) · [Before (L2266-L2272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2266-L2272)

```diff
-       b: () => lV,
-       f: () => yV,
-       i: () => fV,
-       m: () => dV,
-       p: () => XV,
-       t: () => LV,
-       v: () => MV
+       e: () => Wi,
+       i: () => Ri
```

#### 52. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2274-L2298` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L282-L285) · [Before (L2274-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2274-L2298)

```diff
-     var kV = FV(948),
-       iV = FV(7126);
- 
-     function lV(VV) {
-       return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function fV(VV) {
-       return "object" === typeof VV && null !== VV ? VV.code : void 0
-     }
-     const KV = new Set([kV.e.failedConnectionArgs.code, kV.e.failedConnectionArgs2.code, kV.e.failedConnectionArgs4.code, kV.e.failedConnectionArgs5.code]);
- 
-     function yV(VV) {
-       return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
-     }
-     let IV = 0;
- ... (9 more removed lines; see GitHub link above)
+     let ei = {
+       fire: () => {},
+       close: () => {}
+     };
```

#### 53. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2301` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L288) · [Before (L2301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2301)

```diff
-       return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+       ei = ii
```

#### 54. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L2318-L2320` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/125.js#L292) · [Before (L2318-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/125.js#L2318-L2320)

```diff
-       return kV ??= FV.e(1).then((() => FV(44467))).then((VV => (iV = VV, VV)), (VV => {
-         throw kV = null, VV
-       })), kV
+       return ei
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   10187: (VV, GV, FV) => {
+   39371: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L8) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L9-L10)

```diff
-       l: () => jV,
-       n: () => gV
+       i: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L12-L22` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L10-L14) · [Before (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L12-L22)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1565),
-       fV = FV(2696),
-       KV = FV(1897),
-       yV = FV(4254),
-       IV = FV(2605),
-       dV = FV(10189),
-       XV = FV(10191),
-       MV = FV(10196),
-       LV = FV(1444);
+     var ei = Ui(159);
+     const Ri = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let Wi = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       mi = Ri;
+     new Map, new Map, new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L26-L39` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L18) · [Before (L26-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L26-L39)

```diff
-       let {
-         report: FV,
-         group: kV
-       } = VV;
-       const iV = null === (GV = FV.teamLabels) || void 0 === GV ? void 0 : GV[kV.team];
-       return (0, LV.jsxs)("span", {
-         className: "PostMatchTeamName SmallTextBold",
-         style: {
-           "--teamColour": null === kV.colour ? void 0 : (0, MV.d)(kV.colour)
-         },
-         children: [void 0 !== iV && (0, LV.jsx)(IV.c, {
-           text: iV
-         }), void 0 === iV && kV.team]
-       })
+       return null !== (ui = (0, ei.e)(Wi, ii)) && void 0 !== ui ? ui : null
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L43-L52` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L22-L23) · [Before (L43-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L43-L52)

```diff
-       let {
-         row: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return GV.isMvp || GV.isSvp ? (0, LV.jsx)("span", {
-         className: iV()("PostMatchTag", GV.isMvp ? "Tag-mvp" : "Tag-svp"),
-         children: FV(GV.isMvp ? "postMatch:mvp" : "postMatch:svp")
-       }) : null
+       var ui;
+       return null !== (ui = (0, ei.e)(mi, ii)) && void 0 !== ui ? ui : null
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L55-L65` → after: `L26-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L26-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L26-L33) · [Before (L55-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L55-L65)

```diff
-     function eV(VV) {
-       let {
-         row: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return !0 !== GV.left ? null : (0, LV.jsx)("span", {
-         className: "PostMatchTag Tag-left",
-         children: FV("postMatch:left")
-       })
+     function Ii(ii, ui) {
+       const Ui = ii[ui];
+       return void 0 === Ui || null === ("pet" === ui ? li(Ui) : Gi(Ui)) ? null : Ui
+     }
+   },
+   42363: (ii, ui, Ui) => {
+     function ei(ii, ui, Ui, ei) {
+       return !(Ui && !ii.aimable) && (!ui || ii.gun && "head" !== ei)
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L69-L78` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L37) · [Before (L69-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L69-L78)

```diff
-       let {
-         row: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return GV.isViewer ? (0, LV.jsx)("span", {
-         className: "PostMatchTag Tag-you",
-         children: FV("postMatch:you")
-       }) : null
+       return Math.max(.1 * ii, 1)
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L82-L116` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L40-L41) · [Before (L82-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L82-L116)

```diff
-     function wV(VV) {
-       let {
-         view: GV,
-         lobbyOutfits: FV
-       } = VV;
-       const kV = GV.groups.flatMap((VV => {
-         if (GV.report.teams || VV.rows.length <= YV) return [{
-           key: VV.team,
-           group: VV
-         }];
-         const FV = Math.ceil(VV.rows.length / 2);
-         return [{
-           key: `${VV.team}-1`,
-           group: {
-             ...VV,
-             rows: VV.rows.slice(0, FV)
- ... (19 more removed lines; see GitHub link above)
+     function Wi(ii, ui) {
+       return !ii && ui
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L119-L136` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L75-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L75-L77) · [Before (L119-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L119-L136)

```diff
-     function oV(VV) {
-       var GV;
-       let {
-         view: FV,
-         group: kV,
-         lobbyOutfits: IV
-       } = VV;
-       const {
-         t: MV
-       } = (0, lV.D)(), YV = (0, fV.e)("players", dV.c), wV = IV ? YV : dV.c, {
-         columns: oV
-       } = FV.report, OV = !FV.report.teams;
-       return (0, LV.jsxs)("table", {
-         className: iV()("PostMatchTable", {
-           Won: kV.won
-         }),
- ... (2 more removed lines; see GitHub link above)
+     function mi(ii, ui) {
+       const Ui = {
+           hook: ui
```

#### 10. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L138-L198` → after: `L79-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L79-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L79-L90) · [Before (L138-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L138-L198)

```diff
-         children: [(0, LV.jsx)("thead", {
-           children: (0, LV.jsxs)("tr", {
-             children: [(0, LV.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [OV && MV("postMatch:player"), !OV && (0, LV.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, LV.jsx)(jV, {
-                   report: FV.report,
-                   group: kV
-                 }), kV.won && (0, LV.jsx)(KV.e, {
-                   name: "trophy"
-                 })]
-               })]
-             }), oV.map((VV => (0, LV.jsx)("th", {
-               children: (0, LV.jsx)(XV.c, {
-                 column: VV
- ... (45 more removed lines; see GitHub link above)
+         mi = Ri[ii];
+       if (mi.push(Ui), "crosshairAccuracy" === ii && null !== ei) {
+         const ii = ei;
+         ei = null, Wi.crosshairAccuracy(ii)
+       }
+       return () => {
+         const ii = mi.indexOf(Ui); - 1 !== ii && mi.splice(ii, 1)
+       }
+     }
+ 
+     function li() {
+       return Wi
```

#### 11. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L201` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L93) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L201)

```diff
-   10191: (VV, GV, FV) => {
+   39276: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L203` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L95-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L95-L99) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L203)

```diff
-       c: () => yV
+       b: () => Wi,
+       c: () => mi,
+       g: () => Gi,
+       k: () => Ii,
+       n: () => li
```

#### 13. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L205-L208` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L101-L104) · [Before (L205-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L205-L208)

```diff
-     var kV = FV(1897),
-       iV = FV(2812),
-       lV = FV(2605),
-       fV = FV(1444);
+     var ei = Ui(121),
+       Ri = Ui(2373);
+     const Wi = ".bloxdreplay",
+       mi = "application/octet-stream";
```

#### 14. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L210-L224` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L106-L111) · [Before (L210-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L210-L224)

```diff
-     function KV(VV) {
-       let {
-         column: GV
-       } = VV;
-       const FV = GV.icon;
-       return void 0 === FV ? null : "item" in FV ? (0, fV.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, fV.jsx)(iV.e, {
-           itemName: FV.item,
-           amount: 0
-         })
-       }) : (0, fV.jsx)(kV.e, {
-         className: "PostMatchStatIcon",
-         name: FV.icon
-       })
+     function li() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Wi}`
+     }
+ 
+     function Gi() {
+       return !(0, ei.isMobileApp)()
```

#### 15. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L228-L241` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L115-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L115-L118) · [Before (L228-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L228-L241)

```diff
-       let {
-         column: GV
-       } = VV;
-       return (0, fV.jsxs)("span", {
-         className: "PostMatchStatLabel",
-         children: [(0, fV.jsx)(KV, {
-           column: GV
-         }), (0, fV.jsx)("span", {
-           className: "PostMatchStatName",
-           children: (0, fV.jsx)(lV.c, {
-             text: GV.label
-           })
-         })]
-       })
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : li();
+       return (0, Ri.c)(new Blob([ii], {
+         type: mi
+       }), ui), ui
```

#### 16. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L244` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L121) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L244)

```diff
-   10184: (VV, GV, FV) => {
+   39235: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L249-L260` → after: `L126-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L126-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L126-L152) · [Before (L249-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L249-L260)

```diff
-     var kV = FV(10187),
-       iV = FV(76),
-       lV = FV(1414),
-       fV = FV.n(lV),
-       KV = FV(2696),
-       yV = FV(1897),
-       IV = FV(4254),
-       dV = FV(2605),
-       XV = FV(10189),
-       MV = FV(10191),
-       LV = FV(7080),
-       jV = FV(1444);
+     var ei = Ui(22);
+ 
+     function Ri(ii, ui) {
+       return ii && !ui
+     }
+ 
+     function Wi() {
+       return Ri(ei.c.get("isTouchScreen"), ei.c.get("clientEscMenuOptions").touchActionButtons)
+     }
+   },
+   13197: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => li,
+       e: () => Wi,
+       f: () => mi,
+       j: () => Gi
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L263-L363` → after: `L155-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L155-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L155-L163) · [Before (L263-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L263-L363)

```diff
-       let {
-         view: GV,
-         lobbyOutfits: FV
-       } = VV;
-       const lV = (0, KV.e)("players", XV.c),
-         RV = FV ? lV : XV.c,
-         eV = GV.advanced,
-         [gV, YV] = (0, iV.useState)((() => new Set)),
-         wV = GV.groups.flatMap((VV => VV.rows)),
-         oV = (0, iV.useRef)(null),
-         {
-           after: OV
-         } = (0, LV.g)(oV, "x");
-       return (0, jV.jsx)("div", {
-         ref: oV,
-         className: fV()("PostMatchAdvanced", {
- ... (85 more removed lines; see GitHub link above)
+       return function() {
+         Wi() || ii(...arguments)
+       }
+     }
+ 
+     function li(ii, ui) {
+       if (null === ii || void 0 === ii) return !1;
+       const Ui = Ri();
+       return null === Ui ? ui(ii) : `${ii}` === `${Ui}`
```

#### 19. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L374-L389` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L167-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L167-L171) · [Before (L374-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L374-L389)

```diff
-       let {
-         report: GV,
-         view: FV,
-         advancedOpen: iV,
-         lobbyOutfits: lV = !0
-       } = VV;
-       return (0, jV.jsxs)("div", {
-         className: "PostMatchBody",
-         children: [iV && (0, jV.jsx)(RV, {
-           view: FV,
-           lobbyOutfits: lV
-         }), !iV && GV.columns.length > 0 && (0, jV.jsx)(kV.h, {
-           view: FV,
-           lobbyOutfits: lV
-         })]
-       })
+       let ui = Ri();
+       return ei.e.subscribe("_spectatorHud", (() => {
+         const Ui = Ri();
+         Ui !== ui && (ui = Ui, ii(Ui))
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L392` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L174) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L392)

```diff
-   10189: (VV, GV, FV) => {
+   42449: (ii, ui, Ui) => {
```

#### 21. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L394-L396` → after: `L176-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L176-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L176-L180) · [Before (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L394-L396)

```diff
-       c: () => XV,
-       e: () => eV,
-       i: () => MV,
+       A: () => qi,
+       E: () => Ti,
+       I: () => gi,
+       b: () => Ii,
+       f: () => Xi,
```

#### 22. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L400` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L184) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L400)

```diff
-       o: () => LV,
+       p: () => Oi,
```

#### 23. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L402-L403` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L186-L187) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L402-L403)

```diff
-       r: () => RV,
-       t: () => fV
+       t: () => Zi,
+       w: () => Yi
```

#### 24. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L405-L407` → after: `L189-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L189-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L189-L202) · [Before (L405-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L405-L407)

```diff
-     var kV = FV(169),
-       iV = FV(7227);
-     const lV = 4;
+     var ei = Ui(1867),
+       Ri = Ui(42453),
+       Wi = Ui(31);
+     const mi = "clientGameCraftableMarksChanged",
+       li = "clientGameCraftableLocksChanged",
+       Gi = "clientGameCraftableOrderChanged",
+       Ii = "selectCraftable";
+     let vi = new Set,
+       Si = new Map,
+       Pi = new Map;
+ 
+     function Di() {
+       return vi
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L410` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L205-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L205-L206) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L410)

```diff
-       return Math.min(VV.winners.length, lV)
+       const ui = new Set(ii);
+       (0, Ri.e)(ui, vi) || (vi = ui, Wi.h.dS(mi, vi))
```

#### 26. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L413-L461` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L209-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L209-L248) · [Before (L413-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L413-L461)

```diff
-     function KV(VV, GV) {
-       var FV;
-       let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const lV = new Set(VV.winnerIndices),
-         fV = new Set(VV.svpIndices),
-         KV = VV.players.map(((FV, KV) => {
-           var yV;
-           return {
-             ...FV,
-             index: KV,
-             isLocal: null !== GV && FV.id === GV,
-             isViewer: null !== iV && iV !== GV && FV.id === iV,
-             won: lV.has(KV),
-             isMvp: VV.mvpIndex === KV,
-             isSvp: fV.has(KV),
-             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
- ... (33 more removed lines; see GitHub link above)
+     function Xi() {
+       return Si
+     }
+ 
+     function Qi(ii) {
+       0 === ii.size && 0 === Si.size || (Si = new Map(ii), Wi.h.dS(li, Si))
+     }
+ 
+     function zi() {
+       return Pi
+     }
+ 
+     function Yi(ii) {
+       ii.length === Pi.size && ii.every(((ii, ui) => Pi.get(ii) === ui)) || (Pi = new Map(ii.map(((ii, ui) => [ii, ui]))), Wi.h.dS(Gi, Pi))
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L465-L473` → after: `L252-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L252-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L252-L318) · [Before (L465-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L465-L473)

```diff
-       switch (VV.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
-           return "draw";
-         case "noWinner":
-           return "over";
-         case "teamWin":
-           return null === GV ? "over" : GV.won ? "victory" : "defeat"
+       const Ui = {
+         variation: ii,
+         itemName: ui
+       };
+       Wi.h.dS(Ii, Ui)
+     }
+ 
+     function ti() {
+       Zi([]), Qi(new Map), Yi([])
+     }
+ 
+     function Ti() {
+       return (0, ei.c)(mi, Di)
+     }
+ 
+     function qi() {
+ ... (51 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L478` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L323) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L478)

```diff
-       return VV.players.some((VV => null !== VV.place))
+       ii.preventDefault(), ii.stopPropagation()
```

#### 29. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L482-L483` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L327-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L327-L329) · [Before (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L482-L483)

```diff
-       var GV;
-       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
+       Di(ii);
+       const ui = document.activeElement;
+       ui instanceof HTMLElement && ui !== document.body && ui.blur()
```

#### 30. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L485-L489` → after: `L331-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L331-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L331-L408) · [Before (L485-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L485-L489)

```diff
-     const XV = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
+     class Xi {
+       constructor(ii) {
+         this.getContainer = ii, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(ii, ui) {
+         var Ui;
+         if (!this.elements && ui <= 0) return;
+         const {
+           fade: ei
+         } = this.getElements(), Ri = null !== (Ui = Gi) && void 0 !== Ui ? Ui : this.getContainer();
+         ei.parentElement !== Ri && Ri.appendChild(ei);
+         const Wi = this.markHost(ui > 0 ? Gi : null, ui >= 1);
+         (ii !== this.colour || ui !== this.alpha || Wi) && (ii !== this.colour && (ei.style.background = ii), ei.style.opacity = String(ui), ei.style.display = ui > 0 ? "" : "none", this.fadeKeeperHosts(ui), this.colour = ii, this.alpha = ui)
+       }
+       fadeKeeperHosts(ii) {
+         var ui;
+ ... (62 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L492-L494` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L411) · [Before (L492-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L492-L494)

```diff
-       var FV, kV;
-       const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
-       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
+       ui.heading = ii.heading, ui.pitch = ii.pitch
```

#### 32. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L498-L500` → after: `L415-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L415-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L415-L422) · [Before (L498-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L498-L500)

```diff
-       var FV;
-       const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
-       return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
+       const Ui = ui - ii;
+       return Ui - Wi * Math.floor((Ui + Math.PI) / Wi)
+     }
+ 
+     function Ii(ii) {
+       if (!Number.isFinite(ii)) return ii;
+       const ui = ii - Wi * Math.floor(ii / Wi);
+       return ui < Wi ? ui : 0
```

#### 33. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L504-L510` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L426) · [Before (L504-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L504-L510)

```diff
-       return VV.advanced.map((VV => ({
-         ...VV,
-         columns: VV.columns.filter((VV => GV.some((GV => {
-           var FV;
-           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
-         }))))
-       }))).filter((VV => VV.columns.length > 0))
+       return ii + Gi(ii, ui)
```

#### 34. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L514-L516` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L430) · [Before (L514-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L514-L516)

```diff
-       var GV;
-       const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
-       return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
+       return Math.max(-ei, Math.min(ei, ii))
```

#### 35. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L520-L521` → after: `L433-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L433-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L433-L448) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L520-L521)

```diff
-     function gV(VV) {
-       return "coop" !== VV.outcome
+     function Pi(ii, ui, Ui) {
+       const ei = Math.cos(ui);
+       return Ui[0] = ei * Math.sin(ii), Ui[1] = -Math.sin(ui), Ui[2] = ei * Math.cos(ii), Ui
+     }
+ 
+     function Di(ii, ui, Ui, ei) {
+       const Ri = Math.sqrt(ii * ii + Ui * Ui);
+       return Ri < mi && Math.abs(ui) < mi || (Ri >= mi && (ei.heading = Math.atan2(ii, Ui)), ei.pitch = Si(Math.atan2(-ui, Ri) + 0)), ei
+     }
+ 
+     function Zi(ii, ui) {
+       return Di(ii[0], ii[1], ii[2], ui)
+     }
+ 
+     function Xi(ii, ui, Ui) {
+       return Di(ui[0] - ii[0], ui[1] - ii[1], ui[2] - ii[2], Ui)
```

#### 36. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L524` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L451) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L524)

```diff
-   10196: (VV, GV, FV) => {
+   42666: (ii, ui, Ui) => {
```

#### 37. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L526-L527` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L453-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L453-L456) · [Before (L526-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L526-L527)

```diff
-       d: () => yV,
-       e: () => IV
+       b: () => Pi,
+       f: () => Ii,
+       g: () => Si,
+       i: () => vi
```

#### 38. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L529-L533` → after: `L458-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L458-L468) · [Before (L529-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L529-L533)

```diff
-     var kV = FV(7907);
-     const iV = "#35436e",
-       lV = 3,
-       fV = "#35436e",
-       KV = 4.5;
+     var ei = Ui(42378);
+     const Ri = -10 * Math.PI / 180,
+       Wi = 80 * Math.PI / 180,
+       mi = 10 * Math.PI / 180;
+     let li = 0,
+       Gi = 0;
+ 
+     function Ii(ii, ui, Ui) {
+       const Ri = Ui * ei.f;
+       li += ii * Ri, Gi += ui * Ri
+     }
```

#### 39. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L536` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L471) · [Before (L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L536)

```diff
-       return dV(VV, iV, lV)
+       ii.dragHeading = li, ii.dragPitch = Gi, li = 0, Gi = 0
```

#### 40. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L540` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L539) · [Before (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L540)

```diff
-       return dV(VV, fV, KV)
+       return Math.min(1, Math.max(0, ii))
```

#### 41. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L544-L553` → after: `L543-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L543-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L543-L581) · [Before (L544-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L544-L553)

```diff
-       const iV = XV((0, kV.d)(GV)),
-         lV = VV => {
-           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
-           var GV, kV
-         },
-         fV = (0, kV.d)(VV);
-       if (lV(fV)) return VV;
-       for (let KV = 5; KV < 100; KV += 5) {
-         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
-         if (lV(VV)) return (0, kV.f)(VV)
+       const ei = 1 - Ui,
+         Ri = Ui * Ui;
+       return 3 * (ei * ei) * Ui * ii + 3 * ei * Ri * ui + Ri * Ui
+     }
+ 
+     function Ii(ii, ui, Ui) {
+       const ei = 1 - Ui;
+       return 3 * (ei * ei) * ii + 6 * ei * Ui * (ui - ii) + 3 * (Ui * Ui) * (1 - ui)
+     }
+ 
+     function vi(ii, ui) {
+       const Ui = li(ii);
+       if (0 === Ui || 1 === Ui) return Ui;
+       const ei = li(ui[0]),
+         Ri = ui[1],
+         Wi = li(ui[2]),
+ ... (23 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L555` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L583) · [Before (L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L555)

```diff
-       return "#ffffff"
+       return Gi(Ri, mi, vi)
```

#### 43. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L559-L563` → after: `L587-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L587-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L587-L598) · [Before (L559-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L559-L563)

```diff
-       const [GV, FV, kV] = VV.map((VV => {
-         const GV = VV / 255;
-         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * GV + .7152 * FV + .0722 * kV
+       switch (ii) {
+         case "linear":
+           return ei;
+         case "easeIn":
+           return Ri;
+         case "easeOut":
+           return Wi;
+         case "easeInOut":
+           return mi;
+         default:
+           return ii
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L566` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L601) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L566)

```diff
-   10221: (VV, GV, FV) => {
+   42322: (ii, ui, Ui) => {
```

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L569` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L625) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L569)

```diff
-       g: () => lV
+       e: () => mi
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L571-L580` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L627-L628) · [Before (L571-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L571-L580)

```diff
-     var kV = FV(10210);
-     let iV = {
-       open: async () => {
-         throw new Error(kV.b.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
+     const ei = 4;
+     let Ri = null;
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L583` → after: `L631-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L631-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L631-L633) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L583)

```diff
-       iV = VV
+       return Ri = ii, () => {
+         Ri === ii && (Ri = null)
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L590` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L708) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L590)

```diff
-   10210: (VV, GV, FV) => {
+   42334: (ii, ui, Ui) => {
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L594-L595` → after: `L712-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L712-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L712-L852) · [Before (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L594-L595)

```diff
-       g: () => dV,
-       h: () => yV
+       i: () => Xi,
+       j: () => si,
+       l: () => Si
+     });
+     var ei = Ui(22),
+       Ri = Ui(4500),
+       Wi = Ui(4506),
+       mi = Ui(4515),
+       li = Ui(4681),
+       Gi = Ui(31);
+     let Ii = !1;
+     const vi = [0, 0];
+ 
+     function Si(ii, ui) {
+       if (Ii = 0 !== ii || 0 !== ui, (0, mi.e)() && Ii) return !1;
+       const Ui = (0, Wi.p)(Ri.g.Joystick, 0, ii, ui, 0);
+ ... (125 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L597-L599` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L854-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L854-L855) · [Before (L597-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L597-L599)

```diff
-     var kV = FV(27);
-     const iV = 1500,
-       lV = 1e3,
+     var ei = Ui(171);
+     const Ri = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L601-L611` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L857-L858) · [Before (L601-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L601-L611)

```diff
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
+         Damage: {
+           translationKey: "enchantments:damageDescription"
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L613-L615` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L860-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L860-L861) · [Before (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L613-L615)

```diff
-         clipSaved: {
-           text: "Clip saved",
-           type: "Success"
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L617-L619` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L863-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L863-L864) · [Before (L617-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L617-L619)

```diff
-         limitReached: {
-           text: "Your recording reached its size limit, so it was saved.",
-           type: "Warning"
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L621-L623` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L866-L867) · [Before (L621-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L621-L623)

```diff
-         recordingDiscarded: {
-           text: "Your recording stopped and couldn't be saved.",
-           type: "Error"
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L625-L628` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L869-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L869-L870) · [Before (L625-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L625-L628)

```diff
-         recordingTurnedOff: {
-           text: "This game turned off recording, so your recording was discarded",
-           type: "Error",
-           timeoutMs: 3e3
+         Health: {
+           translationKey: "enchantments:healthDescription"
```

#### 56. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L630-L632` → after: `L872-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L872-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L872-L873) · [Before (L630-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L630-L632)

```diff
-         recordingFailed: {
-           text: "Your recording couldn't be saved, so try again.",
-           type: "Error"
+         "Health Regen": {
+           translationKey: "enchantments:healthRegenDescription"
```

#### 57. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L634-L636` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L875-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L875-L876) · [Before (L634-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L634-L636)

```diff
-         clipFailed: {
-           text: "Your clip couldn't be saved, so try again.",
-           type: "Error"
+         "Stomp Damage": {
+           translationKey: "enchantments:stompDamageDescription"
```

#### 58. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L638-L640` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L878-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L878-L879) · [Before (L638-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L638-L640)

```diff
-         clipEmpty: {
-           text: "Clip buffer is empty",
-           type: "Error"
+         "Knockback Resist": {
+           translationKey: "enchantments:knockbackResistDescription"
```

#### 59. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L642-L644` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L881-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L881-L882) · [Before (L642-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L642-L644)

```diff
-         clippingNotOn: {
-           text: "Clipping is not enabled",
-           type: "Error"
+         "Arrow Speed": {
+           translationKey: "enchantments:arrowSpeedDescription"
```

#### 60. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L646-L648` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L884-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L884-L885) · [Before (L646-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L646-L648)

```diff
-         disallowed: {
-           text: "Recording is turned off in this game",
-           type: "Error"
+         "Arrow Damage": {
+           translationKey: "enchantments:arrowDamageDescription"
```

#### 61. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L650-L652` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L887-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L887-L888) · [Before (L650-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L650-L652)

```diff
-         closeViewerFirst: {
-           text: "Close Replay Mode to start recording",
-           type: "Error"
+         "Quick Charge": {
+           translationKey: "enchantments:quickChargeDescription"
```

#### 62. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L654-L657` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L890-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L890-L891) · [Before (L654-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L654-L657)

```diff
-         appCantSave: {
-           text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
-           type: "Error",
-           timeoutMs: 3e3
+         "Break Speed": {
+           translationKey: "enchantments:breakSpeedDescription"
```

#### 63. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L659-L661` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L893-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L893-L894) · [Before (L659-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L659-L661)

```diff
-         saveBusy: {
-           text: "Wait for the last save to finish, then try again.",
-           type: "Error"
+         Momentum: {
+           translationKey: "enchantments:momentumDescription"
```

#### 64. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L663-L665` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L896-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L896-L897) · [Before (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L663-L665)

```diff
-         saveClosed: {
-           text: "The replay closed or changed before it was saved, so save it again.",
-           type: "Error"
+         "Mining Yield": {
+           translationKey: "enchantments:miningYieldDescription"
```

#### 65. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L667-L669` → after: `L899-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L899-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L899-L900) · [Before (L667-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L667-L669)

```diff
-         cantOpen: {
-           text: "This replay can't be opened, so try a different file.",
-           type: "Error"
+         "Farming Yield": {
+           translationKey: "enchantments:farmingYieldDescription"
```

#### 66. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L671-L673` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L902-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L902-L903) · [Before (L671-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L671-L673)

```diff
-         replayTooOld: {
-           text: "This replay was made with an older version of Bloxd and can't be opened.",
-           type: "Error"
+         "Mining Aura": {
+           translationKey: "enchantments:miningAuraDescription"
```

#### 67. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L675-L677` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L905-L906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L905-L906) · [Before (L675-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L675-L677)

```diff
-         replayNotKept: {
-           text: "Bloxd updated as your replay opened, so open it again.",
-           type: "Error"
+         "Digging Aura": {
+           translationKey: "enchantments:diggingAuraDescription"
```

#### 68. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L679-L682` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L908-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L908-L909) · [Before (L679-L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L679-L682)

```diff
-         matchDownloading: {
-           text: "Loading the match's replay",
-           type: "Success",
-           timeoutMs: 12e4
+         "Lumber Aura": {
+           translationKey: "enchantments:lumberAuraDescription"
```

#### 69. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L684-L686` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L911-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L911-L912) · [Before (L684-L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L684-L686)

```diff
-         matchNotKept: {
-           text: "This match's replay is no longer kept.",
-           type: "Error"
+         "Farming Aura": {
+           translationKey: "enchantments:farmingAuraDescription"
```

#### 70. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L688-L690` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L914-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L914-L915) · [Before (L688-L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L688-L690)

```diff
-         matchDownloadFailed: {
-           text: "The match's replay didn't load, so try again shortly.",
-           type: "Error"
+         "Horizontal Knockback": {
+           translationKey: "enchantments:horizontalKnockbackDescription"
```

#### 71. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L692-L694` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L917-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L917-L918) · [Before (L692-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L692-L694)

```diff
-         cropFailed: {
-           text: "The crop didn't work, so try again.",
-           type: "Error"
+         "Vertical Knockback": {
+           translationKey: "enchantments:verticalKnockbackDescription"
```

#### 72. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L696-L698` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L920-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L920-L921) · [Before (L696-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L696-L698)

```diff
-         cropBusy: {
-           text: "Wait for the crop to finish, then try again.",
-           type: "Error"
+         "Firecracker Cooldown": {
+           translationKey: "enchantments:firecrackerCooldownDescription"
```

#### 73. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L700-L702` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L923-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L923-L924) · [Before (L700-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L700-L702)

```diff
-         viewerLoadFailed: {
-           text: "The replay viewer didn't load, so try again.",
-           type: "Error"
+         "Firecracker Boost": {
+           translationKey: "enchantments:firecrackerBoostDescription"
```

#### 74. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L704-L706` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L926-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L926-L927) · [Before (L704-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L704-L706)

```diff
-         coreStopped: {
-           text: "Reload the page to watch another replay.",
-           type: "Error"
+         "Gliding Speed": {
+           translationKey: "enchantments:glidingSpeedDescription"
```

#### 75. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L708-L709` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L929) · [Before (L708-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L708-L709)

```diff
-       },
-       KV = new Set(Object.values(fV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));
+       };
```

#### 76. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L712` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L932-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L932-L935) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L712)

```diff
-       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+       var ui;
+       return null !== (ui = Wi[ii]) && void 0 !== ui ? ui : {
+         translationKey: ""
+       }
```

#### 77. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L716` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L991) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L716)

```diff
-       kV.i.wX("hideBottomMessage", VV.text)
+       return Ri.includes(ii)
```

#### 78. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L721-L726` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L996) · [Before (L721-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L721-L726)

```diff
-       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
-       kV.i.wX("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: FV,
-         type: VV.type
-       })
+       return !0 === (null === ii || void 0 === ii || null === (ui = ii.customAttributes) || void 0 === ui ? void 0 : ui.cannotEnchant)
```

#### 79. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L728-L729` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L998) · [Before (L728-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L728-L729)

```diff
-   },
-   7907: (VV, GV, FV) => {
+ 
```

#### 80. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L731` → after: `L1000-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1000-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L1000-L1026) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L731)

```diff
-       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
+       const ui = Math.sin(ii / 80),
+         Ui = ii => {
+           if (ii <= 0) return 0;
+           if (ii > 1) return 1;
+           let ui = 0;
+           const Ui = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let ei = 0; ei < Ui.length; ei++) {
+             ui += (ei % 2 === 0 ? 1 : -1) * Ui[ei] * Math.pow(ii, 2 + ei) / (2 + ei)
+           }
+           return 72 * ui
+         },
+         ei = .3 - .78 * ui,
+         Ri = .5 - .78 * ui,
+         Wi = .6 - .7 * ui,
+         mi = .8 - .6 * ui;
+       let li = Ui(ei),
+ ... (11 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L734-L735` → after: `L1029-L1037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1029-L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L1029-L1037) · [Before (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L734-L735)

```diff
-     function iV(VV) {
-       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
+     function Si(ii, ui) {
+       const {
+         min: Ui,
+         max: Ri
+       } = li[ii][ui], Wi = ei.c.sampleUniformIntDistribution(Ui, Ri, "includeMax");
+       return {
+         ...vi(Wi),
+         level: Wi
+       }
```

#### 82. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L739-L740` → after: `L1044-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1044-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/126.js#L1044-L1071) · [Before (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/126.js#L739-L740)

```diff
-       f: () => kV
-     })
+       e: () => Gi,
+       i: () => Wi,
+       j: () => Ii,
+       n: () => ei,
+       o: () => li
+     });
+     let ei = function(ii) {
+         return ii[ii.DEFAULT = 0] = "DEFAULT", ii[ii.BOAT = 1] = "BOAT", ii[ii.GLIDER = 2] = "GLIDER", ii[ii.BALLOON = 3] = "BALLOON", ii[ii.SLEEPING = 4] = "SLEEPING", ii[ii.RIDING_MOB = 5] = "RIDING_MOB", ii[ii.CAR = 6] = "CAR", ii[ii.HOVERCRAFT = 7] = "HOVERCRAFT", ii
+       }({}),
+       Ri = function(ii) {
+         return ii[ii.WOOD = 0] = "WOOD", ii[ii.OBSIDIAN = 1] = "OBSIDIAN", ii[ii.SPEED = 2] = "SPEED", ii
+       }({}),
+       Wi = function(ii) {
+         return ii[ii.WOOD = 0] = "WOOD", ii[ii.IRON = 1] = "IRON", ii[ii.GOLD = 2] = "GOLD", ii[ii.DIAMOND = 3] = "DIAMOND", ii
+       }({}),
+       mi = function(ii) {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4-L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L4-L1123) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   10189: (VV, GV, FV) => {
+   9925: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Pi
+     });
+     var ei = Ui(80),
+       Ri = Ui(1470),
+       Wi = Ui(1956),
+       mi = Ui(1807),
+       li = Ui(1939),
+       Gi = Ui(8311),
+       Ii = Ui(1397),
+       vi = Ui(8225),
+       Si = Ui(1366);
+ 
+     function Pi(ii) {
+       let {
+ ... (1104 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L7` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1126) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L7)

```diff
-       e: () => eV,
+       f: () => Pi,
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L9` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1128) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L9)

```diff
-       j: () => KV,
+       k: () => Ii,
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L11-L14` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1130-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1130-L1131) · [Before (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L11-L14)

```diff
-       m: () => dV,
-       o: () => LV,
-       q: () => gV,
-       r: () => RV,
+       n: () => Si,
+       p: () => Zi,
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L17-L19` → after: `L1134-L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1134-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1134-L1196) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L17-L19)

```diff
-     var kV = FV(169),
-       iV = FV(7227);
-     const lV = 4;
+     var ei = Ui(80),
+       Ri = Ui(1996),
+       Wi = Ui(5062),
+       mi = Ui(1397);
+     const li = {
+         kind: "loading"
+       },
+       Gi = "own";
+     const Ii = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
+       }
+       getState() {
+         return this.states
+       }
+       subscribe(ii) {
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L22` → after: `L1199-L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1199-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1199-L1257) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L22)

```diff
-       return Math.min(VV.winners.length, lV)
+       var ui;
+       let {
+         refresh: Ui = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: Ri,
+         isUserContextUpdating: vi
+       } = (0, mi.d)(), Si = null !== ii && void 0 !== ii ? ii : Gi, Pi = (0, Wi.d)(Ii);
+       return (0, ei.useEffect)((() => {
+         vi || Ii.load(Ri, Si, Ui)
+       }), [Ri, vi, Si, Ui]), null !== (ui = Pi.get(Si)) && void 0 !== ui ? ui : li
+     }
+     const Si = {
+       icon: "file-lines",
+       labelKey: "creatorMonetise:accept",
+       lineKey: "creatorMonetise:acceptLine"
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L27-L40` → after: `L1262-L1341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1262-L1341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1262-L1341) · [Before (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L27-L40)

```diff
-       let iV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const lV = new Set(VV.winnerIndices),
-         fV = new Set(VV.svpIndices),
-         KV = VV.players.map(((FV, KV) => {
-           var yV;
-           return {
-             ...FV,
-             index: KV,
-             isLocal: null !== GV && FV.id === GV,
-             isViewer: null !== iV && iV !== GV && FV.id === iV,
-             won: lV.has(KV),
-             isMvp: VV.mvpIndex === KV,
-             isSvp: fV.has(KV),
-             colour: VV.teams && null !== FV.team && null !== (yV = (0, kV.hb)(FV.team)) && void 0 !== yV ? yV : null
+       return ii("creatorMonetise:creatorTitle", {
+         name: null !== (Ui = ui.name) && void 0 !== Ui ? Ui : ui.dbId
+       })
+     }
+     async function Qi(ii, ui) {
+       return await Ri.d.makeSocialApiRequest("/social/creator-monetisation/accept", ii, {
+         agreementVersion: ui
+       }, {
+         retries: 1
+       })
+     }
+   },
+   10208: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Xi,
+       h: () => Pi,
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L42-L55` → after: `L1343-L1386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1343-L1386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1343-L1386) · [Before (L42-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L42-L55)

```diff
-         })),
-         IV = null !== (FV = KV.find((VV => VV.isLocal))) && void 0 !== FV ? FV : null,
-         dV = VV.teams ? function(VV) {
-           const GV = new Map;
-           for (const kV of VV) {
-             var FV;
-             const VV = null !== (FV = kV.team) && void 0 !== FV ? FV : "";
-             let iV = GV.get(VV);
-             void 0 === iV && (iV = {
-               team: VV,
-               colour: kV.colour,
-               won: !1,
-               rows: []
-             }, GV.set(VV, iV)), iV.won ||= kV.won, iV.rows.push(kV)
+         },
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function Si(ii, ui, Ui, ei) {
+       return await mi(Ui, ui, (() => (0, Wi.p)(ii, {
+         schematicId: ui.schematicId,
+         sku: ui.sku,
+         decision: Ui,
+         reason: ei,
+         expectedVersion: ui.version,
+         submittedAt: ui.submittedAt
+       })))
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L57-L63` → after: `L1388-L1479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1388-L1479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1388-L1479) · [Before (L57-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L57-L63)

```diff
-           return [...GV.values()]
-         }(KV) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: KV
-         }];
+         },
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
+       }
+     }
+     async function Zi(ii) {
+       return !0 === await ei.NotificationProvider.showPromptPopup(Di(ii, !0)).getResult()
+     }
+ 
+     function Xi(ii) {
+       ei.NotificationProvider.showAlertPopup({
+         title: ii
+       })
+     }
+   },
+ ... (76 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L65-L72` → after: `L1481-L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1481-L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1481-L1484) · [Before (L65-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L65-L72)

```diff
-         report: VV,
-         result: yV(VV, IV),
-         rows: KV,
-         local: IV,
-         groups: dV,
-         winners: KV.filter((VV => VV.won && !0 !== VV.left)),
-         winningGroup: VV.teams ? dV.find((VV => VV.won)) : void 0,
-         advanced: jV(VV, KV)
+         name: ii.name.trim(),
+         description: ii.description.trim(),
+         icon: ii.icon,
+         price: Zi(ii.price)
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L78-L85` → after: `L1511-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1511-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1511-L1618) · [Before (L78-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L78-L85)

```diff
-         case "coop":
-           return "coop";
-         case "draw":
-           return "draw";
-         case "noWinner":
-           return "over";
-         case "teamWin":
-           return null === GV ? "over" : GV.won ? "victory" : "defeat"
+         case "conflict":
+           return "creatorMonetise:saveConflict";
+         case "limit":
+           return `creatorMonetise:limit_${ii.limit}`;
+         case "notAllowed":
+           return "creatorMonetise:saveNotAllowed";
+         case "failed":
+           return "creatorMonetise:saveFailed"
+       }
+       return console.warn("Unknown creator product write outcome", ii), "creatorMonetise:saveFailed"
+     }
+ 
+     function si(ii, ui) {
+       if ("invalid" === ii.outcome) switch (ii.problem) {
+         case "name":
+         case "description":
+ ... (92 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L90` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1623) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L90)

```diff
-       return VV.players.some((VV => null !== VV.place))
+       return Gi(ii).split(" ").map((ii => ii.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L94-L95` → after: `L1628-L1641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1628-L1641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1628-L1641) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L94-L95)

```diff
-       var GV;
-       return !0 === VV.left ? VV.index + 1 : null !== (GV = VV.place) && void 0 !== GV ? GV : VV.index + 1
+       const ui = new Map;
+       for (const Ui of ii) {
+         const ii = Si(Ui).join(" ");
+         ui.has(ii) || ui.set(ii, Ui)
+       }
+       return ui
+     }
+     let Zi = null;
+ 
+     function Xi() {
+       return Zi ??= {
+         items: Di((0, ei.e)()),
+         symbols: Di(Ri.g.filter((ii => Pi.has(ii))))
+       }, Zi
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L105-L106` → after: `L1658-L1662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1658-L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1658-L1662) · [Before (L105-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L105-L106)

```diff
-       const lV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
-       return lV ? Object.entries((0, iV.p)(lV)) : null !== (kV = VV.cosmetics) && void 0 !== kV ? kV : []
+       const {
+         items: ei,
+         symbols: Ri
+       } = Xi(), Wi = Si(ii);
+       return null !== (ui = null !== (Ui = Qi(Wi, ei)) && void 0 !== Ui ? Ui : Qi(Wi, Ri)) && void 0 !== ui ? ui : null
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L110-L112` → after: `L1681-L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1681-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1681-L1698) · [Before (L110-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L110-L112)

```diff
-       var FV;
-       const kV = null === (FV = GV[VV.id]) || void 0 === FV ? void 0 : FV.cosmetics;
-       return kV || (void 0 !== VV.cosmetics ? Object.fromEntries(VV.cosmetics) : void 0)
+       const Ui = [];
+       return "disabled" === ii.status ? Ui.push(ii.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ii.status || "pendingReview" === ii.status && !ui) && Ui.push(ii.status), null === ii.draft || null === ii.live || ui ? Wi(ii) && Ui.push("changeRejected … [truncated]
+     }
+ 
+     function Wi(ii) {
+       return ("approved" === ii.status || "disabled" === ii.status) && null !== ii.rejectionReason
+     }
+ 
+     function mi(ii) {
+       return null !== ii.rejectionReason
+     }
+ 
+     function li(ii) {
+       return "disabled" === ii.status && !ii.disabledByDeveloper
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L116-L122` → after: `L1702-L1797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1702-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1702-L1797) · [Before (L116-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L116-L122)

```diff
-       return VV.advanced.map((VV => ({
-         ...VV,
-         columns: VV.columns.filter((VV => GV.some((GV => {
-           var FV;
-           return 0 !== (null !== (FV = GV.stats[VV.key]) && void 0 !== FV ? FV : 0)
-         }))))
-       }))).filter((VV => VV.columns.length > 0))
+       return ui ? Gi(ii) : li(ii)
+     }
+ 
+     function vi(ii, ui) {
+       return "approved" === ii.status || Ii(ii, ui) || ui && li(ii)
+     }
+ 
+     function Si(ii) {
+       return (0, ei.d)(ii) || vi(ii, !0)
+     }
+     const Pi = {
+       rejected: 0,
+       pendingReview: 1,
+       approved: 2,
+       disabled: 3
+     };
+ ... (80 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L126-L128` → after: `L1801-L1813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1801-L1813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1801-L1813) · [Before (L126-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L126-L128)

```diff
-       var GV;
-       const FV = null === (GV = VV.winningGroup) || void 0 === GV ? void 0 : GV.rows;
-       return VV.groups.every((VV => 1 === VV.rows.length)) && 1 === (null === FV || void 0 === FV ? void 0 : FV.length) && !0 !== FV[0].left ? FV[0] : void 0
+       const {
+         userContext: ui,
+         isUserContextUpdating: Ui
+       } = (0, Wi.d)();
+       return (0, mi.g)((async () => {
+         const Ui = await Ri.d.makeSocialApiRequest("/social/creator-sales/summary", ui, {
+           schematicId: ii
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ui.outcome) throw new Error(`Creator sales summary answered ${Ui.outcome}`);
+         return Ui.summary
+       }), [ui, ii], !Ui, "Failed to load creator sales")
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L130-L133` → after: `L1815-L1823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1815-L1823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1815-L1823) · [Before (L130-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L130-L133)

```diff
-     const eV = 3e3;
- 
-     function gV(VV) {
-       return "coop" !== VV.outcome
+     async function Xi(ii, ui, Ui) {
+       const ei = await Ri.d.makeSocialApiRequest("/social/creator-sales/members", ii, {
+         schematicId: ui,
+         sku: Ui
+       }, {
+         retries: 2
+       });
+       if ("ok" !== ei.outcome) throw new Error(`Creator membership members answered ${ei.outcome}`);
+       return ei.members
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L135-L148` → after: `L1825-L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1825-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1825-L1834) · [Before (L135-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L135-L148)

```diff
-   },
-   10196: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => yV,
-       e: () => IV
-     });
-     var kV = FV(7907);
-     const iV = "#35436e",
-       lV = 3,
-       fV = "#35436e",
-       KV = 4.5;
- 
-     function yV(VV) {
-       return dV(VV, iV, lV)
+     async function Qi(ii, ui, Ui, ei) {
+       const Wi = await Ri.d.makeSocialApiRequest("/social/creator-sales/of-sku", ii, {
+         schematicId: ui,
+         sku: Ui,
+         before: ei
+       }, {
+         retries: 2
+       });
+       if ("ok" !== Wi.outcome) throw new Error(`Creator sku sales answered ${Wi.outcome}`);
+       return Wi.page
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L151-L152` → after: `L1837-L1850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1837-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1837-L1850) · [Before (L151-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L151-L152)

```diff
-     function IV(VV) {
-       return dV(VV, fV, KV)
+     function zi(ii, ui) {
+       const {
+         userContext: Ui,
+         isUserContextUpdating: ei
+       } = (0, Wi.d)();
+       return (0, mi.g)((async () => {
+         const ui = await Ri.d.makeSocialApiRequest("/social/creator-payout/progress", Ui, void 0 === ii ? {} : {
+           ownerDbId: ii
+         }, {
+           retries: 2
+         });
+         if ("ok" !== ui.outcome) throw new Error(`Creator payout progress answered ${ui.outcome}`);
+         return ui.progress
+       }), [Ui, ii], ui && !ei, "Failed to load creator payout progress")
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L155-L165` → after: `L1853-L1888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1853-L1888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1853-L1888) · [Before (L155-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L155-L165)

```diff
-     function dV(VV, GV, FV) {
-       const iV = XV((0, kV.d)(GV)),
-         lV = VV => {
-           return GV = XV(VV), kV = iV, (Math.max(GV, kV) + .05) / (Math.min(GV, kV) + .05) >= FV;
-           var GV, kV
-         },
-         fV = (0, kV.d)(VV);
-       if (lV(fV)) return VV;
-       for (let KV = 5; KV < 100; KV += 5) {
-         const VV = (0, kV.d)((0, kV.f)(fV.map((VV => VV + (255 - VV) * KV / 100))));
-         if (lV(VV)) return (0, kV.f)(VV)
+     function Yi(ii) {
+       const {
+         userContext: ui,
+         isUserContextUpdating: Ui
+       } = (0, Wi.d)(), [Gi, Ii] = (0, mi.h)((async () => await async function(ii, ui) {
+         const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/list", ii, {
+           schematicId: ui
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ui.outcome) throw new Error(`Creator products answered ${Ui.outcome}`);
+         return {
+           schematicId: ui,
+           ownerDbId: Ui.ownerDbId,
+           products: Ui.products
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L170-L175` → after: `L1892-L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1892-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1892-L1913) · [Before (L170-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L170-L175)

```diff
-     function XV(VV) {
-       const [GV, FV, kV] = VV.map((VV => {
-         const GV = VV / 255;
-         return GV <= .03928 ? GV / 12.92 : ((GV + .055) / 1.055) ** 2.4
-       }));
-       return .2126 * GV + .7152 * FV + .0722 * kV
+     function di(ii, ui) {
+       const {
+         userContext: Ui,
+         isUserContextUpdating: Gi
+       } = (0, Wi.d)(), [Ii, vi] = (0, mi.h)((async () => await async function(ii, ui) {
+         const Ui = await Ri.d.makeSocialApiRequest("/social/creator-products/games", ii, void 0 === ui ? {} : {
+           ownerDbId: ui
+         }, {
+           retries: 2
+         });
+         if ("ok" !== Ui.outcome) throw new Error(`Creator product games answered ${Ui.outcome}`);
+         return Ui.games
+       }(Ui, ii)), [Ui, ii], ui && !Gi, "Failed to load creator products");
+       return {
+         state: Ii,
+         onProduct: (0, ei.useCallback)((ii => {
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L178` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1916) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L178)

```diff
-   10269: (VV, GV, FV) => {
+   10220: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L183-L226` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1920) · [Before (L183-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L183-L226)

```diff
-     var kV = FV(7623),
-       iV = FV(1565),
-       lV = FV(1979),
-       fV = FV(7053),
-       KV = FV(1444);
- 
-     function yV(VV) {
-       let {
-         title: GV,
-         owner: FV,
-         goBack: yV,
-         children: IV
-       } = VV;
-       const {
-         t: dV
-       } = (0, iV.D)();
- ... (28 more removed lines; see GitHub link above)
+     var ei = Ui(1470);
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L228-L234` → after: `L1922-L1929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1922-L1929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1922-L1929) · [Before (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L228-L234)

```diff
-     function IV(VV) {
-       let {
-         children: GV
-       } = VV;
-       return (0, KV.jsx)("div", {
-         className: "MatchListPageMessage",
-         children: GV
+     function Ri(ii, ui) {
+       const Ui = new Date(ui).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
+       return (0, ei.g)(ii, "creatorPayout:salesTitle", ui, {
+         day: "numeric",
+         month: "short",
+         year: Ui,
+         hour: "2-digit",
+         minute: "2-digit"
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L238` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1933) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L238)

```diff
-   10290: (VV, GV, FV) => {
+   10185: (ii, ui, Ui) => {
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L242` → after: `L1937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1937) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L242)

```diff
-       h: () => jV
+       k: () => li
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L244-L254` → after: `L1939-L1940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1939-L1940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1939-L1940) · [Before (L244-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L244-L254)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(10263),
-       lV = FV(1565),
-       fV = FV(1863),
-       KV = FV(1996),
-       yV = FV(1979),
-       IV = FV(1897),
-       dV = FV(10242),
-       XV = FV(10237),
-       MV = FV(1444);
+     var ei = Ui(1294),
+       Ri = Ui(2038);
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L257-L288` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1943) · [Before (L257-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L257-L288)

```diff
-       let {
-         clips: GV,
-         saver: FV,
-         goTo: fV,
-         openFullList: yV
-       } = VV;
-       const {
-         t: IV
-       } = (0, lV.D)(), [dV, XV] = (0, kV.useState)(!1), LV = jV(GV);
-       if (0 === LV.length) return null;
-       const eV = LV.length > iV.g && !dV;
-       return (0, MV.jsxs)("div", {
-         className: "ProfileMatchList PlayerProfileSavedMatches",
-         children: [(0, MV.jsx)("div", {
-           className: "ProfileMatchListTitle SmallTextBold",
-           children: IV("matchHistory:savedMatches")
- ... (16 more removed lines; see GitHub link above)
+       return (0, Ri.w)((0, ei.b)(ii), "monetise")
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L292-L295` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1947) · [Before (L292-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L292-L295)

```diff
-       const {
-         removed: GV
-       } = (0, dV.n)();
-       return VV.filter((VV => !GV.has(VV.key)))
+       return `${Ri.A.monetise}/${encodeURIComponent(ii)}`
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L297-L380` → after: `L1949-L1953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1949-L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1949-L1953) · [Before (L297-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L297-L380)

```diff
- 
-     function RV(VV) {
-       let {
-         clips: GV,
-         saver: FV,
-         goTo: iV
-       } = VV;
-       const {
-         t: LV,
-         selectedLanguage: jV
-       } = (0, lV.D)(), [RV, eV] = (0, kV.useState)(new Set), [gV] = (0, kV.useState)(Date.now), YV = (0, lV.p)(jV.code, "homePage:profileTimeAgo");
-       return (0, MV.jsx)("div", {
-         className: "MatchHistoryRows",
-         children: GV.map((VV => {
-           const GV = (0, XV.y)(VV.game);
-           return (0, MV.jsxs)("div", {
- ... (68 more removed lines; see GitHub link above)
+     const li = "/docs/how-to-monetise-your-game"
+   },
+   10198: (ii, ui, Ui) => {
+     function ei(ii, ui, Ui, ei) {
+       return Ui && ei ? ii("creatorPayout:buyerYou") : null !== ui && void 0 !== ui ? ui : ii("creatorPayout:buyerDeleted")
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L383-L385` → after: `L1959-L1961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1959-L1961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1959-L1961) · [Before (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L383-L385)

```diff
-   10282: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => OV
+   8144: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L387-L405` → after: `L1963-L1964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1963-L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1963-L1964) · [Before (L387-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L387-L405)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(10242),
-       fV = FV(2645),
-       KV = FV(1422),
-       yV = FV(1565),
-       IV = FV(1897),
-       dV = FV(1988),
-       XV = FV(2043),
-       MV = FV(1979),
-       LV = FV(1472),
-       jV = FV(4987),
-       RV = FV(10269),
-       eV = FV(7641),
-       gV = FV(10278),
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(80);
+     let Ri = null;
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L408-L426` → after: `L1967-L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1967-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1967-L1968) · [Before (L408-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L408-L426)

```diff
-       var VV;
-       const {
-         t: GV
-       } = (0, yV.D)(), FV = (0, XV.useNavigatePreserveSearch)(), OV = (0, iV.o)(), {
-         urlId: tV = ""
-       } = (0, iV.r)(), {
-         userContext: qV,
-         isUserContextUpdating: AV
-       } = (0, LV.e)(), [TV, cV] = (0, kV.useState)({
-         status: "loading"
-       }), [pV, aV] = (0, kV.useState)(0), BV = (0, lV.n)().version, mV = (0, kV.useRef)(null);
-       (0, kV.useEffect)((() => {
-         fV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), KV.f.close({
-           gameState: "landingPage"
- ... (3 more removed lines; see GitHub link above)
+       const [ii, ui] = (0, ei.useState)(null);
+       return (0, ei.useEffect)((() => {
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L428-L444` → after: `L1970-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1970-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1970-L1971) · [Before (L428-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L428-L444)

```diff
-         const GV = mV.current,
-           FV = null !== GV && GV.urlId === tV && GV.userContext === qV && GV.attempt === pV;
-         return mV.current = {
-           urlId: tV,
-           userContext: qV,
-           attempt: pV
-         }, cV((VV => FV && "loaded" === VV.status ? VV : {
-           status: "loading"
-         })), BV > 0 && jV.e.invalidate({
-           urlId: tV
-         }), jV.e.get(qV, {
-           urlId: tV
-         }).then((GV => {
-           VV || cV({
-             status: "loaded",
-             profile: GV
- ... (1 more removed lines; see GitHub link above)
+         return Ri ??= Promise.all([Ui.e(101), Ui.e(103), Ui.e(102), Ui.e(104), Ui.e(100), Ui.e(39), Ui.e(179)]).then((() => Ui(42965))), Ri.then((Ui => {
+           ii || ui(Ui)
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L446-L448` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1973) · [Before (L446-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L446-L448)

```diff
-           console.warn("Failed to load the profile of a Saved matches page", GV), VV || cV((VV => FV && "loaded" === VV.status ? VV : {
-             status: "failed"
-           }))
+           console.error("Could not load the default textures", ii), Ri = null
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L452-L492` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1977) · [Before (L452-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L452-L492)

```diff
-       }), [tV, qV, AV, pV, BV]);
-       const DV = "loaded" !== TV.status || AV ? null : TV.profile,
-         CV = null !== (VV = null === DV || void 0 === DV ? void 0 : DV.player.name) && void 0 !== VV ? VV : null,
-         UV = null !== CV && qV.getPlayerName().toLowerCase() === CV.toLowerCase(),
-         JV = null === DV ? null : (0, YV.Q)(DV),
-         EV = (0, wV.h)(null !== JV && void 0 !== JV ? JV : []),
-         uV = (0, eV.j)(OV.pathname);
-       return (0, oV.jsxs)(RV.e, {
-         title: GV("matchHistory:savedMatches"),
-         owner: null === CV || UV ? null : CV,
-         goBack: () => {
-           const VV = (0, XV.getPreviousLocation)();
-           AV ? (0, XV.navigateToHomePage)() : null === VV || VV.startsWith("/play") ? FV(uV) : FV(-1)
-         },
-         children: ["failed" === TV.status && (0, oV.jsxs)(RV.b, {
-           children: [(0, oV.jsx)(IV.e, {
- ... (25 more removed lines; see GitHub link above)
+       }), []), ii
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L495-L541` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1980) · [Before (L495-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L495-L541)

```diff
-   10203: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => jV,
-       h: () => LV,
-       i: () => MV,
-       m: () => dV,
-       p: () => XV
-     });
-     var kV = FV(10212),
-       iV = FV(453),
-       lV = FV(2019),
-       fV = FV(130),
-       KV = FV(1475),
-       yV = FV(10210);
-     const IV = "~potg";
- 
- ... (31 more removed lines; see GitHub link above)
+   9990: (ii, ui, Ui) => {
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L543-L546` → after: `L1982-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1982-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1982-L1989) · [Before (L543-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L543-L546)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
-       if (null === GV) return VV;
-       const FV = new URL(VV, window.location.origin);
-       return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
+       let ui = Wi[ii];
+       const Ui = ii.split(" ");
+       if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
+         const ii = Ui.join(" "),
+           ei = Ri[ii];
+         ei && (ui = ei)
+       }
+       return ui
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L548-L556` → after: `L1991-L2124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1991-L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L1991-L2124) · [Before (L548-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L548-L556)

```diff
-     async function jV(VV) {
-       (0, yV.g)(yV.b.matchDownloading);
-       try {
-         return {
-           bytes: await lV.e.getMatchReplay(await KV.userContextManager.getCurrentUserContext(), VV),
-           source: {
-             fileName: VV.slice(VV.lastIndexOf("/") + 1),
-             matchKey: VV
-           }
+     Ui.d(ui, {
+       d: () => Wi,
+       f: () => ei
+     });
+     const Ri = {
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
+ ... (118 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L558-L564` → after: `L2126-L2181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2126-L2181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2126-L2181) · [Before (L558-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L558-L564)

```diff
-       } catch (GV) {
-         const VV = GV instanceof iV.e && 435 === GV.httpCode && (0, kV.g)(GV.responseBody) ? yV.b.matchNotKept : yV.b.matchDownloadFailed;
-         throw new Error(VV.text, {
-           cause: GV
-         })
-       } finally {
-         (0, yV.e)(yV.b.matchDownloading)
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
+ ... (40 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L568` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2185) · [Before (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L568)

```diff
-   10210: (VV, GV, FV) => {
+   9974: (ii, ui, Ui) => {
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L572-L573` → after: `L2188-L2191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2188-L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2188-L2191) · [Before (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L572-L573)

```diff
-       g: () => dV,
-       h: () => yV
+       h: () => zi,
+       i: () => Zi,
+       l: () => Si,
+       p: () => Pi
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L575-L687` → after: `L2193-L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2193-L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2193-L2199) · [Before (L575-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L575-L687)

```diff
-     var kV = FV(27);
-     const iV = 1500,
-       lV = 1e3,
-       fV = {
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
+     var ei = Ui(9982),
+       Ri = Ui(9997),
+       Wi = Ui(9990),
+       mi = Ui(159);
+     const li = new Set(["Air", "Unloaded", "temp"]),
+       Gi = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
+       Ii = new Set(ei.g);
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L690` → after: `L2202-L2203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2202-L2203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2202-L2203) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L690)

```diff
-       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+       var ui;
+       return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L694` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2207) · [Before (L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L694)

```diff
-       kV.i.wX("hideBottomMessage", VV.text)
+       return Ii.has(ii)
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L698-L704` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2211) · [Before (L698-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L698-L704)

```diff
-       var GV;
-       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
-       kV.i.wX("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: FV,
-         type: VV.type
-       })
+       return vi(ii) || Si(ii)
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L706-L707` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2213-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2213-L2214) · [Before (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L706-L707)

```diff
-   },
-   7907: (VV, GV, FV) => {
+     const Di = ["SuperGem", "MemberCore"];
+ 
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L709` → after: `L2216-L2221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2216-L2221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2216-L2221) · [Before (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L709)

```diff
-       return `#${[0,1,2].map((GV=>Math.round(Math.min(255,Math.max(0,VV[GV]))).toString(16).padStart(2,"0"))).join("")}`
+       return Di.includes(ii)
+     }
+     let Xi = null;
+ 
+     function Qi() {
+       return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L713` → after: `L2225-L2226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2225-L2226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2225-L2226) · [Before (L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L713)

```diff
-       return [parseInt(VV.slice(1, 3), 16), parseInt(VV.slice(3, 5), 16), parseInt(VV.slice(5, 7), 16)]
+       var ui, Ui;
+       return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L720` → after: `L2229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2229) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L720)

```diff
-   10212: (VV, GV, FV) => {
+   9952: (ii, ui, Ui) => {
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L725` → after: `L2235-L2241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2235-L2241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2235-L2241) · [Before (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L725)

```diff
-       i: () => MV
+       j: () => Ii,
+       n: () => vi,
+       o: () => mi,
+       q: () => Gi,
+       r: () => ei,
+       s: () => Zi,
+       u: () => Wi
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L727-L729` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2243-L2244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2243-L2244) · [Before (L727-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L727-L729)

```diff
-     const kV = {
-       reason: "matchNotKept"
-     };
+     const ei = 32,
+       Ri = new RegExp(`^[a-z0-9_]{1,${ei}}$`);
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L732` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2247) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L732)

```diff
-       return "object" === typeof VV && null !== VV && VV.reason === kV.reason
+       return "string" === typeof ii && Ri.test(ii)
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L734-L737` → after: `L2249-L2266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2249-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2249-L2266) · [Before (L734-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L734-L737)

```diff
-     const lV = "replays/m/",
-       fV = 7776e6,
-       KV = "A-Za-z0-9_",
-       yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     const mi = 40,
+       li = 200,
+       Gi = {
+         product: {
+           min: 250,
+           max: 1e4
+         },
+         membership: {
+           min: 1,
+           max: 10
+         }
+       },
+       Ii = {
+         product: 30,
+         membership: 5
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L740` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2269) · [Before (L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L740)

```diff
-       return "string" === typeof VV && yV.test(VV)
+       return void 0 !== ii.draft && null !== ii.draft && "rejected" !== ii.status
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L747-L749` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2273) · [Before (L747-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L747-L749)

```diff
-       return IV(VV) || function(VV) {
-         return "string" === typeof VV && XV.test(VV)
-       }(VV)
+       return void 0 === ii.live || null === ii.live
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L751` → after: `L2275-L2294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L2275-L2294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/127.js#L2275-L2294) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/127.js#L751)

```diff
-   }
+     const Zi = 50
+   },
+   9982: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => ei,
+       g: () => Ri
+     });
+     const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10132: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri,
+       h: () => Wi
+     });
+     var ei = Ui(10042);
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128];
+ export const ids = [128, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   7931: (VV, GV, FV) => {
+   55089: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L6-L7)

```diff
-       d: () => UV,
-       e: () => CV
+       b: () => Di,
+       e: () => Pi,
+       h: () => Si,
+       l: () => Ii,
+       p: () => mi,
+       s: () => vi,
+       t: () => li
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L9-L33` → after: `L14-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L14-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L14-L45) · [Before (L9-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L9-L33)

```diff
-     var kV = FV(7934),
-       iV = FV(481);
-     const lV = 120,
-       fV = 260,
-       KV = 1.15,
-       yV = 1.2,
-       IV = 2,
-       dV = 1.08,
-       XV = .8,
-       MV = .95,
-       LV = 8,
-       jV = "[\"')\\]\u300d\u300f\uff09]*",
-       RV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jV}$`),
-       eV = new RegExp(`[?\uff1f]${jV}$`),
-       gV = new RegExp(`[!\uff01]${jV}$`),
-       YV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (9 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(55055),
+       Wi = Ui(55068);
+     const mi = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new Ri.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (ii => {
+           this.setStatus(ii)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = ii => (this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+         })
+       }
+       setStatus(ii) {
+         this.status = ii;
+         for (const ui of this.listeners) ui()
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L38-L46` → after: `L50-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L50-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L50-L60) · [Before (L38-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L38-L46)

```diff
-       if (oV.test(VV)) return 1;
-       const FV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         kV = FV.replace(/[^0-9]/g, "");
-       if (kV.length > 0 && !/\p{L}/u.test(FV)) return Math.min(kV.length, 4);
-       const iV = null !== (GV = FV.match(tV)) && void 0 !== GV ? GV : [];
-       if (0 === iV.length) {
-         var lV, fV;
-         const VV = null !== (lV = null === (fV = FV.match(/\p{L}/gu)) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0;
-         return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), LV)
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (ii.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,Wi.c)((null!==(ui=ii.availableFrom)&&void 0!==ui?ui:Ui)-Ui)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${Gi(ii,Ui)}`;
+         case "ok":
+         case "unavailable":
+           return null
```

#### 6. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L54` → after: `L65-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L65-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L65-L85) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L54)

```diff
-       return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       var ui;
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (ii.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (ui = ii.availableFrom) && void 0 !== ui ? ui : 0) > Ui;
+         case "noUsageLeft":
+           return ii.resetsAt > Ui;
+         case "ok":
+         case "unavailable":
+           return !1
+       }
+     }
+ 
+     function Si(ii) {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L58-L59` → after: `L89-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L89-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L89-L150) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L58-L59)

```diff
-       const GV = VV.replace(/[^\p{L}]/gu, "");
-       return GV.length >= 2 && GV === GV.toUpperCase() && GV !== GV.toLowerCase()
+       var ui, Ui;
+       const ei = null === ii ? "" : null !== (ui = Ii(ii)) && void 0 !== ui ? ui : "ok" === ii.availability ? (0, Wi.v)(ii) : "";
+       return null !== (Ui = Pi(ii)) && void 0 !== Ui ? Ui : `Bloxd's own AI. ${ei}`.trim()
+     }
+   },
+   55046: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Xi,
+       d: () => zi,
+       g: () => qi,
+       i: () => Oi,
+       k: () => Yi,
+       n: () => di,
+       o: () => ti,
+       p: () => Qi,
+       t: () => Zi,
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L64-L142` → after: `L155-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L155-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L155-L181) · [Before (L64-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L64-L142)

```diff
-       const LV = GV && (0, kV.g)(GV),
-         jV = null !== (FV = null === LV || void 0 === LV ? void 0 : LV.syllableMs) && void 0 !== FV ? FV : kV.c,
-         wV = function(VV) {
-           const GV = [];
-           for (const kV of (0, iV.Vc)(VV))
-             if ("string" === typeof kV)
-               for (const VV of kV.split(/(\s+)/)) {
-                 if ("" === VV) continue;
-                 if (/^\s+$/.test(VV)) {
-                   GV.push({
-                     kind: "space",
-                     text: VV
-                   });
-                   continue
-                 }
-                 if (!oV.test(VV)) {
- ... (63 more removed lines; see GitHub link above)
+       const ei = null === (Ui = ii.headers.get(ui)) || void 0 === Ui ? void 0 : Ui.trim();
+       return void 0 !== ei && /^\d+$/.test(ei) ? Number(ei) : null
+     }
+ 
+     function li(ii) {
+       var ui;
+       const Ui = null !== (ui = mi(ii, "retry-after")) && void 0 !== ui ? ui : mi(ii, "ratelimit-reset");
+       return null === Ui ? null : 1e3 * Ui
+     }
+ 
+     function Gi(ii, ui) {
+       return `${function(ii){var ui;if("string"===typeof ii)return ii;if(429!==ii.status)return`http-${ii.status}`;if(Wi(null!==(ui=li(ii))&&void 0!==ui?ui:0))return"yearly-limit";const Ui=mi(ii,"retry-after");return null===Ui?"busy":`busy-ra${Ui}`}(ui)}__${ii.replace(/[^A-Za-z0- … [truncated]
+     }
+     new class {
+       constructor(ii) {
+         this.loadReporter = ii, this.reportedCodes = new Set
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L145-L154` → after: `L193-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L193-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L193-L199) · [Before (L145-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L145-L154)

```diff
-         pieces: wV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
-           kind: "icon",
-           icon: VV.text,
-           delayMs: VV.delayMs
-         } : {
-           kind: "word",
-           text: VV.text,
-           delayMs: VV.delayMs
-         })),
-         blips: aV
+         format: null !== (ui = ii.callFormat) && void 0 !== ui ? ui : "simple",
+         nativeTools: !0 === ii.nativeTools
+       }
+     }
+     class Xi extends Error {
+       constructor(ii, ui) {
+         super(`World Code AI ${ii}`), this.reason = ii, this.why = ui
```

#### 10. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L162-L164` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L204-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L204-L227) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L162-L164)

```diff
-       if ("string" === typeof VV) return VV;
-       const GV = BV.f.get().getCurrentLanguageCode();
-       return (0, aV.w)(GV, VV.translationKey, (0, aV.s)(VV.params, mV.b.shown))
+       switch (ii) {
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
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L168-L172` → after: `L231-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L231-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L231-L276) · [Before (L168-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L168-L172)

```diff
-       const GV = void 0 === VV.voice ? null : (0, kV.i)(VV.voice),
-         FV = GV && (0, kV.g)(GV);
-       return {
-         plan: pV(DV(VV.line), FV),
-         synth: FV
+       return "mcp" === ii ? "simple" : ii
+     }
+ 
+     function di(ii, ui, Ui, ei) {
+       let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return si(ii, ui, Ui, Yi(ei), Ri).answer
+     }
+ 
+     function si(ii, ui, Ui, Ri, Wi) {
+       const mi = Ui.flatMap((ii => {
+         const ui = (0, Pi.j)(ii.name, ii.args);
+         return null === ui ? [] : [(0, Di.k)((0, ei.c)(Ri), ui.name, ui.args)]
+       }));
+       let li = !1;
+       return 0 !== mi.length || 0 !== (0, Pi.n)(ii, Ri).length || ii.includes("```") || (mi.push(...Wi ? [] : (0, Pi.b)(ui, Ri, Ii.w)), li = mi.length > 0), {
+         answer: [ii, ...mi].join("\n\n").trim(),
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L177-L181` → after: `L281-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L281-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L281-L311) · [Before (L177-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L177-L181)

```diff
-       const GV = [];
-       let FV = [];
-       for (const [iV, lV] of VV.entries()) {
-         var kV;
-         "space" === lV.kind && (" " !== lV.text || "icon" !== (null === (kV = VV[iV + 1]) || void 0 === kV ? void 0 : kV.kind)) ? (FV.length > 0 && GV.push(FV), GV.push([lV]), FV = []) : FV.push(lV)
+       return ii.map((ii => ({
+         type: "function",
+         function: {
+           name: ii.name,
+           description: ii.description,
+           parameters: ii.inputSchema
+         }
+       })))
+     }
+ 
+     function Ti(ii, ui, Ui, ei, Ri) {
+       var Wi;
+       let mi = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         li = ui;
+       var Gi;
+       ii.nativeTools && mi && (li = null !== (Gi = function(ii) {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L183` → after: `L313-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L313-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L313-L317) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L183)

```diff
-       return FV.length > 0 && GV.push(FV), GV
+     }
+ 
+     function qi(ii) {
+       const ui = ii.trim();
+       return ui.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(ui) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(ui) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L186` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L320) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L186)

```diff
-   65199: (VV, GV, FV) => {
+   55052: (ii, ui, Ui) => {
```

#### 15. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L188` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L322) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L188)

```diff
-       d: () => YG
+       b: () => vi
```

#### 16. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L190-L234` → after: `L324-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L324-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L324-L330) · [Before (L190-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L190-L234)

```diff
-     var kV = FV(44171),
-       iV = FV(3972),
-       lV = FV(9884),
-       fV = FV(9799);
-     const KV = lV.q.map((VV => {
-         const GV = (0, lV.o)(VV.source, VV.reach).map((VV => fV.l[VV].id)),
-           FV = "water" === VV.family;
-         return Object.freeze({
-           name: VV.kind,
-           family: VV.family,
-           reach: VV.reach,
-           stepTicks: FV ? 5 : 10,
-           slopeDistance: FV ? 4 : 2,
-           sourceId: fV.l[VV.source].id,
-           fallingId: fV.l[(0, lV.k)(VV.source)].id,
-           flowingIds: Object.freeze(GV),
- ... (29 more removed lines; see GitHub link above)
+     var ei = Ui(55061),
+       Ri = Ui(55055);
+     const Wi = 15e3,
+       mi = ei.b;
+     let li = [],
+       Gi = 0,
+       Ii = null;
```

#### 17. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L237-L249` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L333) · [Before (L237-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L237-L249)

```diff
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LV() + 1,
-         GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.i,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lV.e;
-       const kV = new Uint8Array(VV);
-       for (const lV of KV) {
-         const fV = ("water" === lV.family ? 1 : 2) << 4,
-           KV = GV && "water" === lV.family ? 128 : 0,
-           IV = fV | KV | XV(lV.family, GV);
-         for (const GV of [lV.stillId, lV.sourceId]) GV < VV && (kV[GV] = IV);
-         for (const GV of [lV.fallingId, ...lV.flowingIds]) GV < VV && (kV[GV] = FV ? fV | KV | 64 | ("flowing" !== (iV = yV.get(GV)).state ? 0 : 2 + Math.round(12 * iV.distance / iV.kind.reach)) : IV)
-       }
-       var iV;
-       return kV
+       Gi += 1, Si()
```

#### 18. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L253-L255` → after: `L337-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L337-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L337-L375) · [Before (L253-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L253-L255)

```diff
-       let VV = 0;
-       for (const GV of KV) VV = Math.max(VV, GV.stillId, GV.sourceId, GV.fallingId, ...GV.flowingIds);
-       return VV
+       Ii ??= setTimeout((() => {
+         Pi()
+       }), Wi)
+     }
+     async function Pi() {
+       null !== Ii && (clearTimeout(Ii), Ii = null);
+       const ii = li.slice(0, mi);
+       li = li.slice(mi), li.length > 0 && (Ii = setTimeout((() => {
+         Pi()
+       }), Wi));
+       const ui = Gi;
+       if (Gi = 0, 0 !== ii.length || 0 !== ui) try {
+         await (0, Ri.postToGameServer)("/ai-helper/usage", {
+           calls: ii,
+           pastes: ui
+         })
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L260-L325` → after: `L378-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L378-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L378-L426) · [Before (L260-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L260-L325)

```diff
-       constructor() {
-         this.bounds = new Int32Array(6 * RV.j), this.next = new Float64Array(4 * RV.j), this.sent = new Float64Array(4 * RV.j), this.PJ = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       EX(VV, GV, FV, kV, iV) {
-         this.midX = VV + kV / 2, this.midY = GV + iV / 2, this.midZ = FV + kV / 2;
-         const lV = this.bounds;
-         for (let fV = 0; fV < lV.length; fV += 6) lV[fV] = lV[fV + 1] = lV[fV + 2] = 2147483647, lV[fV + 3] = lV[fV + 4] = lV[fV + 5] = -2147483648
-       }
-       add(VV, GV, FV, kV) {
-         const iV = (VV >= this.midX ? 1 : 0) | (FV >= this.midY ? 2 : 0) | (kV >= this.midZ ? 4 : 0),
-           lV = this.bounds,
-           fV = 6 * iV;
-         lV[fV] = Math.min(lV[fV], VV), lV[fV + 1] = Math.min(lV[fV + 1], GV), lV[fV + 2] = Math.min(lV[fV + 2], kV), lV[fV + 3] = Math.max(lV[fV + 3], VV), lV[fV + 4] = Math.max(lV[fV + 4], FV), lV[fV + 5] = Math.max(lV[fV + 5], kV)
-       }
-       finish(VV) {
-         const GV = this.bounds,
- ... (50 more removed lines; see GitHub link above)
+       constructor(ii, ui, Ui, Ri) {
+         let Wi;
+         this.path = ii, this.botName = ui, this.onStatus = Ui, this.pending = null, ei.h.subscribe("userContextUpdated", (ii => {
+           let {
+             whamm: ui
+           } = ii;
+           void 0 !== Wi && ui !== Wi && Ri(), Wi = ui
+         }))
+       }
+       run() {
+         let {
+           fresh: ii
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return ii && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= Ri(this.path, {}).then((ii => (this.onStatus(ii), ii))).catch((ii => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, ii), null))).finally((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L327-L330` → after: `L428-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L428-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L428-L445) · [Before (L327-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L327-L330)

```diff
-         ...qV,
-         life: [wV, wV],
-         lift: -24,
-         hold: .7
+         ovh: {
+           name: Gi,
+           temperature: .6,
+           nativeTools: !0,
+           callFormat: "qwenXml"
+         },
+         deepseek: {
+           name: Gi,
+           temperature: 1,
+           nativeTools: !0,
+           callFormat: "deepseek"
+         },
+         openai: {
+           name: Gi,
+           temperature: 1,
+           nativeTools: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L334` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L449) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L334)

```diff
-       return Math.sqrt(2 * (VV / 4 - oV) / 24)
+       return Ii[null !== ii && void 0 !== ii ? ii : "ovh"]
```

#### 22. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L338-L339` → after: `L455-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L455-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L455-L460) · [Before (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L338-L339)

```diff
-       const GV = fV.l[VV];
-       return 0 !== VV && !GV.model && !GV.gM && !GV.transTex
+       if ("deepseek" !== ii) return !0;
+       try {
+         return "undefined" !== typeof window && "1" === window.localStorage.getItem(Pi)
+       } catch {
+         return !1
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L355-L360` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L464-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L464-L466) · [Before (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L355-L360)

```diff
-       return {
-         xs: new Int32Array(YV),
-         ys: new Int32Array(YV),
-         zs: new Int32Array(YV),
-         ceilings: new Uint16Array(YV)
-       }
+       try {
+         window.localStorage.setItem(Pi, "1")
+       } catch {}
```

#### 24. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L362-L459` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L468-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L468-L473) · [Before (L362-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L362-L459)

```diff
-     class CV {
-       constructor(VV, GV) {
-         this.lava = VV, this.fluidColumn = GV, this.hang = new jV.h(qV, 4, BV), this.land = new jV.h(aV, 4, BV), this.falls = Array.from({
-           length: 33
-         }, ((VV, GV) => new jV.h(function(VV) {
-           if (0 === VV) return AV;
-           const GV = TV(VV) + .05;
-           return {
-             ...AV,
-             life: [GV, GV],
-             hold: .9
-           }
-         }(GV), 4, BV))), this.live = DV(), this.count = 0, this.next = DV(), this.seen = 0, this.budget = 0, this.drips = Array.from({
-           length: 4
-         }, (() => ({
-           phase: mV.Free,
- ... (82 more removed lines; see GitHub link above)
+ 
+     function Xi() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(Si)
+       } catch {
+         return !1
```

#### 25. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L462` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L476) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L462)

```diff
-     class UV {
+     const Qi = new class {
```

#### 26. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L464-L465` → after: `L478-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L478-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L478-L495) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L464-L465)

```diff
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.marginMs = VV, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new li.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", Gi, (ii => {
+           this.setStatus(ii)
+         }), (() => {
+           this.update({
+             status: null
+           })
+         })), this.getState = () => this.state, this.subscribe = ii => (this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+         }), this.state = {
+           picked: Xi(),
+           status: null,
+           canBuySuperRank: null,
+           holdsSuperGems: null
+         }, Wi.r.subscribe((() => {
+           null !== Wi.r.getState().selected && this.state.picked && this.update({
+             picked: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L467-L468` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L497-L499) · [Before (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L467-L468)

```diff
-       get isIn() {
-         return this.in
+       isAnswering() {
+         var ii;
+         return this.state.picked && "ok" === (null === (ii = this.state.status) || void 0 === ii ? void 0 : ii.availability)
```

#### 28. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L470-L479` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L501-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L501-L504) · [Before (L470-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L470-L479)

```diff
-       update(VV, GV, FV) {
-         if (VV === this.in) return !1;
-         if (this.in = VV, VV) {
-           const VV = FV - this.outSinceMs;
-           return this.fresh = Number.isNaN(VV) || VV >= 1e3 - this.marginMs, this.inSinceMs = FV, !1
-         }
-         const kV = FV - this.inSinceMs;
-         this.outSinceMs = FV;
-         const iV = this.marginMs;
-         return GV && kV >= 250 - iV && (this.fresh || kV >= 1500 - iV)
+       wD() {
+         Wi.r.select(null), this.update({
+           picked: !0
+         })
```

#### 29. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L481-L482` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L506-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L506-L509) · [Before (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L481-L482)

```diff
-       reset() {
-         this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 30. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L484-L487` → after: `L511-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L511-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L511-L516) · [Before (L484-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L484-L487)

```diff
-     }
-     class JV {
-       constructor() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       setStatus(ii) {
+         const ui = this.state.picked && Ti(ii, this.state) && Di(ii.provider);
+         this.update({
+           status: ii,
+           picked: ui
+         })
```

#### 31. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L489-L490` → after: `L518-L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L518-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L518-L521) · [Before (L489-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L489-L490)

```diff
-       get isIn() {
-         return this.held
+       setCanBuySuperRank(ii) {
+         this.updateBuying({
+           canBuySuperRank: ii
+         })
```

#### 32. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L492-L493` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L523-L526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L523-L526) · [Before (L492-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L492-L493)

```diff
-       get busy() {
-         return this.held || this.inSinceMs !== 1 / 0
+       setHoldsSuperGems(ii) {
+         this.updateBuying({
+           holdsSuperGems: ii
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L495-L496` → after: `L528-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L528-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L528-L538) · [Before (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L495-L496)

```diff
-       update(VV, GV, FV) {
-         return VV ? (this.outSinceMs = -1 / 0, this.redip && FV - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = FV), FV - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = … [truncated]
+       updateBuying(ii) {
+         const {
+           status: ui
+         } = this.state, Ui = {
+           ...this.state,
+           ...ii
+         };
+         this.update({
+           ...ii,
+           picked: this.state.picked && (null === ui || Ti(ui, Ui))
+         })
```

#### 34. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L498-L499` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L540-L541) · [Before (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L498-L499)

```diff
-       lift(VV) {
-         this.reset(), this.redip = !0, this.dryFromMs = VV
+       refresh(ii) {
+         return this.statusRequest.run(ii)
```

#### 35. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L501-L502` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L543-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L543-L551) · [Before (L501-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L501-L502)

```diff
-       reset() {
-         this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
+       update(ii) {
+         this.state = {
+           ...this.state,
+           ...ii
+         };
+         try {
+           window.sessionStorage.setItem(Si, this.state.picked ? "1" : "0")
+         } catch {}
+         for (const ui of this.listeners) ui()
```

#### 36. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L505-L619` → after: `L561-L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L561-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L561-L575) · [Before (L505-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L505-L619)

```diff
-     class EV {
-       constructor(VV, GV) {
-         this.localPlayerId = VV, this.lava = GV, this.hold = new JV, this.surface = new UV(100)
-       }
-       get isInside() {
-         return this.hold.isIn
-       }
-       get busy() {
-         return this.hold.busy
-       }
-       update(VV, GV) {
-         const FV = this.inLava(VV);
-         if (this.surface.update(FV, !0, GV) && this.hold.isIn) return this.hold.lift(GV), VV.setLavaMuffle(!1), !0;
-         const kV = !FV && this.hold.isIn && VV.isAlive(this.localPlayerId) && this.bodyInLava(VV);
-         return !!this.hold.update(FV, kV, GV) && (VV.setLavaMuffle(this.hold.isIn), !0)
-       }
- ... (99 more removed lines; see GitHub link above)
+     const Yi = "Get Hyper Rank to use Super Bot.xd.";
+ 
+     function di(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === ii) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (ii.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return Yi;
+         case "noUsageLeft":
+           return ii.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(ii,ui){const Ui=Math.ceil((ii-ui)/36e5);if(Ui<=24)return Ui<=1?"within the hour":`in ${Ui} hours`;return`in ${fi(ii-ui)}`}(ii.resetsAt,ui)}.` : Yi;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
```

#### 37. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L627-L628` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L579-L580) · [Before (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L627-L628)

```diff
-     function nV() {
-       return !0
+     function si(ii) {
+       return null !== ii && !ii.isSuper && "noUsageLeft" === ii.availability
```

#### 38. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L631-L632` → after: `L583-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L583-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L583-L589) · [Before (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L631-L632)

```diff
-     function xV(VV, GV, FV, kV) {
-       return (VV - kV[0]) ** 2 + (GV - kV[1]) ** 2 + (FV - kV[2]) ** 2
+     function Oi(ii, ui) {
+       var Ui;
+       let {
+         canBuySuperRank: ei,
+         holdsSuperGems: Ri
+       } = ui;
+       return (!1 !== ei || !0 === Ri) && (null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.usagePointsPerGem) && void 0 !== Ui ? Ui : 0) > 0
```

#### 39. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L636` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L593) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L636)

```diff
-       VV[0] = GV[0], VV[1] = GV[1], VV[2] = GV[2]
+       return Oi(ii, ui) && ("noUsageLeft" === ii.availability || "guest" === ii.availability || "tooNew" === ii.availability)
```

#### 40. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L639-L640` → after: `L596-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L596-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L596-L600) · [Before (L639-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L639-L640)

```diff
-     function NV(VV, GV, FV, kV) {
-       VV[0] = GV, VV[1] = FV, VV[2] = kV
+     function Ti(ii, ui) {
+       return "ok" === ii.availability || ti(ii, {
+         ...ui,
+         holdsSuperGems: !1 !== ui.holdsSuperGems
+       }) || !1 !== ui.canBuySuperRank && si(ii)
```

#### 41. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L644-L645` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L604) · [Before (L644-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L644-L645)

```diff
-       let [GV, FV] = VV;
-       return GV + Math.random() * (FV - GV)
+       return ti(ii.status, ii) || !0 === ii.canBuySuperRank && si(ii.status)
```

#### 42. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L710-L711` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L607-L608) · [Before (L710-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L710-L711)

```diff
-     function IG(VV, GV) {
-       return Math.ceil((GV * VV.life[1] + 1) * VV.count)
+     function gi(ii) {
+       return qi(ii) ? null : di(ii.status)
```

#### 43. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L718-L719` → after: `L611-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L611-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L611-L613) · [Before (L718-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L718-L719)

```diff
-     function jG(VV, GV, FV, kV, iV, lV, fV) {
-       VV.xs[GV] = FV, VV.ys[GV] = kV, VV.zs[GV] = iV, VV.blockIds[GV] = lV, VV.surfaceYs[GV] = fV
+     function ri(ii) {
+       const ui = ti(ii.status, ii) ? null : di(ii.status);
+       return null !== ui && void 0 !== ui ? ui : `Bloxd's better AI. ${ii.status?Hi(ii.status):""}`.trim()
```

#### 44. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L722-L729` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L616-L617) · [Before (L722-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L722-L729)

```diff
-     function RG() {
-       return {
-         xs: new Int32Array(QV),
-         ys: new Int32Array(QV),
-         zs: new Int32Array(QV),
-         blockIds: new Uint16Array(QV),
-         surfaceYs: new Float32Array(QV)
-       }
+     function ki(ii) {
+       return null === ii.status || null === gi(ii) ? ii.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : ii.status.isSuper || "unavailable" === ii.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L731-L827` → after: `L619-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L619-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L619-L621) · [Before (L731-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L731-L827)

```diff
-     class eG {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = VV, this.sounds = GV, this.lava = new Uint8Array(65536), this.fluidColumn = MV(), this.embers = new jV.h(GG, dG, lG), this.pops = new jV.h(FG, XG, fG), this.popSmoke = new jV.h(kG, MG, KG), this.smoke = new jV.h(iG, LG, yG), this.drips = new CV(this.l … [truncated]
-         for (const FV of function(VV) {
-             return KV.filter((GV => GV.family === VV)).flatMap((VV => [VV.stillId, VV.sourceId, VV.fallingId, ...VV.flowingIds]))
-           }("lava")) this.lava[FV] = 1;
-         this.eye = GV ? new EV(VV, this.lava) : null
-       }
-       get sourceCount() {
-         return this.count
-       }
-       drawNoParticles() {
-         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
-       }
-       onAfterRender(VV, GV) {
- ... (81 more removed lines; see GitHub link above)
+ 
+     function ji(ii) {
+       return ii.picked && null === gi(ii)
```

#### 46. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L830-L831` → after: `L624-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L624-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L624-L634) · [Before (L830-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L830-L831)

```diff
-     function gG(VV, GV, FV, kV, iV) {
-       return Math.min(VV + Math.min(GV / FV, kV) * iV, 2)
+     function ni(ii) {
+       return ii.picked && qi(ii)
+     }
+ 
+     function Vi(ii) {
+       const ui = ii.weeklyLeft < ii.minQuestionPoints ? 0 : ii.weeklyLeft;
+       return Math.round(ui + ii.bonusUsage)
+     }
+ 
+     function Hi(ii) {
+       return `Usage left: ${Vi(ii)}`
```

#### 47. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L835-L846` → after: `L638-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L638-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L638-L658) · [Before (L835-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L835-L846)

```diff
-       let FV;
-       const iV = new eG(VV, new PV(VV, GV));
-       return {
-         onCreate(VV) {
-           FV = VV, (0, kV.d)() && iV.drawNoParticles()
-         },
-         onAfterRender(VV) {
-           iV.onAfterRender(FV, VV)
-         },
-         onClose() {
-           iV.dispose(FV)
-         }
+       return ii <= ui ? null : `Limit resets in ${(0,mi.c)(Math.ceil((ii-ui)/6e4))}`
+     }
+ 
+     function fi(ii) {
+       const ui = Math.max(1, Math.ceil(ii / Ri.f));
+       return 1 === ui ? "1 day" : `${ui} days`
+     }
+     const Ni = ["busy", "tooLong", "tooLarge"];
+ 
+     function yi(ii) {
+       return Ni.includes(ii)
+     }
+ 
+     function Ki(ii) {
+       switch (ii) {
+         case "busy":
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L850` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L667) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L850)

```diff
-   65188: (VV, GV, FV) => {
+   54961: (ii, ui, Ui) => {
```

#### 49. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L853-L854` → after: `L673-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L673-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L673-L680) · [Before (L853-L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L853-L854)

```diff
-       h: () => KV,
-       j: () => iV
+       f: () => li,
+       i: () => Si,
+       l: () => Yi,
+       p: () => Qi,
+       t: () => zi,
+       u: () => vi,
+       w: () => di,
+       z: () => Xi
```

#### 50. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L856` → after: `L682-L685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L682-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L682-L685) · [Before (L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L856)

```diff
-     const kV = 1 / .6;
+     var ei = Ui(54839),
+       Ri = Ui.n(ei);
+     const Wi = 10,
+       mi = 7;
```

#### 51. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L858-L863` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L687-L688) · [Before (L858-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L858-L863)

```diff
-     function iV(VV, GV, FV) {
-       return {
-         at: VV,
-         colours: [GV, FV],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function li(ii, ui) {
+       return Ri().isCallExpression(ii) && Ri().isPropertyAccessExpression(ii.expression) && "api" === ii.expression.expression.getText(ui)
```

#### 52. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L870-L887` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L692) · [Before (L870-L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L870-L887)

```diff
-       const [
-         [GV, FV, kV],
-         [iV, lV, fV]
-       ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
-         minColor: [GV, FV, kV, KV],
-         maxColor: [iV, lV, fV, yV]
-       }, dV = [{
-         timeFraction: 0,
-         ...IV
-       }];
-       return VV.hold && dV.push({
-         timeFraction: VV.hold,
-         ...IV
-       }), dV.push({
-         timeFraction: 1,
-         minColor: [GV, FV, kV, 0],
- ... (2 more removed lines; see GitHub link above)
+       return (null !== ii && void 0 !== ii && ii.isUnion() ? ii.types : ii ? [ii] : []).filter((ii => ii.isStringLiteral())).map((ii => ii.value))
```

#### 53. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L889-L891` → after: `L694-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L694-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L694-L719) · [Before (L889-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L889-L891)

```diff
-     class KV {
-       constructor(VV, GV, FV) {
-         this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+ 
+     function Ii(ii, ui) {
+       var Ui;
+       const ei = ii.getPropertiesOfType(ii.getNonNullableType(ui)),
+         Ri = null !== (Ui = ei.find((ii => "color" === ii.name))) && void 0 !== Ui ? Ui : ei[0];
+       if (!Ri) return;
+       const Wi = ii.typeToString(ii.getNonNullableType(ii.getTypeOfSymbol(Ri))),
+         mi = "color" === Ri.name ? '"red"' : Wi.includes("number") ? "1" : "boolean" === Wi ? "true" : '"..."';
+       return `{ ${Ri.name}: ${mi} }`
+     }
+ 
+     function vi(ii) {
+       const ui = ii.replace(/\s+/g, " ");
+       return ui.length > 40 ? `${ui.slice(0,37)}...` : ui
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L893-L941` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L721-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L721-L727) · [Before (L893-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L893-L941)

```diff
-       emit(VV, GV, FV) {
-         var kV;
-         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
-         if (FV === this.lastFrame) return !1;
-         if (this.lastFrame = FV, this.hidden) return !0;
-         this.particles && !this.particles.isLive() && this.dispose();
-         const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
-         return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
-       }
-       make(VV, GV, FV) {
-         if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
-         const iV = VV.createParticles(function(VV, GV) {
-           var FV, iV;
-           return {
-             texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
-             capacity: GV,
- ... (33 more removed lines; see GitHub link above)
+       if (ei.isStringLiteral()) return `"${ei.value}"`;
+       if (ei.isNumberLiteral()) return `${ei.value}`;
+       if (ei.flags & Ri().TypeFlags.StringLike) return "text";
+       if (ei.flags & Ri().TypeFlags.NumberLike) return "a number";
+       if (ei.flags & Ri().TypeFlags.BooleanLike) return "true or false";
+       if (ii.isTupleType(ei)) {
+         return `[${ii.getTypeArguments(ei).map((ui=>Pi(ii,ui,Ui+1))).join(", ")}]`
```

#### 55. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L943-L944` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L729-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L729-L732) · [Before (L943-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L943-L944)

```diff
-       hide() {
-         this.hidden = !0, this.dispose()
+       if (ii.isArrayType(ei)) {
+         if (Ui > 1) return "a list";
+         const ui = Pi(ii, ii.getTypeArguments(ei)[0], Ui + 1);
+         return `a list of ${ui.includes(" or ")?`(${ui})`:ui}`
```

#### 56. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L946` → after: `L734-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L734-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L734-L746) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L946)

```diff
-       dispose() {
+       if (ei.getCallSignatures().length > 0) return "a function";
+       const li = ii.getPropertiesOfType(ei);
+       if (0 === li.length || Ui > 1) return "{ ... }";
+       return `{ ${li.slice(0,Wi).map((ii=>`${ii.name}${ii.flags&Ri().SymbolFlags.Optional?"?":""}`)).join(", ")}${li.length>Wi?", ...":""} }`
+     }
+ 
+     function Di(ii, ui, Ui) {
+       const ei = (ui, Ui) => ii.isTypeAssignableTo(ui, Ui) || Di(ii, ui, Ui),
+         Wi = ui => ii.getTypeArguments(ui)[0];
+       if ("string | number" === ii.typeToString(ui)) return !0;
+       if (ui.isUnion() && !(ui.flags & Ri().TypeFlags.Boolean)) return ui.types.every((ii => ei(ii, Ui)));
+       const mi = ii.getNonNullableType(Ui);
+       return (mi.isUnion() ? mi.types : [mi]).some((Ui => ii.isTupleType(Ui) ? ii.isArrayType(ui) && ii.getTypeArguments(Ui).every((ii => ei(Wi(ui), ii))) : ii.isArrayType(Ui) ? ii.isArrayType(ui) && ei(Wi(ui), Wi(Ui)) : Ui.flags & (Ri().TypeFlags.Object | Ri().TypeFlags.Intersec … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L948-L949` → after: `L748-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L748-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L748-L752) · [Before (L948-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L948-L949)

```diff
-         null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
-       }
+         if (ii.getTypeOfSymbol(ui).flags & Ri().TypeFlags.Undefined) return !0;
+         const mi = Ui.getProperty(ui.name),
+           li = mi ? ii.getTypeOfSymbol(mi) : null === (Wi = ii.getIndexInfoOfType(Ui, Ri().IndexKind.String)) || void 0 === Wi ? void 0 : Wi.type;
+         return void 0 !== li && ei(ii.getTypeOfSymbol(ui), li)
+       })) : Ui.isNumberLiteral() && ui.flags === Ri().TypeFlags.Number || Ui.isStringLiteral() && ui.flags === Ri().TypeFlags.String))
```

#### 58. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L960-L962` → after: `L755-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L755-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L755-L821) · [Before (L960-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L960-L962)

```diff
-     function fV() {
-       return "undefined" !== typeof window && (VV = (0, iV.isMobile)(), GV = (0, kV.e)(), VV && null !== GV && lV.has(GV));
-       var VV, GV
+     function Zi(ii, ui) {
+       return Ri().isTypeReferenceNode(ii) && Ri().isIdentifier(ii.typeName) && ui.has(ii.typeName.text) || !!Ri().forEachChild(ii, (ii => Zi(ii, ui) || void 0))
+     }
+ 
+     function Xi(ii, ui) {
+       const Ui = new Set,
+         ei = Wi => {
+           if (li(Wi, ii)) {
+             var mi, Gi, Ii;
+             const ei = ui.getResolvedSignature(Wi),
+               li = null !== (mi = null === ei || void 0 === ei ? void 0 : ei.getParameters()) && void 0 !== mi ? mi : [],
+               vi = new Set((null !== (Gi = null === ei || void 0 === ei || null === (Ii = ei.getDeclaration()) || void 0 === Ii ? void 0 : Ii.typeParameters) && void 0 !== Gi ? Gi : []).map((ii => ii.name.text)));
+             Wi.arguments.forEach(((ui, ei) => {
+               var mi;
+               const Gi = null === (mi = li[ei]) || void 0 === mi ? void 0 : mi.valueDeclaration,
+                 Ii = Gi && Ri().isParameter(Gi) ? Gi : void 0;
+ ... (51 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L965` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L824) · [Before (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L965)

```diff
-   65208: (VV, GV, FV) => {
+   54944: (ii, ui, Ui) => {
```

#### 60. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L968` → after: `L834-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L834-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L834-L842) · [Before (L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L968)

```diff
-       d: () => KV
+       d: () => Si,
+       h: () => ki,
+       i: () => Ki,
+       m: () => Hi,
+       p: () => qi,
+       s: () => Ni,
+       u: () => Ii,
+       y: () => gi,
+       z: () => vi
```

#### 61. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L970-L979` → after: `L844-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L844-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L844-L848) · [Before (L970-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L970-L979)

```diff
-     var kV = FV(9799),
-       iV = FV(9853),
-       lV = FV(9855);
-     const fV = iV.o.map((VV => {
-       let {
-         dx: GV,
-         dz: FV
-       } = VV;
-       return [GV, 0, FV]
-     }));
+     var ei = Ui(54839),
+       Ri = Ui.n(ei),
+       Wi = Ui(54949),
+       mi = Ui(54958),
+       li = Ui(54961);
```

#### 62. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L981-L983` → after: `L850-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L850-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L850-L855) · [Before (L981-L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L981-L983)

```diff
-     function KV(VV) {
-       const GV = kV.l[VV];
-       return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
+     function Gi(ii, ui) {
+       const Ui = [],
+         ei = Wi => {
+           Ri().isCallExpression(Wi) && Wi.expression.getText(ii) === ui && Ui.push(Wi), Ri().forEachChild(Wi, ei)
+         };
+       return ei(ii), Ui
```

#### 63. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L985-L987` → after: `L857-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L857-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L857-L893) · [Before (L985-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L985-L987)

```diff
-     class yV {
-       constructor(VV) {
-         this.model = VV, this.reshapeOffsets = [...fV, [0, -1, 0]]
+ 
+     function Ii(ii, ui, Ui) {
+       const ei = Ri().isStringLiteral(ii) ? ii.getText(Ui)[0] : "";
+       return {
+         from: ii.getStart(Ui),
+         to: ii.getEnd(),
+         text: `${ei}${ui}${ei}`
+       }
+     }
+ 
+     function vi(ii, ui, Ui, ei) {
+       const Wi = (0, mi.g)(ii).file,
+         li = [],
+         vi = (ii, ui) => {
+           if (Ri().isPropertyAssignment(ii) || Ri().isShorthandPropertyAssignment(ii)) {
+             const {
+ ... (21 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L989-L991` → after: `L895-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L895-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L895-L1075) · [Before (L989-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L989-L991)

```diff
-       handles(VV) {
-         const GV = kV.l[VV];
-         return (null === GV || void 0 === GV ? void 0 : GV.model) === this.model && void 0 !== GV.attachedTop
+       const Pi = Si.flatMap((ii => {
+         const ui = ii.arguments.find((ii => Ri().isStringLiteral(ii) && ii.text === Ui));
+         return ui ? [Ii(ui, ei, Wi)] : []
+       }));
+       return (0, mi.b)(ii, Pi)
+     }
+ 
+     function Si(ii, ui, Ui) {
+       const ei = (0, mi.g)(ii).file,
+         Wi = Gi(ei, ui).flatMap((ii => {
+           const ui = ii.arguments,
+             Wi = ui.at(-1);
+           return ui.length !== Ui || (null === Wi || void 0 === Wi ? void 0 : Wi.kind) !== Ri().SyntaxKind.NullKeyword ? [] : [{
+             from: Ui > 1 ? ui[Ui - 2].getEnd() : Wi.getStart(ei),
+             to: Wi.getEnd(),
+             text: ""
+ ... (165 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L993-L994` → after: `L1077-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1077-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1077-L1096) · [Before (L993-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L993-L994)

```diff
-       affects(VV) {
-         return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
+     }
+ 
+     function Hi(ii) {
+       const {
+         parent: ui
+       } = ii;
+       return (Ri().isPropertyAccessExpression(ui) || Ri().isPropertyAssignment(ui) || Ri().isMethodDeclaration(ui) || Ri().isPropertyDeclaration(ui) || Ri().isGetAccessorDeclaration(ui) || Ri().isSetAccessorDeclaration(ui)) && ui.name === ii || Ri().isBindingElement(ui) && ui.pro … [truncated]
+     }
+ 
+     function Ei(ii, ui, Ui, ei) {
+       let Wi, mi;
+       for (let Xi = ii; !Wi; Xi = Xi.parent) {
+         if (Ri().isFunctionLike(Xi) || Ri().isSourceFile(Xi)) return;
+         const ui = Ri().isForStatement(Xi) || Ri().isForInStatement(Xi) || Ri().isForOfStatement(Xi) ? Xi.initializer : void 0;
+         if (void 0 !== ui && Ri().isVariableDeclarationList(ui) && ui.declarations.some((ui => ni(ui.name, ii.text))) || Ri().isCatchClause(Xi) && void 0 !== Xi.variableDeclaration && ni(Xi.variableDeclaration.name, ii.text)) return;
+         if (Ri().isBlock(Xi) || Ri().isCaseClause(Xi) || Ri().isDefaultClause(Xi)) {
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L996-L1008` → after: `L1098-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1098-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1098-L1133) · [Before (L996-L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L996-L1008)

```diff
-       shape(VV, GV, FV, fV, yV) {
-         let IV = this.handles(VV(GV, FV + 1, fV)) ? iV.j : 0;
-         return iV.o.forEach(((yV, dV) => {
-           let {
-             dx: XV,
-             dz: MV
-           } = yV;
-           const LV = VV(GV + XV, FV, fV + MV);
-           (this.handles(LV) || KV(LV) || function(VV, GV) {
-             const FV = kV.l[VV];
-             return (0, lV.o)(FV) && (0, lV.i)(FV.meta.rot) === (0 !== iV.o[GV].dx)
-           }(LV, dV)) && (IV |= 1 << dV)
-         })), (0, kV.n)((0, iV.k)(kV.l[yV].meta.rootName, IV))
+       const li = mi;
+       if (!Wi || !li) return;
+       const Gi = li.initializer;
+       if (!(Ri().isVariableDeclarationList(li.parent) && 0 !== (li.parent.flags & Ri().NodeFlags.Const)) || li.type || !Gi || !Ri().isArrayLiteralExpression(Gi) || 1 !== Gi.elements.length) return;
+       const Ii = Gi.elements[0];
+       if (!Ri().isIdentifier(Ii)) return;
+       const vi = Vi(Wi.statements, Ii.text),
+         Si = "other" === vi ? void 0 : vi,
+         Pi = null === Si || void 0 === Si ? void 0 : Si.initializer;
+       if (!Si || 0 === (Si.parent.flags & Ri().NodeFlags.BlockScoped) || Si.end > li.getStart(ui) || !Pi || !Ri().isArrayLiteralExpression(Pi) || 0 !== Pi.elements.length && !Xi(Pi)) return;
+       let Di = !0;
+       const Zi = Wi => {
+         Ri().isIdentifier(Wi) && !Hi(Wi) && (Wi.text !== ii.text || Wi === li.name || (ii => {
+           const Wi = ii.parent;
+           return Ri().isCallExpression(Wi) && Wi.arguments[ei] === ii && Wi.expression.getText(ui) === Ui
+         })(Wi) || (Di = !1), Wi.text !== Ii.text || Wi === Si.name || Wi === Ii || (ii => {
+ ... (20 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1012` → after: `L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1197) · [Before (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1012)

```diff
-   7934: (VV, GV, FV) => {
+   54983: (ii, ui, Ui) => {
```

#### 68. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1014-L1015` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1199) · [Before (L1014-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1014-L1015)

```diff
-       c: () => iV,
-       d: () => kV,
+       b: () => Ei,
```

#### 69. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1017-L1018` → after: `L1201-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1201-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1201-L1205) · [Before (L1017-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1017-L1018)

```diff
-       g: () => yV,
-       i: () => fV
+       f: () => ci,
+       h: () => ji,
+       k: () => Hi,
+       o: () => fi,
+       s: () => Ni
```

#### 70. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1020-L1159` → after: `L1207-L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1207-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1207-L1218) · [Before (L1020-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1020-L1159)

```diff
-     const kV = ["sine", "triangle", "square", "sawtooth"],
-       iV = 55,
-       lV = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     var ei = Ui(54825),
+       Ri = Ui(54839),
+       Wi = Ui.n(Ri),
+       mi = Ui(159),
+       li = Ui(8074),
+       Gi = Ui(54812),
+       Ii = Ui(54818),
+       vi = Ui(54814),
+       Si = Ui(54949),
+       Pi = Ui(42583),
+       Di = Ui(54988),
+       Zi = Ui(54961);
```

#### 71. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1162` → after: `L1221-L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1221-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1221-L1277) · [Before (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1162)

```diff
-       return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
+       return ii ? "/worldCodeAiCheck.ts" : "/worldCodeAiCheck.js"
+     }
+     const Qi = new Set([2345, 2559, 2353, 2554, 2322, 2820]),
+       zi = 7027,
+       Yi = new Set([2304, 2552]),
+       di = new Set(["Date", "isNaN", "isFinite", "parseInt", "parseFloat"]),
+       si = {};
+ 
+     function Oi() {
+       let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       const ui = ii ? "codeBlock" : arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "worldCodeTs" : "worldCode";
+       let Ui = si[ui];
+       if (!Ui) {
+         const Ri = Xi("worldCodeTs" === ui),
+           mi = new Map(ii ? [
+             [Ri, "\n"],
+ ... (41 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1166` → after: `L1281-L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1281-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1281-L1285) · [Before (L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1166)

```diff
-       return Math.min(FV, Math.max(GV, VV))
+       let ei;
+       const Ri = mi => {
+         ui < mi.getStart(ii) || Ui > mi.getEnd() || (ei = mi, Wi().forEachChild(mi, Ri))
+       };
+       return Ri(ii), ei
```

#### 73. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L1170-L1190` → after: `L1289-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L1289-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/128.js#L1289-L1309) · [Before (L1170-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/128.js#L1170-L1190)

```diff
-       const GV = KV(VV.durationMs, 10, 500),
-         FV = KV(VV.attackMs, 0, GV),
-         {
-           intonation: iV
-         } = VV;
-       return {
-         waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
-         pitchHz: KV(VV.pitchHz, 20, 4e3),
-         glideSemitones: KV(VV.glideSemitones, -24, 24),
-         durationMs: GV,
-         attackMs: FV,
-         releaseMs: KV(VV.releaseMs, 0, GV - FV),
-         lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
-         volume: KV(VV.volume, 0, 2),
-         intonation: {
-           variationSemitones: KV(iV.variationSemitones, 0, 6),
- ... (5 more removed lines; see GitHub link above)
+       return ii.toLowerCase().replace(/[^a-z0-9]/g, "")
+     }
+ 
+     function ri(ii, ui) {
+       const Ui = gi(ii);
+       if (!Ui) return;
+       const ei = ui.find((ii => gi(ii) === Ui));
+       if (ei) return `"${ei}"`;
+       const Ri = ui.filter((ii => {
+         const ui = gi(ii);
+         return ui.includes(Ui) || Ui.includes(ui)
+       })).sort(((ii, ui) => ii.length - ui.length));
+       if (Ri.length > 0) return Ri.slice(0, 2).map((ii => `"${ii}"`)).join(" or ");
+       const Wi = new Set(ii.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean));
+       let mi;
+       for (const li of ui) {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L4-L293) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L4)

```diff
-   7941: (VV, GV, FV) => {
+   13617: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => si
+     });
+     var ei = Ui(1557),
+       Ri = Ui(1313),
+       Wi = Ui(1320),
+       mi = Ui.n(Wi),
+       li = Ui(80),
+       Gi = Ui(1996),
+       Ii = Ui(5259),
+       vi = Ui(1470),
+       Si = Ui(4056),
+       Pi = Ui(1956),
+       Di = Ui(5191),
+       Zi = Ui(4933),
+ ... (274 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L6-L13` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L295) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L6-L13)

```diff
-       Howl: () => iV.Howl,
-       Howler: () => iV.Howler,
-       howlerOutput: () => yV,
-       howlerResumed: () => qV,
-       musicOutput: () => oV,
-       readyAudioContext: () => TV,
-       resumeHowler: () => tV,
-       whenAudioOutput: () => eV
+       default: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L15-L19` → after: `L297-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L297-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L297-L677) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L15-L19)

```diff
-     var kV, iV = FV(7950),
-       lV = FV(1194),
-       fV = FV(7243);
-     const KV = iV.Howler,
-       yV = KV;
+     var ei = Ui(1557),
+       Ri = Ui(476),
+       Wi = Ui(5526),
+       mi = Ui(5444),
+       li = Ui(5547),
+       Gi = Ui(6831),
+       Ii = Ui(1470),
+       vi = Ui(45),
+       Si = Ui(2365),
+       Pi = Ui(1815),
+       Di = Ui(1939),
+       Zi = Ui(1320),
+       Xi = Ui.n(Zi),
+       Qi = Ui(2304),
+       zi = Ui(80),
+       Yi = Ui(96),
+ ... (365 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L22-L26` → after: `L680-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L680-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L680-L754) · [Before (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L22-L26)

```diff
-       var VV, GV;
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
-       const FV = navigator.audioSession;
-       let kV;
-       "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
+       const {
+         t: ii
+       } = (0, Ii.H)();
+       return (0, yi.jsxs)(yi.Fragment, {
+         children: [(0, yi.jsx)(tu.c, {
+           children: ii("homePage:rankGuide")
+         }), (0, yi.jsx)("div", {
+           className: "RankGuideScroller",
+           children: (0, yi.jsxs)("table", {
+             className: "RankGuide",
+             children: [(0, yi.jsx)("thead", {
+               children: (0, yi.jsxs)("tr", {
+                 children: [(0, yi.jsx)("th", {
+                   scope: "col",
+                   children: ii("homePage:rankGuideRank")
+                 }), (0, yi.jsx)("th", {
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L28-L29` → after: `L756-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L756-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L756-L850) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L28-L29)

```diff
-         kV = new AudioContext({
-           sampleRate: 44100
+         localStorage.setItem(ku(ii), String(ui))
+       } catch {}
+     }
+ 
+     function nu(ii) {
+       var ui;
+       let {
+         standing: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Ii.H)(), Ri = ru.find((ii => {
+         let {
+           name: ui
+         } = ii;
+         return ui === Ui.tierName
+ ... (79 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L34-L35` → after: `L853-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L853-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L853-L1055) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L34-L35)

```diff
-       const iV = kV.createGain();
-       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
+       return 0 === Si.length ? null : (0, yi.jsxs)("button", {
+         ref: Pi,
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: (0, Bi.d)(gu),
+         children: [(0, yi.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Ui("homePage:rankGuide")
+         }), Si.map((ii => (0, yi.jsx)(nu, {
+           standing: ii
+         }, ii.inputClass)))]
+       })
+     }
+     var Hu = Ui(1956),
+       Eu = Ui(121),
+ ... (187 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L37-L40` → after: `L1057-L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1057-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1057-L1068) · [Before (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L37-L40)

```diff
-     KV._mobileUnloaded = !0;
-     const dV = KV.volume.bind(iV.Howler);
-     KV.volume = function() {
-       return IV(), dV(...arguments)
+     var PU = Ui(7350),
+       DU = Ui(7375),
+       ZU = Ui(7327),
+       XU = Ui(2168),
+       QU = Ui(7513),
+       zU = Ui(3111),
+       YU = Ui(1272),
+       dU = Ui(2199);
+     var sU = Ui(13436);
+     var OU = Ui(147);
+     const tU = {
+       skyblock: [Ui(13656).b]
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L42-L47` → after: `L1070-L1086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1070-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1070-L1086) · [Before (L42-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L42-L47)

```diff
-     const XV = KV.mute.bind(iV.Howler);
-     KV.mute = VV => (IV(), XV(VV));
-     const MV = iV.Howl.prototype,
-       LV = MV.init;
-     MV.init = function(VV) {
-       return IV(), LV.call(this, VV)
+     var TU = Ui(458);
+     const qU = {
+       listedVariations: null,
+       backgroundImage: mi.l,
+       badges: [],
+       category: null,
+       title: null,
+       variationTitle: null,
+       description: null,
+       ownerSocialPreviewWithoutLocation: null,
+       ccu: null,
+       favourites: null,
+       isFavourite: null,
+       useRejoinLastLobbyButton: null,
+       showWorldsInsteadOfCustomLobbies: null,
+       canCreateCustomLobbies: null,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L49-L50` → after: `L1088-L1108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1088-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1088-L1108) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L49-L50)

```diff
-     let jV = [];
-     const RV = KV._setup;
+ 
+     function hU(ii, ui) {
+       const Ui = iU.j[ii.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, mi.c)(ii, "large"),
+         badges: (0, Si.filterBadges)(null === Ui || void 0 === Ui ? void 0 : Ui.badges),
+         category: ii.gameCategory,
+         title: void 0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.title) ? ui(Ui.title) : ii.name,
+         variationTitle: null,
+         description: void 0 !== (null === Ui || void 0 === Ui ? void 0 : Ui.description) ? ui(Ui.description) : ii.description,
+         ownerSocialPreviewWithoutLocation: "owner" in ii ? ii.owner : null,
+         ccu: ii.ccu,
+         favourites: ii.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in ii ? ii.persistWorld : null,
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L53` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1111-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1111-L1118) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L53)

```diff
-       KV.ctx && KV.masterGain ? VV() : jV.push(VV)
+       var ui, Ui, ei;
+       return null !== (ui = null !== (Ui = (0, OU.n)() ? function(ii) {
+         for (const [ui, Ui] of Object.entries(tU)) {
+           const ei = [ui, ...Ui.map((ii => (0, Ai.Hb)(ui, ii)))];
+           if (ei.includes(ii)) return ei
+         }
+         return null
+       }(ii) : null) && void 0 !== Ui ? Ui : null === (ei = iU.d[ii]) || void 0 === ei ? void 0 : ei.listedVariations) && void 0 !== ui ? ui : null
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L57-L67` → after: `L1123-L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1123-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1123-L1130) · [Before (L57-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L57-L67)

```diff
-       for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
-         const VV = new Audio;
-         VV._unlocked = !0, KV._releaseHtml5Audio(VV)
-       }
-       for (const GV of KV._howls)
-         if (!GV._webAudio)
-           for (const FV of GV._getSoundIds()) {
-             var VV;
-             const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
-             kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
-           }
+       const {
+         gameNameWithVariation: ii
+       } = (0, Ku.C)();
+       if ((0, zi.useEffect)(XU.p, []), ii && (0, Au.t)(ii)) return (0, yi.jsx)(jU, {
+         urlId: ii
+       }, ii);
+       const ui = ii && (0, Mu.j)(ii) ? ii : "firstParty";
+       return (0, yi.jsx)(VU, {}, ui)
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L69-L76` → after: `L1132-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1132-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1132-L1163) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L69-L76)

```diff
-     KV._setup = function() {
-       if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
-         const GV = jV;
-         jV = [];
-         for (const FV of GV) try {
-           FV()
-         } catch (VV) {
-           console.error("Audio output waiter failed", VV)
+ 
+     function jU(ii) {
+       let {
+         urlId: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Ii.H)(), {
+         userContext: ei,
+         isUserContextUpdating: Ri
+       } = (0, ti.d)(), Wi = (0, zi.useMemo)((() => (0, yu.g)(ui)), [ui]);
+       (0, zi.useMemo)((() => {
+         if (null === Wi) return;
+         const ii = wi.userContextManager.peekCurrentUserContext();
+         (null !== ii ? fu.d.getGame(ii, Wi.schematicId) : wi.userContextManager.getCurrentUserContext().then((ii => fu.d.getGame(ii, Wi.schematicId)))).catch((ii => {
+           null === (0, fu.j)(ii) && console.error(`Failed to get the custom game ${Wi.schematicId}`, ii), (0, yu.f)(ui)
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L78-L94` → after: `L1165-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1165-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1165-L1209) · [Before (L78-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L78-L94)

```diff
-       }
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
-       const VV = KV.ctx;
-       if (KV._audioUnlocked || !VV) return;
-       KV.autoUnlock = !1;
-       const GV = VV.createBuffer(1, 1, 22050);
-       KV._scratchBuffer = GV;
-       const FV = new AbortController;
-       let kV = "afterPaint";
-       const iV = () => {
-           var kV;
-           if (KV._audioUnlocked) return;
-           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
-           const iV = VV.createBufferSource();
-           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
-             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
- ... (1 more removed lines; see GitHub link above)
+       }), [ui, Wi, Ri, ei, Ui]);
+       const vi = null !== Wi && void 0 !== Wi ? Wi : (null === mi || void 0 === mi ? void 0 : mi.urlId) === ui ? mi.game : null;
+       return null === vi ? (0, yi.jsx)(Hu.e, {}) : Gi ? (0, yi.jsx)(VU, {
+         gameNameWithVariation: (0, Mu.A)(vi.schematicId),
+         knownCustomGame: vi
+       }, vi.schematicId) : null
+     }
+ 
+     function nU(ii, ui) {
+       (0, cu.navigateToHomePage)(), (0, sU.g)(ii, ui)
+     }
+ 
+     function VU(ii) {
+       var ui, Ui, li, Zi, Vi, Hi, Ei, fi;
+       let {
+         gameNameWithVariation: Ni,
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L96-L105` → after: `L1211-L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1211-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1211-L1284) · [Before (L96-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L96-L105)

```diff
-         },
-         yV = () => {
-           gV(), iV()
-         },
-         IV = GV => {
-           if (gV(), "inTap" === kV) {
-             if ("running" === VV.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), iV()
-           } else "afterPaint" === kV && (kV = "queued", (0, lV.e)(GV.timeStamp, (() => {
-             kV = "inTap", iV()
+         }), [Bi]);
+       (0, zi.useEffect)((() => {
+         const ii = Bi.gameNameWithVariation;
+         Ci.gameNameWithVariation !== ii && ii !== (0, Ai.Lb)(ii) && bi((0, ni.z)(Ci.gameNameWithVariation), {
+           replace: !0
+         })
+       }), [Ci.gameNameWithVariation, Bi.gameNameWithVariation, bi]);
+       const iu = (0, zU.k)({
+         kind: "play",
+         gameNameWithVariation: Ci.gameNameWithVariation,
+         lobbyName: null
+       });
+       var uu;
+       uu = Bi.gameNameWithVariation, (0, zi.useEffect)((() => {
+         if (!YU.f.has(uu)) return dU.b.setViewingGame(uu), () => {
+           dU.b.setViewingGame(null)
+ ... (58 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L107-L110` → after: `L1286-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1286-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1286-L1428) · [Before (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L107-L110)

```diff
-         };
-       for (const lV of ["touchstart", "touchend"]) document.addEventListener(lV, yV, {
-         capture: !0,
-         signal: FV.signal
+         }))
+       }), [oi]);
+       (0, zi.useEffect)((() => {
+         null === pu.c.get("gameEntrySource") && (0, pu.h)("gameInformationPageDirect")
+       }), []);
+       const Hu = (0, zi.useRef)(null);
+       (0, zi.useEffect)((() => {
+         const ii = ii => {
+             Hu.current = ii.target instanceof Element ? ii.target.closest("a, button") : null
+           },
+           ui = ii => {
+             "Tab" === ii.key && (Hu.current = null)
+           };
+         return document.addEventListener("pointerdown", ii, !0), document.addEventListener("keydown", ui, !0), () => {
+           document.removeEventListener("pointerdown", ii, !0), document.removeEventListener("keydown", ui, !0)
+         }
+ ... (127 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L112-L114` → after: `L1430-L1828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1430-L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1430-L1828) · [Before (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L112-L114)

```diff
-       for (const lV of fV.e) document.addEventListener(lV, IV, {
-         capture: !0,
-         signal: FV.signal
+       return (0, yi.jsx)(yi.Fragment, {
+         children: (0, yi.jsxs)("article", {
+           className: Xi()("GameInformation", {
+             GameInformationFadeIn: Qu,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (Zi = Xu.countdownInformation) || void 0 === Zi ? void 0 : Zi.type)
+           }),
+           children: [jU && (0, yi.jsx)(Oi.b, {
+             meta: jU
+           }), (0, yi.jsxs)("div", {
+             className: "GameInformationInner",
+             children: [(0, yi.jsxs)("div", {
+               className: "GameInformationTop",
+               children: [(0, yi.jsxs)("div", {
+                 className: "GameInformationTopBackgroundContainer",
+                 children: [(0, yi.jsx)("div", {
+                   className: "GameInformationTopBackgroundColor"
+ ... (383 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L116-L118` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1830) · [Before (L116-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L116-L118)

```diff
-     });
-     let YV = 0;
-     const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L120-L131` → after: `L1832-L1854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1832-L1854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1832-L1854) · [Before (L120-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L120-L131)

```diff
-     function oV() {
-       TV();
-       const {
-         ctx: VV,
-         masterGain: GV
-       } = KV;
-       return VV && GV ? {
-         ctx: VV,
-         destination: GV,
-         holdAwake: VV => {
-           var GV, FV;
-           (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
+     function HU(ii) {
+       let {
+         variation: ui,
+         isSelected: Ui,
+         children: Ri
+       } = ii;
+       const Ii = iU.d[ui],
+         Si = (0, mi.g)(ui, (0, mi.h)(Ii)),
+         Pi = (0, Wi.f)(Si),
+         Di = (0, li.d)([(0, mi.f)(ui, (0, mi.b)(Ii))]);
+       return (0, yi.jsxs)(ei.e, {
+         as: cu.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, ni.z)(ui),
+         replace: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L133-L144` → after: `L1856-L1892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1856-L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1856-L1892) · [Before (L133-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L133-L144)

```diff
-         sleep: () => {
-           var GV;
-           if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
-           OV(), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV);
-           const FV = KV._suspendTimer;
-           if (null === FV || void 0 === FV) return;
-           clearTimeout(FV), KV._suspendTimer = null, KV.state = "suspending";
-           const kV = () => {
-             var VV, GV;
-             (KV.state = "suspended", KV._resumeAfterSuspend) && (delete KV._resumeAfterSuspend, null === (VV = KV._autoResume) || void 0 === VV || VV.call(KV), null === (GV = KV._autoSuspend) || void 0 === GV || GV.call(KV))
-           };
-           VV.suspend().then(kV, kV)
+         onMouseEnter: Di.start,
+         onMouseLeave: Di.cancel,
+         onFocus: Di.start,
+         onBlur: Di.cancel,
+         style: null !== Pi.src ? {
+           "--variation-art": `url(${Pi.src})`
+         } : void 0,
+         children: [(0, yi.jsx)(Gi.d, {
+           image: Pi
+         }), Ri]
+       })
+     }
+   },
+   10417: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Gi,
+ ... (21 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L146-L147` → after: `L1894-L1900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1894-L1900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1894-L1900) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L146-L147)

```diff
-         wake: tV
-       } : null
+         mi = (0, ei.e)(ii);
+       if (Wi(mi)) return ii;
+       for (let li = 5; li < 100; li += 5) {
+         const ii = (0, ei.e)((0, ei.f)(mi.map((ii => ii + (255 - ii) * li / 100))));
+         if (Wi(ii)) return (0, ei.f)(ii)
+       }
+       return "#ffffff"
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L150-L151` → after: `L1903-L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1903-L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L1903-L1908) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L150-L151)

```diff
-     function OV() {
-       KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
+     function Si(ii) {
+       const [ui, Ui, ei] = ii.map((ii => {
+         const ui = ii / 255;
+         return ui <= .03928 ? ui / 12.92 : ((ui + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * ui + .7152 * Ui + .0722 * ei
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L155-L158` → after: `L2098-L2155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2098-L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2098-L2155) · [Before (L155-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L155-L158)

```diff
-       const VV = KV.ctx;
-       if (VV && "running" !== VV.state) {
-         if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
-         OV(), VV.resume().then(AV, (() => {}))
+       const {
+         t: ii,
+         selectedLanguage: ui
+       } = (0, Ri.H)();
+       return {
+         statusText: ui => ii(Wi[ui]),
+         rowText: Ui => {
+           const Wi = (ii, Ui) => (0, ei.W)((0, Ri.s)(ui.code, ii), 0, Ui),
+             mi = (ui, Ui) => null === Ui ? ui : ii("studio:approvalWithMinDays", {
+               value: ui,
+               days: Ui
+             });
+           switch (Ui.kind) {
+             case "ownerAccountAge": {
+               const ui = Ui.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L163` → after: `L2223-L2287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2223-L2287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2223-L2287) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L163)

```diff
-       "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
+       return (0, Wi.t)(Gi.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function di(ii, ui, Ui, ei, Ri) {
+       !0 === await Si.NotificationProvider.showPromptPopup({
+         icon: ui,
+         title: Ui,
+         confirmText: ei,
+         cancelText: ii("general:cancel")
+       }).getResult() && (0, Zi.navigatePreserveSearch)((0, Xi.w)((0, mi.b)(Ri), "manage"))
+     }
+     async function si(ii) {
+       try {
+         return await vi.d.getGame(await Pi.userContextManager.getCurrentUserContext(), ii, !0)
+       } catch (ui) {
+         return (0, vi.f)(ui) || console.error(`Failed to get game ${ii}`, ui), null
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L168-L170` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2297) · [Before (L168-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L168-L170)

```diff
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+       return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
```

#### 25. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L174-L175` → after: `L2318-L2320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2318-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2318-L2320) · [Before (L174-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L174-L175)

```diff
-       var VV;
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
+       return ei ??= Promise.all([Ui.e(307), Ui.e(1)]).then((() => Ui(44436))).then((ii => (Ri = ii, ii)), (ii => {
+         throw ei = null, ii
+       })), ei
```

#### 26. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L177-L179` → after: `L2322-L2353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2322-L2353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/129.js#L2322-L2353) · [Before (L177-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/129.js#L177-L179)

```diff
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
+   },
+   13656: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Ri,
+       e: () => ei
+     });
+     const ei = "skyblockSkills",
+       Ri = "skills_test_gym"
+   },
+   13626: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAEZJREFUGJVdTSkOwDAMc6PIPx8a61uDjAqyWVHNfK/n3QBIApCEH9mS4URYmnEAeXFJrSTJ6ZHstbi4Q+HufJb0fVSVN9s+7F8uYF/v4u0AAAAASUVORK5CYII="
+   },
+   13635: ii => {
+     ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAG9JREFUGJWNj6ENgDAURF8J4toKDEknQBIUS7AYG2FxNSg0K2CYAASB1EB67v69f8lBpgxAXTXnH7QfmylyG19QskiWL18+xxRIJVk4ksY2zrRx5ssX95cDYAweySE5xuBJMwPQd8Pv6mWd8ldn6wI3URIzI/HEjQAAAABJRU5ErkJg … [truncated]
+   },
+   13641: ii => {
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [129, 130, 259];
+ export const ids = [130];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L13` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L4-L10) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L4-L13)

```diff
-   7941: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Howl: () => iV.Howl,
-       Howler: () => iV.Howler,
-       howlerOutput: () => yV,
-       howlerResumed: () => qV,
-       musicOutput: () => oV,
-       readyAudioContext: () => TV,
-       resumeHowler: () => tV,
-       whenAudioOutput: () => eV
+   10403: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Xi,
+       c: () => Qi,
+       f: () => di,
+       g: () => Zi,
+       h: () => zi
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L15-L19` → after: `L12-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L12-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L12-L584) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L15-L19)

```diff
-     var kV, iV = FV(7950),
-       lV = FV(1194),
-       fV = FV(7243);
-     const KV = iV.Howler,
-       yV = KV;
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(2659),
+       li = Ui(1845),
+       Gi = Ui(4460),
+       Ii = Ui(2579),
+       vi = Ui(10405),
+       Si = Ui(10410),
+       Pi = Ui(10417),
+       Di = Ui(1366);
+ 
+     function Zi(ii) {
+       var ui;
+       let {
+         report: Ui,
+ ... (557 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L22-L76` → after: `L587-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L587-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L587-L706) · [Before (L22-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L22-L76)

```diff
-       var VV, GV;
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
-       const FV = navigator.audioSession;
-       let kV;
-       "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
-       try {
-         kV = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const iV = kV.createGain();
-       iV.gain.setValueAtTime(KV._muted ? 0 : null !== (VV = KV._volume) && void 0 !== VV ? VV : 1, kV.currentTime), iV.connect(kV.destination), KV.ctx = kV, KV.masterGain = iV, null === (GV = KV._setup) || void 0 === GV || GV.call(KV)
-     }
-     KV._mobileUnloaded = !0;
- ... (39 more removed lines; see GitHub link above)
+       return Ri
+     }
+   },
+   10435: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi,
+       d: () => Ii,
+       h: () => vi,
+       j: () => Gi
+     });
+     var ei = Ui(31);
+     const Ri = 1500,
+       Wi = 1e3,
+       mi = {
+         recordingStarted: {
+           text: "Started recording",
+ ... (104 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L78-L166` → after: `L708-L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L708-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L708-L719) · [Before (L78-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L78-L166)

```diff
-       }
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
-       const VV = KV.ctx;
-       if (KV._audioUnlocked || !VV) return;
-       KV.autoUnlock = !1;
-       const GV = VV.createBuffer(1, 1, 22050);
-       KV._scratchBuffer = GV;
-       const FV = new AbortController;
-       let kV = "afterPaint";
-       const iV = () => {
-           var kV;
-           if (KV._audioUnlocked) return;
-           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
-           const iV = VV.createBufferSource();
-           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
-             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
- ... (73 more removed lines; see GitHub link above)
+       },
+       li = new Set(Object.values(mi).filter((ii => "Error" === ii.type)).map((ii => ii.text)));
+ 
+     function Gi(ii) {
+       return ii instanceof Error && li.has(ii.message) ? ii.message : void 0
+     }
+ 
+     function Ii(ii) {
+       ei.h.dS("hideBottomMessage", ii.text)
+     }
+ 
+     function vi(ii) {
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L168-L179` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L721-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L721-L727) · [Before (L168-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L168-L179)

```diff
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
-     }
- 
-     function TV() {
-       var VV;
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
-     }
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
+       const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
+       ei.h.dS("showBottomMessage", {
+         message: ii.text,
+         timeoutLength: Ui,
+         type: ii.type
+       })
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L181-L194` → after: `L729-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L729-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/130.js#L729-L740) · [Before (L181-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/130.js#L181-L194)

```diff
-   13498: (VV, GV, FV) => {
-     FV.r(GV);
-     var kV = FV(7941),
-       iV = FV(13505),
-       lV = FV(13507),
-       fV = FV(2343);
-     let KV = null;
-     (0, fV.c)((VV => {
-       KV ??= new kV.Howl({
-         src: [...(0, lV.v)("uiClick").src]
-       });
-       const GV = KV.play(iV.d);
-       (0, iV.f)(KV, .5 * VV, GV)
-     }))
+   8154: (ii, ui, Ui) => {
+     function ei(ii) {
+       return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Ri(ii) {
+       return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
+     }
+     Ui.d(ui, {
+       e: () => Ri,
+       f: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [129, 131];
+ export const ids = [131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L4-L383) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   38968: (VV, GV, FV) => {
+   10405: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Si,
+       c: () => Qi,
+       d: () => Pi,
+       h: () => li,
+       i: () => Ii,
+       j: () => vi,
+       m: () => Di,
+       o: () => zi,
+       r: () => Xi,
+       s: () => mi
+     });
+     var ei = Ui(171),
+       Ri = Ui(7465);
+     const Wi = 4;
+ ... (364 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L7` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L385) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/131.js#L6-L7)

```diff
-       countDecodesAs: () => XV,
-       decodedAudio: () => MV
+       default: () => Oi
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L9-L237` → after: `L387-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L387-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L387-L405) · [Before (L9-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/131.js#L9-L237)

```diff
-     var kV = FV(5994),
-       iV = FV(7941);
-     const lV = iV.Howler,
-       fV = new Map;
-     let KV = 0;
-     const yV = {
-         song: 0,
-         sound: 0
-       },
-       IV = new WeakMap,
-       dV = new WeakSet;
- 
-     function XV(VV, GV) {
-       return IV.set(VV, GV), VV
-     }
- 
- ... (213 more removed lines; see GitHub link above)
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(10486),
+       mi = Ui(2616),
+       li = Ui(1329),
+       Gi = Ui(1470),
+       Ii = Ui(1845),
+       vi = Ui(1956),
+       Si = Ui(2013),
+       Pi = Ui(1939),
+       Di = Ui(1397),
+       Zi = Ui(5203),
+       Xi = Ui(10504),
+       Qi = Ui(7832),
+       zi = Ui(10507),
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L241-L243` → after: `L409-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L409-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L409-L517) · [Before (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/131.js#L241-L243)

```diff
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+       const {
+         t: ui
+       } = (0, Gi.H)(), Ui = (0, Si.useNavigatePreserveSearch)(), Oi = (0, Ri.x)(), {
+         urlId: ti = ""
+       } = (0, Ri.C)(), {
+         userContext: Ti,
+         isUserContextUpdating: qi
+       } = (0, Di.d)(), [gi, ri] = (0, ei.useState)({
+         status: "loading"
+       }), [ki, ji] = (0, ei.useState)(0), ni = (0, Wi.q)().version, Vi = (0, ei.useRef)(null);
+       (0, ei.useEffect)((() => {
+         mi.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), li.h.close({
+           gameState: "landingPage"
+         })
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L248-L252` → after: `L707-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L707-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/131.js#L707-L758) · [Before (L248-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/131.js#L248-L252)

```diff
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
-     }
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
+       const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
+       ei.h.dS("showBottomMessage", {
+         message: ii.text,
+         timeoutLength: Ui,
+         type: ii.type
+       })
+     }
+   },
+   8154: (ii, ui, Ui) => {
+     function ei(ii) {
+       return `#${[0,1,2].map((ui=>Math.round(Math.min(255,Math.max(0,ii[ui]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Ri(ii) {
+       return [parseInt(ii.slice(1, 3), 16), parseInt(ii.slice(3, 5), 16), parseInt(ii.slice(5, 7), 16)]
+     }
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [129, 131, 132];
+ export const ids = [132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L4-L7) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L4-L7)

```diff
-   38968: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       countDecodesAs: () => XV,
-       decodedAudio: () => MV
+   8176: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => fi,
+       c: () => Ei
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L9-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L9-L28) · [Before (L9-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L9-L19)

```diff
-     var kV = FV(5994),
-       iV = FV(7941);
-     const lV = iV.Howler,
-       fV = new Map;
-     let KV = 0;
-     const yV = {
-         song: 0,
-         sound: 0
-       },
-       IV = new WeakMap,
-       dV = new WeakSet;
+     var ei = Ui(8182),
+       Ri = Ui(476);
+     const Wi = 120,
+       mi = 260,
+       li = 1.15,
+       Gi = 1.2,
+       Ii = 2,
+       vi = 1.08,
+       Si = .8,
+       Pi = .95,
+       Di = 8,
+       Zi = "[\"')\\]\u300d\u300f\uff09]*",
+       Xi = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zi}$`),
+       Qi = new RegExp(`[?\uff1f]${Zi}$`),
+       zi = new RegExp(`[!\uff01]${Zi}$`),
+       Yi = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L21-L22` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L30-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L30-L33) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L21-L22)

```diff
-     function XV(VV, GV) {
-       return IV.set(VV, GV), VV
+     function Ti(ii) {
+       let ui = 2166136261;
+       for (let Ui = 0; Ui < ii.length; Ui++) ui ^= ii.charCodeAt(Ui), ui = Math.imul(ui, 16777619);
+       return (ui >>> 0) / 4294967295 * 2 - 1
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L25-L29` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L36-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L36-L46) · [Before (L25-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L25-L29)

```diff
-     function MV() {
-       return {
-         bytes: KV,
-         songsDecoded: yV.song,
-         soundsDecoded: yV.sound
+     function qi(ii) {
+       var ui;
+       if (si.test(ii)) return 1;
+       const Ui = ii.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         ei = Ui.replace(/[^0-9]/g, "");
+       if (ei.length > 0 && !/\p{L}/u.test(Ui)) return Math.min(ei.length, 4);
+       const Ri = null !== (ui = Ui.match(ti)) && void 0 !== ui ? ui : [];
+       if (0 === Ri.length) {
+         var Wi, mi;
+         const ii = null !== (Wi = null === (mi = Ui.match(/\p{L}/gu)) || void 0 === mi ? void 0 : mi.length) && void 0 !== Wi ? Wi : 0;
+         return 0 === ii ? 0 : Math.min(Math.max(1, Math.round(ii / 2.5)), Di)
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L34-L74` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L54) · [Before (L34-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L34-L74)

```diff
-       if (dV.has(VV)) return;
-       dV.add(VV);
-       const GV = 1 === VV.decodeAudioData.length,
-         FV = VV.decodeAudioData.bind(VV);
-       VV.decodeAudioData = (VV, kV, iV) => {
-         const dV = VV => {
-           const GV = lV._howls.filter((VV => "loaded" !== VV._state));
-           try {
-             null === kV || void 0 === kV || kV(VV)
-           } finally {
-             const FV = GV.find((VV => "loaded" === VV._state));
-             void 0 !== FV && "string" === typeof FV._src && function(VV, GV, FV) {
-               var kV;
-               KV += FV - (null !== (kV = fV.get(GV)) && void 0 !== kV ? kV : 0), fV.set(GV, FV);
-               const iV = IV.get(VV);
-               void 0 !== iV && yV[iV]++
- ... (25 more removed lines; see GitHub link above)
+       return ii.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L76-L84` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L56-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L56-L59) · [Before (L76-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L76-L84)

```diff
-   },
-   38994: (VV, GV, FV) => {
-     async function kV(VV) {
-       const GV = await fetch(VV, {
-         priority: "low"
-       });
-       if (!GV.ok) throw new Error(`Fetching ${VV} failed: HTTP ${GV.status}`);
-       const FV = GV.body.getReader();
-       for (; !(await FV.read()).done;);
+ 
+     function ri(ii) {
+       const ui = ii.replace(/[^\p{L}]/gu, "");
+       return ui.length >= 2 && ui === ui.toUpperCase() && ui !== ui.toLowerCase()
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L107-L118` → after: `L62-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L62-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L62-L154) · [Before (L107-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L107-L118)

```diff
-     function IV() {
-       var VV, GV;
-       if (KV.ctx || !KV.usingWebAudio || "undefined" === typeof AudioContext || !(0, fV.l)()) return;
-       const FV = navigator.audioSession;
-       let kV;
-       "auto" === (null === FV || void 0 === FV ? void 0 : FV.type) && (FV.type = "ambient");
-       try {
-         kV = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
+     function ki(ii, ui) {
+       var Ui;
+       const Di = ui && (0, ei.m)(ui),
+         Zi = null !== (Ui = null === Di || void 0 === Di ? void 0 : Di.syllableMs) && void 0 !== Ui ? Ui : ei.e,
+         di = function(ii) {
+           const ui = [];
+           for (const ei of (0, Ri.Qc)(ii))
+             if ("string" === typeof ei)
+               for (const ii of ei.split(/(\s+)/)) {
+                 if ("" === ii) continue;
+                 if (/^\s+$/.test(ii)) {
+                   ui.push({
+                     kind: "space",
+                     text: ii
+                   });
+                   continue
+ ... (77 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L123-L136` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L157-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L157-L159) · [Before (L123-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L123-L136)

```diff
-     KV._mobileUnloaded = !0;
-     const dV = KV.volume.bind(iV.Howler);
-     KV.volume = function() {
-       return IV(), dV(...arguments)
-     };
-     const XV = KV.mute.bind(iV.Howler);
-     KV.mute = VV => (IV(), XV(VV));
-     const MV = iV.Howl.prototype,
-       LV = MV.init;
-     MV.init = function(VV) {
-       return IV(), LV.call(this, VV)
-     };
-     let jV = [];
-     const RV = KV._setup;
+     var ji = Ui(1470),
+       ni = Ui(1521),
+       Vi = Ui(2618);
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L139` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L162-L164) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L139)

```diff
-       KV.ctx && KV.masterGain ? VV() : jV.push(VV)
+       if ("string" === typeof ii) return ii;
+       const ui = ni.d.get().getCurrentLanguageCode();
+       return (0, ji.w)(ui, ii.translationKey, (0, ji.t)(ii.params, Vi.d.shown))
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L142-L153` → after: `L167-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L167-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L167-L173) · [Before (L142-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L142-L153)

```diff
-     function gV() {
-       for (; KV._html5AudioPool.length < KV.html5PoolSize;) {
-         const VV = new Audio;
-         VV._unlocked = !0, KV._releaseHtml5Audio(VV)
-       }
-       for (const GV of KV._howls)
-         if (!GV._webAudio)
-           for (const FV of GV._getSoundIds()) {
-             var VV;
-             const kV = null === (VV = GV._soundById(FV)) || void 0 === VV ? void 0 : VV._node;
-             kV && !kV._unlocked && (kV._unlocked = !0, kV.load())
-           }
+     function Ei(ii) {
+       const ui = void 0 === ii.voice ? null : (0, ei.n)(ii.voice),
+         Ui = ui && (0, ei.m)(ui);
+       return {
+         plan: ki(Hi(ii.line), Ui),
+         synth: Ui
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L155-L163` → after: `L175-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L175-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L175-L181) · [Before (L155-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L155-L163)

```diff
-     KV._setup = function() {
-       if (null === RV || void 0 === RV || RV.call(this), KV.ctx && KV.masterGain && jV.length > 0) {
-         const GV = jV;
-         jV = [];
-         for (const FV of GV) try {
-           FV()
-         } catch (VV) {
-           console.error("Audio output waiter failed", VV)
-         }
+ 
+     function fi(ii) {
+       const ui = [];
+       let Ui = [];
+       for (const [Ri, Wi] of ii.entries()) {
+         var ei;
+         "space" === Wi.kind && (" " !== Wi.text || "icon" !== (null === (ei = ii[Ri + 1]) || void 0 === ei ? void 0 : ei.kind)) ? (Ui.length > 0 && ui.push(Ui), ui.push([Wi]), Ui = []) : Ui.push(Wi)
```

#### 13. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L165-L201` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L183-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L183-L188) · [Before (L165-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L165-L201)

```diff
-     }, (0, fV.l)() && (KV._unlockAudio = () => {
-       const VV = KV.ctx;
-       if (KV._audioUnlocked || !VV) return;
-       KV.autoUnlock = !1;
-       const GV = VV.createBuffer(1, 1, 22050);
-       KV._scratchBuffer = GV;
-       const FV = new AbortController;
-       let kV = "afterPaint";
-       const iV = () => {
-           var kV;
-           if (KV._audioUnlocked) return;
-           null === (kV = KV._autoResume) || void 0 === kV || kV.call(KV);
-           const iV = VV.createBufferSource();
-           iV.buffer = GV, iV.connect(VV.destination), iV.start(0), VV.resume().catch((() => {})), iV.onended = () => {
-             iV.disconnect(0), KV._audioUnlocked = !0, FV.abort();
-             for (const VV of KV._howls) VV._emit("unlock")
- ... (21 more removed lines; see GitHub link above)
+       return Ui.length > 0 && ui.push(Ui), ui
+     }
+   },
+   65253: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => su
```

#### 14. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L203-L204` → after: `L190-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L190-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L190-L230) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L203-L204)

```diff
-     let YV = 0;
-     const wV = null === (kV = KV._autoSuspend) || void 0 === kV ? void 0 : kV.bind(iV.Howler);
+     var ei = Ui(44148),
+       Ri = Ui(3983),
+       Wi = Ui(10096),
+       mi = Ui(10003);
+     const li = Wi.j.map((ii => {
+         const ui = (0, Wi.g)(ii.source, ii.reach).map((ii => mi.n[ii].id)),
+           Ui = "water" === ii.family;
+         return Object.freeze({
+           name: ii.kind,
+           family: ii.family,
+           reach: ii.reach,
+           stepTicks: Ui ? 5 : 10,
+           slopeDistance: Ui ? 4 : 2,
+           sourceId: mi.n[ii.source].id,
+           fallingId: mi.n[(0, Wi.f)(ii.source)].id,
+           flowingIds: Object.freeze(ui),
+ ... (25 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L206-L233` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L232-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L232-L233) · [Before (L206-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L206-L233)

```diff
-     function oV() {
-       TV();
-       const {
-         ctx: VV,
-         masterGain: GV
-       } = KV;
-       return VV && GV ? {
-         ctx: VV,
-         destination: GV,
-         holdAwake: VV => {
-           var GV, FV;
-           (YV += VV ? 1 : -1, VV) ? null === (GV = KV._autoResume) || void 0 === GV || GV.call(KV): null === (FV = KV._autoSuspend) || void 0 === FV || FV.call(KV)
-         },
-         sleep: () => {
-           var GV;
-           if (YV > 0 || "suspending" === KV.state || "running" !== VV.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function Si(ii, ui) {
+       return ui && "water" === ii ? 2 : 0
```

#### 16. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L237` → after: `L237-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L237-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L237-L249) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L237)

```diff
-       KV._suspendTimer && (clearTimeout(KV._suspendTimer), KV._suspendTimer = null)
+       let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Di() + 1,
+         ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.e,
+         Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Wi.c;
+       const ei = new Uint8Array(ii);
+       for (const Wi of li) {
+         const mi = ("water" === Wi.family ? 1 : 2) << 4,
+           li = ui && "water" === Wi.family ? 128 : 0,
+           Ii = mi | li | Si(Wi.family, ui);
+         for (const ui of [Wi.stillId, Wi.sourceId]) ui < ii && (ei[ui] = Ii);
+         for (const ui of [Wi.fallingId, ...Wi.flowingIds]) ui < ii && (ei[ui] = Ui ? mi | li | 64 | ("flowing" !== (Ri = Gi.get(ui)).state ? 0 : 2 + Math.round(12 * Ri.distance / Ri.kind.reach)) : Ii)
+       }
+       var Ri;
+       return ei
```

#### 17. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L241-L244` → after: `L253-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L253-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L253-L299) · [Before (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L241-L244)

```diff
-       const VV = KV.ctx;
-       if (VV && "running" !== VV.state) {
-         if ("suspending" === KV.state) return KV._resumeAfterSuspend = !0, void VV.resume().catch((() => {}));
-         OV(), VV.resume().then(AV, (() => {}))
+       let ii = 0;
+       for (const ui of li) ii = Math.max(ii, ui.stillId, ui.sourceId, ui.fallingId, ...ui.flowingIds);
+       return ii
+     }
+     var Zi = Ui(65245),
+       Xi = Ui(45319);
+     class Qi {
+       constructor() {
+         this.bounds = new Int32Array(6 * Xi.f), this.next = new Float64Array(4 * Xi.f), this.sent = new Float64Array(4 * Xi.f), this.Qy = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       NS(ii, ui, Ui, ei, Ri) {
+         this.midX = ii + ei / 2, this.midY = ui + Ri / 2, this.midZ = Ui + ei / 2;
+         const Wi = this.bounds;
+         for (let mi = 0; mi < Wi.length; mi += 6) Wi[mi] = Wi[mi + 1] = Wi[mi + 2] = 2147483647, Wi[mi + 3] = Wi[mi + 4] = Wi[mi + 5] = -2147483648
+       }
+       add(ii, ui, Ui, ei) {
+ ... (31 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L248-L249` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L333-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L333-L334) · [Before (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L248-L249)

```diff
-     function qV() {
-       "suspending" !== KV.state ? AV() : KV._resumeAfterSuspend = !0
+     function gi(ii) {
+       return Math.sqrt(2 * (ii / 4 - si) / 24)
```

#### 19. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L252-L256` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L337-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L337-L339) · [Before (L252-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L252-L256)

```diff
-     function AV() {
-       var VV;
-       KV.state = "running";
-       for (const GV of KV._howls) GV._emit("resume");
-       null === (VV = KV._autoSuspend) || void 0 === VV || VV.call(KV)
+     function ri(ii) {
+       const ui = mi.n[ii];
+       return 0 !== ii && !ui.model && !ui.lP && !ui.transTex
```

#### 20. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L260-L285` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/132.js#L355-L360) · [Before (L260-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/132.js#L260-L285)

```diff
-       var VV;
-       (KV.volume(), KV.ctx && KV.autoUnlock) && (null === (VV = KV._unlockAudio) || void 0 === VV || VV.call(KV))
-     }
-     wV && (KV._autoSuspend = () => YV > 0 ? iV.Howler : wV()), Promise.all([FV.e(260), FV.e(259)]).then((() => FV(13498))).catch((VV => {
-       console.error("Button click sound failed to load", VV)
-     }))
-   },
-   38976: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       let {
-         afterJoin: FV,
-         joining: kV,
-         idle: iV,
-         fetchFile: lV,
-         uG: fV = () => !1
-       } = GV;
- ... (10 more removed lines; see GitHub link above)
+       return {
+         xs: new Int32Array(Yi),
+         ys: new Int32Array(Yi),
+         zs: new Int32Array(Yi),
+         ceilings: new Uint16Array(Yi)
+       }
```
