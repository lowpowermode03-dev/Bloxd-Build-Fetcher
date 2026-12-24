# Changed — Bundle Modifications Report (Part 012 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `12 / 87` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 79. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1532` → after: `L1981-L2003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR1981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L1981-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/152.js#L1981-L2003) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/152.js#L1532)

```diff
-       return eV(VV).filter((VV => VV.length >= gV && !/\d/.test(VV))).map((VV => `${VV} ${GV}`))
+       return {
+         schematicId: ii.schematicId,
+         name: ii.name,
+         description: ii.description,
+         gamePublished: ui,
+         gameCategory: ii.gameCategory,
+         defaultGamemode: ii.defaultGamemode,
+         voidDeathHeight: ii.voidDeathHeight,
+         disableKeepInventory: ii.disableKeepInventory,
+         disableTpRequests: ii.disableTpRequests,
+         disableLobbySpawn: ii.disableLobbySpawn,
+         disableMobs: ii.disableMobs,
+         disableSpawnProtection: ii.disableSpawnProtection,
+         disableFallDamage: ii.disableFallDamage,
+         worldBorder: ii.worldBorder,
+         hideLobbyCode: ii.hideLobbyCode,
+ ... (7 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1536-L1537` → after: `L2007-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2007-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/152.js#L2007-L2019) · [Before (L1536-L1537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/152.js#L1536-L1537)

```diff
-       return VV.split(/[\s:_]+/).filter((VV => "" !== VV)).map(fV).join("[`:_\\s]+")
-     }
+       var ui, Ui;
+       let {
+         onNavigateAway: di,
+         inSourceWorld: si = !1,
+         canManage: Oi = !0,
+         presetGameCategory: ti = null
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: Ti
+       } = (0, Xi.d)(), qi = (0, Qi.useNavigatePreserveSearch)(), [gi, ri] = (0, ei.useState)({
+         ...ii,
+         gameCategory: null !== ti && void 0 !== ti ? ti : ii.gameCategory
+       }), [ki, ji] = (0, ei.useState)("Enter"), [ni, Vi] = (0, ei.useState)(void 0), [Hi, Ei] = (0, ei.useState)(!1), fi = (0, ei.useRef)(Yi(ii, ii.gamePublished)), Ni = (0, ei.useRef)(void 0), yi = "Enter" === ki, Ki = null !== (ui = null === (Ui = (0, zi.d)(Oi).eligibility) ||  … [truncated]
```

#### 81. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1539-L1541` → after: `L2021-L2029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2021-L2029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/152.js#L2021-L2029) · [Before (L1539-L1541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/152.js#L1539-L1541)

```diff
-     function oV(VV) {
-       return eV(VV.split(".").pop())
-     }
+       function Fi(ii, ui) {
+         ri((Ui => ({
+           ...Ui,
+           [ii]: ui
+         })))
+       }
+       const xi = (0, ei.useCallback)((ii => {
+         Ni.current = ii, Vi(ii)
+       }), []);
```

#### 82. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1543-L1544` → after: `L2031-L2107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2031-L2107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/152.js#L2031-L2107) · [Before (L1543-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/152.js#L1543-L1544)

```diff
-     function OV(VV) {
-       return VV.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       function ai() {
+         return (0, Gi.z)((0, Wi.A)(gi.schematicId), gi)
+       }
+ 
+       function Ai(ii, ui) {
+         ji("Loading");
+         const Ui = Yi(gi, ii),
+           ei = ni !== Ni.current ? ni : void 0;
+         Si.d.updateSchematic(Ti, Ui, ei, ui).then((ui => {
+           let {
+             customTexturePackKey: ei
+           } = ui;
+           ji("Success"), Fi("customTexturePackKey", ei), fi.current = Ui, Ni.current = void 0, Vi(void 0), !ii || gi.gamePublished || di || Zi.h.showGamePublished(gi.name, ai()), setTimeout((() => {
+             Fi("gamePublished", ii), ji("Enter")
+           }), 1e3)
+         })).catch((ii => {
+ ... (61 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1548-L1554` → after: `L2121-L2142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2121-L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/152.js#L2121-L2142) · [Before (L1548-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/152.js#L1548-L1554)

```diff
-       let GV = null;
-       return () => {
-         const FV = GV ??= VV();
-         return FV.catch((() => {
-           GV === FV && (GV = null)
-         })), FV
-       }
+       let {
+         children: ui,
+         className: Ui,
+         padDefaultFocus: Ri = !1,
+         onScrolledToEnd: Gi
+       } = ii;
+       const Ii = (0, ei.useRef)(null),
+         {
+           after: vi
+         } = (0, mi.e)(Ii, "y");
+       return (0, ei.useEffect)((() => {
+         vi || null === Gi || void 0 === Gi || Gi()
+       }), [vi, Gi]), (0, li.jsx)("div", {
+         ref: Ii,
+         className: Wi()("ScrollToEndText", Ui, {
+           ScrollToEndTextMoreBelow: vi
+ ... (6 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L1556` → after: `L2144-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2144-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/152.js#L2144-L2145) · [Before (L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/152.js#L1556)

```diff
-   }
+   },
+   8293: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L4) · [Before (L4-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L4-L19)

```diff
-   8093: (VV, GV) => {
-     GV.d = function(VV, GV) {
-       if (VV && GV) {
-         var FV = Array.isArray(GV) ? GV : GV.split(","),
-           kV = VV.name || "",
-           iV = (VV.type || "").toLowerCase(),
-           lV = iV.replace(/\/.*$/, "");
-         return FV.some((function(VV) {
-           var GV = VV.trim().toLowerCase();
-           return "." === GV.charAt(0) ? kV.toLowerCase().endsWith(GV) : GV.endsWith("/*") ? lV === GV.replace(/\/.*$/, "") : iV === GV
-         }))
-       }
-       return !0
-     }
-   },
-   8070: (VV, GV, FV) => {
+   38911: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L6) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L21)

```diff
-       c: () => LG
+       b: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L23-L25` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L8-L12) · [Before (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L23-L25)

```diff
-     var kV = FV(76),
-       iV = FV(8078),
-       lV = FV.n(iV);
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(80),
+       mi = Ui(7335),
+       li = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L27-L52` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L14-L29) · [Before (L27-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L27-L52)

```diff
-     function fV(VV, GV, FV, kV) {
-       return new(FV || (FV = Promise))((function(iV, lV) {
-         function fV(VV) {
-           try {
-             yV(kV.next(VV))
-           } catch (GV) {
-             lV(GV)
-           }
-         }
- 
-         function KV(VV) {
-           try {
-             yV(kV.throw(VV))
-           } catch (GV) {
-             lV(GV)
-           }
- ... (10 more removed lines; see GitHub link above)
+     function Gi(ii) {
+       let {
+         locked: ui,
+         children: Ui
+       } = ii;
+       const ei = (0, Wi.useRef)(null),
+         Gi = (0, mi.e)(ei, "y");
+       return (0, li.jsx)("div", {
+         ref: ei,
+         className: Ri()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: Gi.before,
+           CreateCustomLobbyBodyMoreBelow: Gi.after
+         }),
+         "data-pad-ignore": ui || void 0,
+         children: Ui
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L55-L63` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L51-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L51-L54) · [Before (L55-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L55-L63)

```diff
-     function KV(VV, GV) {
-       var FV, kV, iV, lV, fV = {
-         label: 0,
-         sent: function() {
-           if (1 & iV[0]) throw iV[1];
-           return iV[1]
-         },
-         trys: [],
-         ops: []
+     function Qi(ii) {
+       const ui = {
+         requested: !1,
+         closed: !1
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L65-L148` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L56-L64) · [Before (L65-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L65-L148)

```diff
-       return lV = {
-         next: KV(0),
-         throw: KV(1),
-         return: KV(2)
-       }, "function" === typeof Symbol && (lV[Symbol.iterator] = function() {
-         return this
-       }), lV;
- 
-       function KV(KV) {
-         return function(yV) {
-           return function(KV) {
-             if (FV) throw new TypeError("Generator is already executing.");
-             for (; lV && (lV = 0, KV[0] && (fV = 0)), fV;) try {
-               if (FV = 1, kV && (iV = 2 & KV[0] ? kV.return : KV[0] ? kV.throw || ((iV = kV.return) && iV.call(kV), 0) : kV.next) && !(iV = iV.call(kV, KV[1])).done) return iV;
-               switch (kV = 0, iV && (KV = [2 & KV[0], iV.value]), KV[0]) {
-                 case 0:
- ... (68 more removed lines; see GitHub link above)
+       li.NotificationProvider.showCustomPopup({
+         body: Ui => (0, Xi.jsx)(zi, {
+           flow: ui,
+           close: Ui,
+           ...ii
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         onClose: () => {
+           ui.closed = !0, ui.requested || (0, Zi.l)("none")
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L150-L157` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L66) · [Before (L150-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L150-L157)

```diff
-       }
-       return fV
-     }
- 
-     function IV(VV, GV, FV) {
-       if (FV || 2 === arguments.length)
-         for (var kV, iV = 0, lV = GV.length; iV < lV; iV++) !kV && iV in GV || (kV || (kV = Array.prototype.slice.call(GV, 0, iV)), kV[iV] = GV[iV]);
-       return VV.concat(kV || Array.prototype.slice.call(GV))
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L244-L254` → after: `L69-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L69-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L69-L95) · [Before (L244-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L244-L254)

```diff
-     function XV(VV, GV) {
-       var FV = function(VV) {
-         var GV = VV.name;
-         if (GV && -1 !== GV.lastIndexOf(".") && !VV.type) {
-           var FV = GV.split(".").pop().toLowerCase(),
-             kV = dV.get(FV);
-           kV && Object.defineProperty(VV, "type", {
-             value: kV,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
+     function zi(ii) {
+       let {
+         flow: ui,
+         close: Ui,
+         onCreating: li,
+         onCreated: Qi,
+         onFailedClosed: zi,
+         join: Yi
+       } = ii;
+       const {
+         t: di
+       } = (0, mi.H)(), [si, Oi] = (0, Ri.useState)(ei.t), [ti, Ti] = (0, Ri.useState)(!1), [qi, gi] = (0, Ri.useState)(""), ri = (0, Pi.d)();
+       (0, Ri.useEffect)((() => {
+         (0, Zi.q)()
+       }), []);
+       const ki = ii => ({
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L257-L387` → after: `L98-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L98-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L98-L155) · [Before (L257-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L257-L387)

```diff
-         return VV
-       }(VV);
-       if ("string" !== typeof FV.path) {
-         var kV = VV.webkitRelativePath;
-         Object.defineProperty(FV, "path", {
-           value: "string" === typeof GV ? GV : "string" === typeof kV && kV.length > 0 ? kV : VV.name,
-           writable: !1,
-           configurable: !1,
-           enumerable: !0
-         })
-       }
-       return FV
-     }
-     var MV = [".DS_Store", "Thumbs.db"];
- 
-     function LV(VV) {
- ... (115 more removed lines; see GitHub link above)
+       });
+       return (0, Xi.jsxs)("div", {
+         className: "CreateCustomLobby",
+         children: [(0, Xi.jsx)(Si.c, {
+           children: di("homePage:myWorld")
+         }), (0, Xi.jsx)(Gi.b, {
+           locked: ti,
+           children: (0, Xi.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, Xi.jsx)(Di.e, {
+               value: si.defaultGamemode,
+               onChange: ii => {
+                 (0, ei.v)(ii) && ii !== si.defaultGamemode && ((0, Zi.m)({
+                   defaultGamemode: ii
+                 }), Oi({
+                   ...si,
+ ... (42 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L389-L409` → after: `L157-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L157-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L157-L164) · [Before (L389-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L389-L409)

```diff
-             }))
-           }), (function(VV) {
-             FV(VV)
-           }))
-         }()
-       }))
-     }
- 
-     function AV(VV) {
-       return fV(this, void 0, void 0, (function() {
-         return KV(this, (function(GV) {
-           return [2, new Promise((function(GV, FV) {
-             VV.file((function(FV) {
-               var kV = XV(FV, VV.fullPath);
-               GV(kV)
-             }), (function(VV) {
- ... (5 more removed lines; see GitHub link above)
+             },
+             children: di("general:play")
+           }), qi && (0, Xi.jsx)("div", {
+             className: "CreateCustomLobbyError AnimFadeInScaleUp",
+             children: qi
+           })]
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L411` → after: `L166-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L166-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L166-L177) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L411)

```diff
-     var TV = FV(8093);
+   },
+   8298: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(7387),
+       mi = Ui(1470),
+       li = Ui(1557),
+       Gi = Ui(1366);
+     const Ii = [...Wi.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L414-L431` → after: `L180-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L180-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L180-L206) · [Before (L414-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L414-L431)

```diff
-       return function(VV) {
-         if (Array.isArray(VV)) return CV(VV)
-       }(VV) || function(VV) {
-         if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
-       }(VV) || DV(VV) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function pV(VV, GV) {
-       var FV = Object.keys(VV);
-       if (Object.getOwnPropertySymbols) {
-         var kV = Object.getOwnPropertySymbols(VV);
-         GV && (kV = kV.filter((function(GV) {
-           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
-         }))), FV.push.apply(FV, kV)
- ... (2 more removed lines; see GitHub link above)
+       const {
+         disabled: ui,
+         hideWrapper: Ui
+       } = ii, {
+         t: ei
+       } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
+         let [Ui, ei] = ii;
+         return (0, Gi.jsx)(Si, {
+           plugin: Ui,
+           callbacks: ei,
+           disabled: ui
+         }, Ui)
+       }));
+       return Ui ? (0, Gi.jsx)("div", {
+         className: "PluginsGrid",
+         children: Ri
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L435-L492` → after: `L210-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L210-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L210-L251) · [Before (L435-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L435-L492)

```diff
-       for (var GV = 1; GV < arguments.length; GV++) {
-         var FV = null != arguments[GV] ? arguments[GV] : {};
-         GV % 2 ? pV(Object(FV), !0).forEach((function(GV) {
-           BV(VV, GV, FV[GV])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : pV(Object(FV)).forEach((function(GV) {
-           Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
-         }))
-       }
-       return VV
-     }
- 
-     function BV(VV, GV, FV) {
-       return GV in VV ? Object.defineProperty(VV, GV, {
-         value: FV,
-         enumerable: !0,
-         configurable: !0,
- ... (42 more removed lines; see GitHub link above)
+       let {
+         plugin: ui,
+         callbacks: {
+           isEnabled: Ui,
+           GV: ei
+         },
+         disabled: Wi
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)(), vi = Ui();
+       return (0, Gi.jsxs)(li.e, {
+         level: 2,
+         className: Ri()("PluginCard", {
+           PluginCardEnabled: vi,
+           PluginCardDisabledForm: Wi
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L494-L516` → after: `L253-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L253-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L253-L260) · [Before (L494-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L494-L516)

```diff
-     var UV = "file-invalid-type",
-       JV = "file-too-large",
-       EV = "file-too-small",
-       uV = "too-many-files",
-       rV = function(VV) {
-         VV = Array.isArray(VV) && 1 === VV.length ? VV[0] : VV;
-         var GV = Array.isArray(VV) ? "one of ".concat(VV.join(", ")) : VV;
-         return {
-           code: UV,
-           message: "File type must be ".concat(GV)
-         }
-       },
-       ZV = function(VV) {
-         return {
-           code: JV,
-           message: "File is larger than ".concat(VV, " ").concat(1 === VV ? "byte" : "bytes")
- ... (7 more removed lines; see GitHub link above)
+     const Pi = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
```

#### 15. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L519-L563` → after: `L263-L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L263-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L263-L269) · [Before (L519-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L519-L563)

```diff
-         code: uV,
-         message: "Too many files"
-       };
- 
-     function SV(VV, GV) {
-       var FV = "application/x-moz-file" === VV.type || (0, TV.d)(VV, GV);
-       return [FV, FV ? null : rV(GV)]
-     }
- 
-     function PV(VV, GV, FV) {
-       if (HV(VV.size))
-         if (HV(GV) && HV(FV)) {
-           if (VV.size > FV) return [!1, ZV(FV)];
-           if (VV.size < GV) return [!1, WV(GV)]
-         } else {
-           if (HV(GV) && VV.size < GV) return [!1, WV(GV)];
- ... (29 more removed lines; see GitHub link above)
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+         dayNight: "classic:enableDayNightDescription"
```

#### 16. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L565-L577` → after: `L271-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L271-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L271-L283) · [Before (L565-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L565-L577)

```diff
-     }
- 
-     function zV(VV) {
-       return "audio/*" === VV || "video/*" === VV || "image/*" === VV || "text/*" === VV || /\w+\/[-+.\w]+/g.test(VV)
-     }
- 
-     function bV(VV) {
-       return /^.*\.[\w]+$/.test(VV)
-     }
-     var hV = ["children"],
-       QV = ["open"],
-       VG = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
-       GG = ["refKey", "onChange", "onClick"];
+   },
+   38902: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi,
+       f: () => Si
+     });
+     var ei = Ui(1557),
+       Ri = (Ui(80), Ui(1320)),
+       Wi = Ui.n(Ri),
+       mi = Ui(7387),
+       li = Ui(476),
+       Gi = Ui(1470),
+       Ii = Ui(1366);
```

#### 17. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L580-L637` → after: `L286-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L286-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L286-L320) · [Before (L580-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L580-L637)

```diff
-       return function(VV) {
-         if (Array.isArray(VV)) return lG(VV)
-       }(VV) || function(VV) {
-         if ("undefined" !== typeof Symbol && null != VV[Symbol.iterator] || null != VV["@@iterator"]) return Array.from(VV)
-       }(VV) || iG(VV) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function kG(VV, GV) {
-       return function(VV) {
-         if (Array.isArray(VV)) return VV
-       }(VV) || function(VV, GV) {
-         var FV = null == VV ? null : "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
-         if (null == FV) return;
-         var kV, iV, lV = [],
- ... (42 more removed lines; see GitHub link above)
+       let {
+         value: ui,
+         onChange: Ui,
+         showAll: Ri,
+         disabled: vi = !1
+       } = ii;
+       const {
+         t: Si
+       } = (0, Gi.H)();
+       return (0, Ii.jsxs)("div", {
+         className: Wi()("BloxdForm GamemodeForm", {
+           BasicOptions: !Ri
+         }),
+         children: [(0, Ii.jsx)("div", {
+           className: "SectionTitle",
+           children: Si("classic:defaultGamemode")
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L641-L653` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L324-L325) · [Before (L641-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L641-L653)

```diff
-       for (var GV = 1; GV < arguments.length; GV++) {
-         var FV = null != arguments[GV] ? arguments[GV] : {};
-         GV % 2 ? fG(Object(FV), !0).forEach((function(GV) {
-           yG(VV, GV, FV[GV])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : fG(Object(FV)).forEach((function(GV) {
-           Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
-         }))
-       }
-       return VV
-     }
- 
-     function yG(VV, GV, FV) {
-       return GV in VV ? Object.defineProperty(VV, GV, {
+       let {
+         mapTypes: ui,
```

#### 19. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L655-L1075` → after: `L327-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L327-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L327-L359) · [Before (L655-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L655-L1075)

```diff
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : VV[GV] = FV, VV
-     }
- 
-     function IG(VV, GV) {
-       if (null == VV) return {};
-       var FV, kV, iV = function(VV, GV) {
-         if (null == VV) return {};
-         var FV, kV, iV = {},
-           lV = Object.keys(VV);
-         for (kV = 0; kV < lV.length; kV++) FV = lV[kV], GV.indexOf(FV) >= 0 || (iV[FV] = VV[FV]);
-         return iV
-       }(VV, GV);
-       if (Object.getOwnPropertySymbols) {
- ... (405 more removed lines; see GitHub link above)
+         onChange: Ri,
+         showAll: vi,
+         disabled: Si = !1,
+         children: Pi
+       } = ii;
+       const {
+         t: Di
+       } = (0, Gi.H)();
+       return (0, Ii.jsxs)("div", {
+         className: Wi()("BloxdForm MapTypeForm", {
+           BasicOptions: !vi
+         }),
+         children: [(0, Ii.jsx)("div", {
+           className: "SectionTitle",
+           children: Di("customLobby:mapType")
+         }), (0, Ii.jsx)(ei.e, {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L1078-L1116` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L362-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/153.js#L362-L364) · [Before (L1078-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/153.js#L1078-L1116)

```diff
- 
-     function jG(VV, GV) {
-       switch (GV.type) {
-         case "focus":
-           return KG(KG({}, VV), {}, {
-             pC: !0
-           });
-         case "blur":
-           return KG(KG({}, VV), {}, {
-             pC: !1
-           });
-         case "openDialog":
-           return KG(KG({}, MG), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (23 more removed lines; see GitHub link above)
+   },
+   8293: () => {},
+   38891: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L5-L19478` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L4) · [Before (L5-L19478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L5-L19478)

```diff
-   9329: function(VV, GV, FV) {
-     var kV;
-     ! function() {
-       var iV, lV = 1e9,
-         fV = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         KV = !0,
-         yV = "[DecimalError] ",
-         IV = yV + "Invalid argument: ",
-         dV = yV + "Exponent out of range: ",
-         XV = Math.floor,
- ... (19458 more removed lines; see GitHub link above)
+   38911: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19482-L19654` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L8) · [Before (L19482-L19654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19482-L19654)

```diff
-     var kV = function(VV, GV) {
-       for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV]
-     }
-   },
-   9361: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => MV,
-       j: () => IV
-     });
-     FV(8512), FV(76), FV(8353);
- 
-     function kV(VV) {
-       return kV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
-         return typeof VV
-       } : function(VV) {
- ... (157 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19656-L19680` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L10-L12) · [Before (L19656-L19680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19656-L19680)

```diff
-       LV = FV(76),
-       jV = FV(8533),
-       RV = FV(8251),
-       eV = FV(8549),
-       gV = FV(8555),
-       YV = ["children"],
-       wV = ["children"];
- 
-     function oV(VV, GV) {
-       if (null == VV) return {};
-       var FV, kV, iV = function(VV, GV) {
-         if (null == VV) return {};
-         var FV = {};
-         for (var kV in VV)
-           if (Object.prototype.hasOwnProperty.call(VV, kV)) {
-             if (GV.indexOf(kV) >= 0) continue;
- ... (9 more removed lines; see GitHub link above)
+       Wi = Ui(80),
+       mi = Ui(7335),
+       li = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19683-L19687` → after: `L15-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L15-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L15-L29) · [Before (L19683-L19687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19683-L19687)

```diff
-       return OV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
-         return typeof VV
-       } : function(VV) {
-         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
-       }, OV(VV)
+       let {
+         locked: ui,
+         children: Ui
+       } = ii;
+       const ei = (0, Wi.useRef)(null),
+         Gi = (0, mi.e)(ei, "y");
+       return (0, li.jsx)("div", {
+         ref: ei,
+         className: Ri()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: Gi.before,
+           CreateCustomLobbyBodyMoreBelow: Gi.after
+         }),
+         "data-pad-ignore": ui || void 0,
+         children: Ui
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19689-L19715` → after: `L31-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L31-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L31-L56) · [Before (L19689-L19715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19689-L19715)

```diff
-     var tV = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
-         touchend: "onTouchEnd",
-         touchmove: "onTouchMove",
-         touchstart: "onTouchStart",
-         contextmenu: "onContextMenu",
-         dblclick: "onDoubleClick"
-       },
- ... (11 more removed lines; see GitHub link above)
+   },
+   42128: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       showFirstWorldSetupPopup: () => zi
+     });
+     Ui(8293), Ui(38891);
+     var ei = Ui(7387),
+       Ri = Ui(80),
+       Wi = Ui(3097),
+       mi = Ui(1470),
+       li = Ui(1803),
+       Gi = Ui(38911),
+       Ii = Ui(1845),
+       vi = Ui(8298),
+       Si = Ui(1939),
+       Pi = Ui(1590),
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19717-L19783` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L58-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L58-L73) · [Before (L19717-L19783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19717-L19783)

```diff
- 
-     function pV(VV, GV) {
-       var FV = [],
-         kV = [];
-       return kV = Array.isArray(GV) ? GV.map((function(VV) {
-         return qV(VV)
-       })) : [qV(GV)], cV(VV).forEach((function(VV) {
-         var GV = iV()(VV, "type.displayName") || iV()(VV, "type.name"); - 1 !== kV.indexOf(GV) && FV.push(VV)
-       })), FV
-     }
- 
-     function aV(VV, GV) {
-       var FV = pV(VV, GV);
-       return FV && FV[0]
-     }
-     var BV = function(VV) {
- ... (51 more removed lines; see GitHub link above)
+       li.NotificationProvider.showCustomPopup({
+         body: Ui => (0, Qi.jsx)(Yi, {
+           flow: ui,
+           close: Ui,
+           ...ii
+         }),
+         middleScreenPopupClassName: "CreateCustomLobbyPopup",
+         ignoreBackgroundPress: !0,
+         onExitButton: () => {
+           ui.requestClose("x")
+         },
+         dismiss: () => {
+           ui.requestClose("back")
+         },
+         onClose: () => {
+           ui.closed = !0, ui.requested || (0, Xi.l)("none")
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19785-L19848` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L75) · [Before (L19785-L19848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19785-L19848)

```diff
-         return !1
-       },
-       uV = function(VV, GV) {
-         var FV = [],
-           kV = {};
-         return cV(VV).forEach((function(VV, iV) {
-           if (DV(VV)) FV.push(VV);
-           else if (VV) {
-             var lV = qV(VV.type),
-               fV = GV[lV] || {},
-               KV = fV.handler,
-               yV = fV.once;
-             if (KV && (!yV || !kV[lV])) {
-               var IV = KV(VV, lV, iV);
-               FV.push(IV), kV[lV] = !0
-             }
- ... (48 more removed lines; see GitHub link above)
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19852-L19901` → after: `L79-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L79-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L79-L106) · [Before (L19852-L19901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19852-L19901)

```diff
-       for (var GV = 1; GV < arguments.length; GV++) {
-         var FV = null != arguments[GV] ? arguments[GV] : {};
-         GV % 2 ? KV(Object(FV), !0).forEach((function(GV) {
-           IV(VV, GV, FV[GV])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : KV(Object(FV)).forEach((function(GV) {
-           Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
-         }))
-       }
-       return VV
-     }
- 
-     function IV(VV, GV, FV) {
-       return (GV = function(VV) {
-         var GV = function(VV, GV) {
-           if ("object" != fV(VV) || !VV) return VV;
-           var FV = VV[Symbol.toPrimitive];
- ... (34 more removed lines; see GitHub link above)
+       let {
+         flow: ui,
+         close: Ui,
+         onCreating: li,
+         onCreated: zi,
+         onFailedClosed: Yi,
+         join: di
+       } = ii;
+       const {
+         t: si
+       } = (0, mi.H)(), [Oi, ti] = (0, Ri.useState)(ei.t), [Ti, qi] = (0, Ri.useState)(!1), [gi, ri] = (0, Ri.useState)(!1), [ki, ji] = (0, Ri.useState)(""), ni = (0, Ri.useRef)(performance.now()), Vi = (0, Di.d)();
+       (0, Ri.useEffect)((() => {
+         (0, Xi.q)()
+       }), []);
+       const Hi = () => (performance.now() - ni.current) / 1e3,
+         Ei = ii => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19903-L19917` → after: `L108-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L108-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L108-L122) · [Before (L19903-L19917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19903-L19917)

```diff
-         })))
-       }), []) : (FV || []).map((function(VV) {
-         var GV = VV.item,
-           FV = GV.type.defaultProps,
-           kV = void 0 !== FV ? yV(yV({}, FV), GV.props) : {},
-           lV = kV.dataKey,
-           fV = kV.name,
-           KV = kV.legendType;
-         return {
-           inactive: kV.hide,
-           dataKey: lV,
-           type: MV.iconType || KV || "square",
-           color: (0, iV.J)(GV),
-           value: fV || lV,
-           payload: kV
+         }),
+         fi = ii => {
+           (0, Xi.h)(ii, Hi()), ui.requested = !0, ri(!0), li(!0), ji(""), (0, Xi.n)(Oi), Wi.e.createPersonalWorld(Oi).then((ii => {
+             li(!1);
+             const ei = zi(ii);
+             !ui.closed && Vi.current ? (Ui(), di(ii)) : ei || (0, Xi.l)("OS")
+           }), (ii => {
+             if (console.error("Failed to create personal world:", ii), li(!1), ui.requested = !1, ui.closed || !Vi.current) return (0, Xi.l)("none"), void Yi(ii);
+             ji(ii.message), ri(!1)
+           }))
+         };
+       (0, Ri.useLayoutEffect)((() => {
+         ui.requestClose = ii => {
+           if (ui.requested || ki) return (0, Xi.h)(ii, Hi()), void Ui();
+           fi(ii)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19919-L19921` → after: `L124-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L124-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L124-L197) · [Before (L19919-L19921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19919-L19921)

```diff
-       })), yV(yV(yV({}, MV), kV.e.getWithHeight(IV, fV)), {}, {
-         payload: dV,
-         item: IV
+       }));
+       const Ni = (0, Xi.f)(Oi, si);
+       return (0, Qi.jsxs)("div", {
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, Qi.jsx)(Pi.c, {
+           children: si("homePage:myWorld")
+         }), (0, Qi.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, Qi.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: Ni
+           }), (0, Qi.jsx)(Si.j, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: gi,
+             onClick: () => {
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19925` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L201) · [Before (L19925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19925)

```diff
-   9104: (VV, GV, FV) => {
+   8298: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19927` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L203) · [Before (L19927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19927)

```diff
-       c: () => KV
+       e: () => vi
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19929` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L205) · [Before (L19929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19929)

```diff
-     var kV = FV(9108),
+     var ei = Ui(1320),
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19931-L19948` → after: `L207-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L207-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L207-L211) · [Before (L19931-L19948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19931-L19948)

```diff
-       lV = FV(8353),
-       fV = FV.n(lV);
- 
-     function KV(VV, GV, FV) {
-       return !0 === GV ? iV()(VV, FV) : fV()(GV) ? iV()(VV, GV) : VV
-     }
-   },
-   8555: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => dV,
-       i: () => IV,
-       l: () => KV,
-       o: () => XV,
-       q: () => MV
-     });
-     var kV = FV(76),
- ... (2 more removed lines; see GitHub link above)
+       Wi = Ui(7387),
+       mi = Ui(1470),
+       li = Ui(1557),
+       Gi = Ui(1366);
+     const Ii = [...Wi.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L19951-L19955` → after: `L214-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L214-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L214-L240) · [Before (L19951-L19955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L19951-L19955)

```diff
-       return fV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
-         return typeof VV
-       } : function(VV) {
-         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
-       }, fV(VV)
+       const {
+         disabled: ui,
+         hideWrapper: Ui
+       } = ii, {
+         t: ei
+       } = (0, mi.H)(), Ri = (ii.advancedMode ? Ii.map((ui => [ui, ii.callbacks[ui]])) : Wi.i.map((ui => [ui, ii.callbacks[ui]]))).map((ii => {
+         let [Ui, ei] = ii;
+         return (0, Gi.jsx)(Si, {
+           plugin: Ui,
+           callbacks: ei,
+           disabled: ui
+         }, Ui)
+       }));
+       return Ui ? (0, Gi.jsx)("div", {
+         className: "PluginsGrid",
+         children: Ri
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20006-L20059` → after: `L244-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L244-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L244-L285) · [Before (L20006-L20059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20006-L20059)

```diff
-       if ("object" === typeof VV && null !== VV) {
-         var GV = VV.$$typeof;
-         switch (GV) {
-           case kV:
-             switch (VV = VV.type) {
-               case lV:
-               case KV:
-               case fV:
-               case MV:
-               case LV:
-                 return VV;
-               default:
-                 switch (VV = VV && VV.$$typeof) {
-                   case dV:
-                   case IV:
-                   case XV:
- ... (38 more removed lines; see GitHub link above)
+       let {
+         plugin: ui,
+         callbacks: {
+           isEnabled: Ui,
+           GV: ei
+         },
+         disabled: Wi
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)(), vi = Ui();
+       return (0, Gi.jsxs)(li.e, {
+         level: 2,
+         className: Ri()("PluginCard", {
+           PluginCardEnabled: vi,
+           PluginCardDisabledForm: Wi
+ ... (26 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20061-L20094` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L287-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L287-L303) · [Before (L20061-L20094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20061-L20094)

```diff
-   },
-   9270: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => lV,
-       c: () => KV
-     });
-     var kV = FV(9272),
-       iV = FV(9279);
- 
-     function lV() {
-       var VV, GV, FV = (0, iV.d)().unknown(void 0),
-         fV = FV.domain,
-         KV = FV.range,
-         yV = 0,
-         IV = 1,
-         dV = !1,
- ... (18 more removed lines; see GitHub link above)
+     const Pi = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       Di = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20132-L20157` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L306) · [Before (L20132-L20157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20132-L20157)

```diff
-   9272: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(VV);
-           break;
-         default:
-           this.range(GV).domain(VV)
-       }
-       return this
-     }
- 
-     function iV(VV, GV) {
-       switch (arguments.length) {
- ... (10 more removed lines; see GitHub link above)
+   38902: (ii, ui, Ui) => {
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20168-L20203` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L311-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L311-L317) · [Before (L20168-L20203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20168-L20203)

```diff
-     class kV extends Map {
-       constructor(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KV;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: GV
-             }
-           }), null != VV)
-           for (const [FV, kV] of VV) this.set(FV, kV)
-       }
-       get(VV) {
-         return super.get(iV(this, VV))
-       }
- ... (20 more removed lines; see GitHub link above)
+     var ei = Ui(1557),
+       Ri = (Ui(80), Ui(1320)),
+       Wi = Ui.n(Ri),
+       mi = Ui(7387),
+       li = Ui(476),
+       Gi = Ui(1470),
+       Ii = Ui(1366);
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20205` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L319) · [Before (L20205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20205)

```diff
-     function lV(VV, GV) {
+     function vi(ii) {
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20207-L20208` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L321-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L321-L324) · [Before (L20207-L20208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20207-L20208)

```diff
-         _intern: FV,
-         _key: kV
+         value: ui,
+         onChange: Ui,
+         showAll: Ri,
+         disabled: vi = !1
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20210-L20211` → after: `L326-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L326-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L326-L354) · [Before (L20210-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20210-L20211)

```diff
-       const iV = kV(GV);
-       return FV.has(iV) ? FV.get(iV) : (FV.set(iV, GV), GV)
+       const {
+         t: Si
+       } = (0, Gi.H)();
+       return (0, Ii.jsxs)("div", {
+         className: Wi()("BloxdForm GamemodeForm", {
+           BasicOptions: !Ri
+         }),
+         children: [(0, Ii.jsx)("div", {
+           className: "SectionTitle",
+           children: Si("classic:defaultGamemode")
+         }), (0, Ii.jsx)(ei.e, {
+           level: 2,
+           className: "SectionBody",
+           children: mi.D.map((ii => Ri || (0, mi.v)(ii) ? (0, Ii.jsx)("button", {
+             type: "button",
+             className: Wi()("WorldGamemode", {
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20214` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L357) · [Before (L20214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20214)

```diff
-     function fV(VV, GV) {
+     function Si(ii) {
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20216-L20217` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L359-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L359-L364) · [Before (L20216-L20217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20216-L20217)

```diff
-         _intern: FV,
-         _key: kV
+         mapTypes: ui,
+         value: Ui,
+         onChange: Ri,
+         showAll: vi,
+         disabled: Si = !1,
+         children: Pi
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20219-L20372` → after: `L366-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L366-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L366-L394) · [Before (L20219-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20219-L20372)

```diff
-       const iV = kV(GV);
-       return FV.has(iV) && (GV = FV.get(iV), FV.delete(iV)), GV
-     }
- 
-     function KV(VV) {
-       return null !== VV && "object" === typeof VV ? VV.valueOf() : VV
-     }
-     var yV = FV(9272);
-     const IV = Symbol("implicit");
- 
-     function dV() {
-       var VV = new kV,
-         GV = [],
-         FV = [],
-         iV = IV;
- 
- ... (138 more removed lines; see GitHub link above)
+       const {
+         t: Di
+       } = (0, Gi.H)();
+       return (0, Ii.jsxs)("div", {
+         className: Wi()("BloxdForm MapTypeForm", {
+           BasicOptions: !vi
+         }),
+         children: [(0, Ii.jsx)("div", {
+           className: "SectionTitle",
+           children: Di("customLobby:mapType")
+         }), (0, Ii.jsx)(ei.e, {
+           level: 2,
+           className: "SectionBody",
+           children: ui.map((ii => vi || (0, mi.z)(ii) ? (0, Ii.jsx)("button", {
+             type: "button",
+             className: Wi()("MapType", {
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L20376-L20391` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/154.js#L397-L398) · [Before (L20376-L20391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/154.js#L20376-L20391)

```diff
-   9074: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => lV
-     });
-     var kV = !0,
-       iV = "Invariant failed";
- 
-     function lV(VV, GV) {
-       if (!VV) {
-         if (kV) throw new Error(iV);
-         var FV = "function" === typeof GV ? GV() : GV,
-           lV = FV ? "".concat(iV, ": ").concat(FV) : iV;
-         throw new Error(lV)
-       }
-     }
-   }
+   8293: () => {},
+   38891: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155, 708];
+ export const ids = [155];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L4-L21) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L4-L6)

```diff
-   10349: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => dV
+   8348: (ii, ui) => {
+     ui.d = function(ii, ui) {
+       if (ii && ui) {
+         var Ui = Array.isArray(ui) ? ui : ui.split(","),
+           ei = ii.name || "",
+           Ri = (ii.type || "").toLowerCase(),
+           Wi = Ri.replace(/\/.*$/, "");
+         return Ui.some((function(ii) {
+           var ui = ii.trim().toLowerCase();
+           return "." === ui.charAt(0) ? ei.toLowerCase().endsWith(ui) : ui.endsWith("/*") ? Wi === ui.replace(/\/.*$/, "") : Ri === ui
+         }))
+       }
+       return !0
+     }
+   },
+   8324: (ii, ui, Ui) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L8-L14` → after: `L23-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L23-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L23-L555) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L8-L14)

```diff
-     var kV = FV(2043),
-       iV = FV(1979),
-       lV = FV(1565),
-       fV = FV(10354),
-       KV = FV(10331),
-       yV = FV(7957),
-       IV = FV(1444);
+     var ei = Ui(80),
+       Ri = Ui(8330),
+       Wi = Ui.n(Ri);
+ 
+     function mi(ii, ui, Ui, ei) {
+       return new(Ui || (Ui = Promise))((function(Ri, Wi) {
+         function mi(ii) {
+           try {
+             Gi(ei.next(ii))
+           } catch (ui) {
+             Wi(ui)
+           }
+         }
+ 
+         function li(ii) {
+           try {
+ ... (517 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L17-L28` → after: `L558-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L558-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L558-L950) · [Before (L17-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L17-L28)

```diff
-       const {
-         t: VV
-       } = (0, lV.D)(), GV = (0, kV.useNavigatePreserveSearch)();
-       return (0, KV.b)(), (0, IV.jsxs)("div", {
-         className: "ShaderPackPublishPage AnimFadeIn",
-         children: [(0, IV.jsx)("div", {
-           className: "ShaderPackPublishBack",
-           children: (0, IV.jsx)(iV.c, {
-             onClick: () => {
-               GV(yV.N)
-             },
-             children: VV("shaderPackListing:backToPacks")
+       for (var ii = arguments.length, ui = new Array(ii), Ui = 0; Ui < ii; Ui++) ui[Ui] = arguments[Ui];
+       return function(ii) {
+         for (var Ui = arguments.length, ei = new Array(Ui > 1 ? Ui - 1 : 0), Ri = 1; Ri < Ui; Ri++) ei[Ri - 1] = arguments[Ri];
+         return ui.some((function(ui) {
+           return !bi(ii) && ui && ui.apply(void 0, [ii].concat(ei)), bi(ii)
+         }))
+       }
+     }
+ 
+     function Li(ii) {
+       return "audio/*" === ii || "video/*" === ii || "image/*" === ii || "text/*" === ii || /\w+\/[-+.\w]+/g.test(ii)
+     }
+ 
+     function Ci(ii) {
+       return /^.*\.[\w]+$/.test(ii)
+     }
+ ... (377 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L30-L38` → after: `L952-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L952-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L952-L1042) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L30-L38)

```diff
-         }), (0, IV.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: VV("shaderPackListing:publishTitle")
-         }), (0, IV.jsx)(fV.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: VV => {
-             GV((0, yV.T)(VV.packId), {
-               replace: !0
-             })
+         }), [Wi, Ou, Xu, qi]),
+         Tu = (0, ei.useCallback)((function() {
+           if (mu.current) {
+             Fi({
+               type: "openDialog"
+             }), fi();
+             var ii = {
+               multiple: Gi,
+               types: Ei
+             };
+             window.showOpenFilePicker(ii).then((function(ii) {
+               return Wi(ii)
+             })).then((function(ii) {
+               Ou(ii, null), Fi({
+                 type: "closeDialog"
+               })
+ ... (75 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L40` → after: `L1044-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1044-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L1044-L1075) · [Before (L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L40)

```diff
-         })]
+         }), [yi, qu, hu, gu, ru, Yu, du, su, tu, ti, Ti, Ri]),
+         Eu = (0, ei.useCallback)((function(ii) {
+           ii.stopPropagation()
+         }), []),
+         fu = (0, ei.useMemo)((function() {
+           return function() {
+             var ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               ui = ii.refKey,
+               Ui = void 0 === ui ? "ref" : ui,
+               ei = ii.onChange,
+               Ri = ii.onClick,
+               Wi = Su(ii, eu);
+             return Iu(Iu({}, vu({
+               accept: Hi,
+               multiple: Gi,
+               type: "file",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L43-L58` → after: `L1078-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L1078-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/155.js#L1078-L1113) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/155.js#L43-L58)

```diff
-   },
-   10419: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV,
-       i: () => lV
-     });
-     var kV = FV(36);
-     const iV = "shaderPack";
-     async function lV() {
-       var VV;
-       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
-     }
-   },
-   8082: (VV, GV, FV) => {
-     var kV = FV(8090);
+ 
+     function Qu(ii, ui) {
+       switch (ui.type) {
+         case "focus":
+           return Iu(Iu({}, ii), {}, {
+             isFocused: !0
+           });
+         case "blur":
+           return Iu(Iu({}, ii), {}, {
+             isFocused: !1
+           });
+         case "openDialog":
+           return Iu(Iu({}, Zu), {}, {
+             isFileDialogActive: !0
+           });
+         case "closeDialog":
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L5-L19493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L5-L19493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L5-L19493) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L4)

```diff
-   10448: (VV, GV, FV) => {
+   9542: function(ii, ui, Ui) {
+     var ei;
+     ! function() {
+       var Ri, Wi = 1e9,
+         mi = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         li = !0,
+         Gi = "[DecimalError] ",
+         Ii = Gi + "Invalid argument: ",
+         vi = Gi + "Exponent out of range: ",
+         Si = Math.floor,
+ ... (19473 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L12-L15` → after: `L19501-L19554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19501-L19554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19501-L19554) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L12-L15)

```diff
-     Object.defineProperty(GV, "__esModule", {
-       value: !0
-     }), GV.default = void 0;
-     var iV = XV(FV(1414)),
+ 
+     function Ri(ii, ui) {
+       var Ui = Object.keys(ii);
+       if (Object.getOwnPropertySymbols) {
+         var ei = Object.getOwnPropertySymbols(ii);
+         ui && (ei = ei.filter((function(ui) {
+           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
+         }))), Ui.push.apply(Ui, ei)
+       }
+       return Ui
+     }
+ 
+     function Wi(ii) {
+       for (var ui = 1; ui < arguments.length; ui++) {
+         var Ui = null != arguments[ui] ? arguments[ui] : {};
+         ui % 2 ? Ri(Object(Ui), !0).forEach((function(ui) {
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L17-L19` → after: `L19556-L19574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19556-L19574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19556-L19574) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L17-L19)

```diff
-         if (!GV && VV && VV.__esModule) return VV;
-         if (null === VV || "object" !== kV(VV) && "function" !== typeof VV) return {
-           default: VV
+         var Ui = ii.x,
+           ei = ii.y,
+           Ri = ui.cx,
+           Wi = ui.cy,
+           mi = function(ii, ui) {
+             var Ui = ii.x,
+               ei = ii.y,
+               Ri = ui.x,
+               Wi = ui.y;
+             return Math.sqrt(Math.pow(Ui - Ri, 2) + Math.pow(ei - Wi, 2))
+           }({
+             x: Ui,
+             y: ei
+           }, {
+             x: Ri,
+             y: Wi
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L21-L24` → after: `L19576-L19668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19576-L19668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19576-L19668) · [Before (L21-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L21-L24)

```diff
-         var FV = dV(GV);
-         if (FV && FV.has(VV)) return FV.get(VV);
-         var iV = {},
-           lV = Object.defineProperty && Object.getOwnPropertyDescriptor;
+         var li = (Ui - Ri) / mi,
+           Ii = Math.acos(li);
+         return ei > Wi && (Ii = 2 * Math.PI - Ii), {
+           radius: mi,
+           angle: Gi(Ii),
+           angleInRadian: Ii
+         }
+       },
+       Si = function(ii, ui) {
+         var Ui = ui.startAngle,
+           ei = ui.endAngle,
+           Ri = Math.floor(Ui / 360),
+           Wi = Math.floor(ei / 360);
+         return ii + 360 * Math.min(Ri, Wi)
+       },
+       Pi = function(ii, ui) {
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L26-L35` → after: `L19670-L19680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19670-L19680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19670-L19680) · [Before (L26-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L26-L35)

```diff
-           if ("default" !== fV && Object.prototype.hasOwnProperty.call(VV, fV)) {
-             var KV = lV ? Object.getOwnPropertyDescriptor(VV, fV) : null;
-             KV && (KV.get || KV.set) ? Object.defineProperty(iV, fV, KV) : iV[fV] = VV[fV]
-           } iV.default = VV, FV && FV.set(VV, iV);
-         return iV
-       }(FV(76)),
-       fV = XV(FV(8078)),
-       KV = XV(FV(10451)),
-       yV = FV(10456),
-       IV = FV(1444);
+           if (Object.prototype.hasOwnProperty.call(ii, ei)) {
+             if (ui.indexOf(ei) >= 0) continue;
+             Ui[ei] = ii[ei]
+           } return Ui
+       }(ii, ui);
+       if (Object.getOwnPropertySymbols) {
+         var Wi = Object.getOwnPropertySymbols(ii);
+         for (ei = 0; ei < Wi.length; ei++) Ui = Wi[ei], ui.indexOf(Ui) >= 0 || Object.prototype.propertyIsEnumerable.call(ii, Ui) && (Ri[Ui] = ii[Ui])
+       }
+       return Ri
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L38-L43` → after: `L19683-L19725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19683-L19725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19683-L19725) · [Before (L38-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L38-L43)

```diff
-       if ("function" !== typeof WeakMap) return null;
-       var GV = new WeakMap,
-         FV = new WeakMap;
-       return (dV = function(VV) {
-         return VV ? FV : GV
-       })(VV)
+       return Oi = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
+         return typeof ii
+       } : function(ii) {
+         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
+       }, Oi(ii)
+     }
+     var ti = {
+         click: "onClick",
+         mousedown: "onMouseDown",
+         mouseup: "onMouseUp",
+         mouseover: "onMouseOver",
+         mousemove: "onMouseMove",
+         mouseout: "onMouseOut",
+         mouseenter: "onMouseEnter",
+         mouseleave: "onMouseLeave",
+         touchcancel: "onTouchCancel",
+ ... (27 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L46-L48` → after: `L19728-L19809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19728-L19809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19728-L19809) · [Before (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L46-L48)

```diff
-     function XV(VV) {
-       return VV && VV.__esModule ? VV : {
-         default: VV
+     function ji(ii, ui) {
+       var Ui = ki(ii, ui);
+       return Ui && Ui[0]
+     }
+     var ni = function(ii) {
+         if (!ii || !ii.props) return !1;
+         var ui = ii.props,
+           Ui = ui.width,
+           ei = ui.height;
+         return !(!(0, Xi.E)(Ui) || Ui <= 0 || !(0, Xi.E)(ei) || ei <= 0)
+       },
+       Vi = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
+       Hi = function(ii) {
+         return ii && ii.type && Gi()(ii.type) && Vi.indexOf(ii.type) >= 0
+       },
+       Ei = function(ii) {
+ ... (66 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L53-L65` → after: `L19841-L19896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19841-L19896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19841-L19896) · [Before (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L53-L65)

```diff
-       var FV = "undefined" !== typeof Symbol && VV[Symbol.iterator] || VV["@@iterator"];
-       if (!FV) {
-         if (Array.isArray(VV) || (FV = function(VV, GV) {
-             if (!VV) return;
-             if ("string" === typeof VV) return LV(VV, GV);
-             var FV = Object.prototype.toString.call(VV).slice(8, -1);
-             "Object" === FV && VV.constructor && (FV = VV.constructor.name);
-             if ("Map" === FV || "Set" === FV) return Array.from(VV);
-             if ("Arguments" === FV || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FV)) return LV(VV, GV)
-           }(VV)) || GV && VV && "number" === typeof VV.length) {
-           FV && (VV = FV);
-           var kV = 0,
-             iV = function() {};
+       var Ui = Object.keys(ii);
+       if (Object.getOwnPropertySymbols) {
+         var ei = Object.getOwnPropertySymbols(ii);
+         ui && (ei = ei.filter((function(ui) {
+           return Object.getOwnPropertyDescriptor(ii, ui).enumerable
+         }))), Ui.push.apply(Ui, ei)
+       }
+       return Ui
+     }
+ 
+     function Gi(ii) {
+       for (var ui = 1; ui < arguments.length; ui++) {
+         var Ui = null != arguments[ui] ? arguments[ui] : {};
+         ui % 2 ? li(Object(Ui), !0).forEach((function(ui) {
+           Ii(ii, ui, Ui[ui])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ii, Object.getOwnPropertyDescriptors(Ui)) : li(Object(Ui)).forEach((function(ui) {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L67-L79` → after: `L19898-L19901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19898-L19901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19898-L19901) · [Before (L67-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L67-L79)

```diff
-             s: iV,
-             n: function() {
-               return kV >= VV.length ? {
-                 done: !0
-               } : {
-                 done: !1,
-                 value: VV[kV++]
-               }
-             },
-             e: function(VV) {
-               throw VV
-             },
-             f: iV
+             type: Ii.props.iconType || Ui.props.legendType,
+             value: ii.name,
+             color: ii.fill,
+             payload: ii
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L82` → after: `L19919-L19986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19919-L19986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19919-L19986) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       })), Gi(Gi(Gi({}, Pi), ei.e.getWithHeight(Ii, mi)), {}, {
+         payload: vi,
+         item: Ii
+       })
+     }
+   },
+   9311: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => li
+     });
+     var ei = Ui(9314),
+       Ri = Ui.n(ei),
+       Wi = Ui(8590),
+       mi = Ui.n(Wi);
+ 
+     function li(ii, ui, Ui) {
+ ... (52 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L84-L102` → after: `L19988-L20031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R19988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L19988-L20031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L19988-L20031) · [Before (L84-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L84-L102)

```diff
-       var lV, fV = !0,
-         KV = !1;
-       return {
-         s: function() {
-           FV = FV.call(VV)
-         },
-         n: function() {
-           var VV = FV.next();
-           return fV = VV.done, VV
-         },
-         e: function(VV) {
-           KV = !0, lV = VV
-         },
-         f: function() {
-           try {
-             fV || null == FV.return || FV.return()
- ... (3 more removed lines; see GitHub link above)
+   },
+   8784: (ii, ui) => {
+     var Ui, ei = Symbol.for("react.element"),
+       Ri = Symbol.for("react.portal"),
+       Wi = Symbol.for("react.fragment"),
+       mi = Symbol.for("react.strict_mode"),
+       li = Symbol.for("react.profiler"),
+       Gi = Symbol.for("react.provider"),
+       Ii = Symbol.for("react.context"),
+       vi = Symbol.for("react.server_context"),
+       Si = Symbol.for("react.forward_ref"),
+       Pi = Symbol.for("react.suspense"),
+       Di = Symbol.for("react.suspense_list"),
+       Zi = Symbol.for("react.memo"),
+       Xi = Symbol.for("react.lazy"),
+       Qi = Symbol.for("react.offscreen");
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L107-L110` → after: `L20121-L20125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20121-L20125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20121-L20125) · [Before (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L107-L110)

```diff
-     function LV(VV, GV) {
-       (null == GV || GV > VV.length) && (GV = VV.length);
-       for (var FV = 0, kV = new Array(GV); FV < GV; FV++) kV[FV] = VV[FV];
-       return kV
+     function mi(ii) {
+       var ui = ii.copy;
+       return ii.padding = ii.paddingOuter, delete ii.paddingInner, delete ii.paddingOuter, ii.copy = function() {
+         return mi(ui())
+       }, ii
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L114-L116` → after: `L20134-L20141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20134-L20141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20134-L20141) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L114-L116)

```diff
-       for (var FV = 0; FV < GV.length; FV++) {
-         var kV = GV[FV];
-         kV.enumerable = kV.enumerable || !1, kV.configurable = !0, "value" in kV && (kV.writable = !0), Object.defineProperty(VV, kV.key, kV)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(ii);
+           break;
+         default:
+           this.range(ui).domain(ii)
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L121-L123` → after: `L20147-L20156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20147-L20156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20147-L20156) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L121-L123)

```diff
-       return RV = Object.setPrototypeOf || function(VV, GV) {
-         return VV.__proto__ = GV, VV
-       }, RV(VV, GV)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof ii ? this.interpolator(ii) : this.range(ii);
+           break;
+         default:
+           this.domain(ii), "function" === typeof ui ? this.interpolator(ui) : this.range(ui)
+       }
+       return this
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L125-L147` → after: `L20158-L20191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20158-L20191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20158-L20191) · [Before (L125-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L125-L147)

```diff
- 
-     function eV(VV) {
-       var GV = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (VV) {
-           return !1
-         }
-       }();
-       return function() {
-         var FV, iV = YV(VV);
-         if (GV) {
-           var lV = YV(this).constructor;
- ... (7 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       d: () => Ri,
+       f: () => ei
+     })
+   },
+   9485: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi,
+       h: () => Ii
+     });
+     class ei extends Map {
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : li;
+         if (super(), Object.defineProperties(this, {
+             _intern: {
+               value: new Map
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L151-L153` → after: `L20196-L20202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20196-L20202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20196-L20202) · [Before (L151-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L151-L153)

```diff
-     function gV(VV) {
-       if (void 0 === VV) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return VV
+     function Ri(ii, ui) {
+       let {
+         _intern: Ui,
+         _key: ei
+       } = ii;
+       const Ri = ei(ui);
+       return Ui.has(Ri) ? Ui.get(Ri) : ui
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L156-L159` → after: `L20205-L20211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20205-L20211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20205-L20211) · [Before (L156-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L156-L159)

```diff
-     function YV(VV) {
-       return YV = Object.setPrototypeOf ? Object.getPrototypeOf : function(VV) {
-         return VV.__proto__ || Object.getPrototypeOf(VV)
-       }, YV(VV)
+     function Wi(ii, ui) {
+       let {
+         _intern: Ui,
+         _key: ei
+       } = ii;
+       const Ri = ei(ui);
+       return Ui.has(Ri) ? Ui.get(Ri) : (Ui.set(Ri, ui), ui)
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L162-L168` → after: `L20214-L20220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20214-L20220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20214-L20220) · [Before (L162-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L162-L168)

```diff
-     function wV(VV, GV, FV) {
-       return GV in VV ? Object.defineProperty(VV, GV, {
-         value: FV,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : VV[GV] = FV, VV
+     function mi(ii, ui) {
+       let {
+         _intern: Ui,
+         _key: ei
+       } = ii;
+       const Ri = ei(ui);
+       return Ui.has(Ri) && (ui = Ui.get(Ri), Ui.delete(Ri)), ui
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L202-L465` → after: `L20223-L20224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20223-L20224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20223-L20224) · [Before (L202-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L202-L465)

```diff
-         function fV(VV, GV) {
-           var FV;
-           return function(VV, GV) {
-             if (!(VV instanceof GV)) throw new TypeError("Cannot call a class as a function")
-           }(this, fV), wV(gV(FV = lV.call(this, VV, GV)), "handleFormat", (function(VV) {
-             var GV = FV.props.format;
-             return GV ? GV(VV) : VV
-           })), wV(gV(FV), "handleUpdate", (function() {
-             if (FV.slider) {
-               var VV = FV.props.orientation,
-                 GV = (0, yV.capitalize)(oV.orientation[VV].dimension),
-                 kV = FV.slider["offset".concat(GV)],
-                 iV = FV.handle["offset".concat(GV)];
-               FV.setState({
-                 limit: kV - iV,
-                 grab: iV / 2
- ... (248 more removed lines; see GitHub link above)
+     function li(ii) {
+       return null !== ii && "object" === typeof ii ? ii.valueOf() : ii
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L467-L469` → after: `L20226-L20227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20226-L20227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20226-L20227) · [Before (L467-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L467-L469)

```diff
-   },
-   8082: (VV, GV, FV) => {
-     var kV = FV(8090);
+     var Gi = Ui(9482);
+     const Ii = Symbol("implicit");
```

#### 21. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L471` → after: `L20229-L20233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20229-L20233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20229-L20233) · [Before (L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L471)

```diff
-     function iV() {}
+     function vi() {
+       var ii = new ei,
+         ui = [],
+         Ui = [],
+         Ri = Ii;
```

#### 22. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L473-L478` → after: `L20235-L20239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20235-L20239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20235-L20239) · [Before (L473-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L473-L478)

```diff
-     function lV() {}
-     lV.resetWarningCache = iV, VV.exports = function() {
-       function VV(VV, GV, FV, iV, lV, fV) {
-         if (fV !== kV) {
-           var KV = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw KV.name = "Invariant Violation", KV
+       function Wi(ei) {
+         let Wi = ii.get(ei);
+         if (void 0 === Wi) {
+           if (Ri !== Ii) return Ri;
+           ii.set(ei, Wi = ui.push(ei) - 1)
```

#### 23. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L481-L482` → after: `L20243-L20246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20243-L20246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20243-L20246) · [Before (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L481-L482)

```diff
- 
-       function GV() {
+       return Wi.domain = function(Ui) {
+         if (!arguments.length) return ui.slice();
+         ui = [], ii = new ei;
+         for (const ei of Ui) ii.has(ei) || ii.set(ei, ui.push(ei) - 1);
```

#### 24. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L484-L509` → after: `L20248-L20254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20248-L20254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20248-L20254) · [Before (L484-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L484-L509)

```diff
-       }
-       VV.isRequired = VV;
-       var FV = {
-         array: VV,
-         bigint: VV,
-         bool: VV,
-         func: VV,
-         number: VV,
-         object: VV,
-         string: VV,
-         symbol: VV,
-         any: VV,
-         arrayOf: GV,
-         element: VV,
-         elementType: VV,
-         instanceOf: GV,
- ... (10 more removed lines; see GitHub link above)
+       }, Wi.range = function(ii) {
+         return arguments.length ? (Ui = Array.from(ii), Wi) : Ui.slice()
+       }, Wi.unknown = function(ii) {
+         return arguments.length ? (Ri = ii, Wi) : Ri
+       }, Wi.copy = function() {
+         return vi(ui, Ui).unknown(Ri)
+       }, Gi.f.apply(Wi, arguments), Wi
```

#### 25. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L512-L520` → after: `L20257-L20259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20257-L20259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20257-L20259) · [Before (L512-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L512-L520)

```diff
-   8078: (VV, GV, FV) => {
-     VV.exports = FV(8082)()
-   },
-   8090: VV => {
-     VV.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   10451: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => AV
+   9556: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => ei
```

#### 26. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L522-L649` → after: `L20261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20261) · [Before (L522-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L522-L649)

```diff
-     var kV = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function VV(VV, GV) {
-           var FV = -1;
-           return VV.some((function(VV, kV) {
-             return VV[0] === GV && (FV = kV, !0)
-           })), FV
-         }
-         return function() {
-           function GV() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(GV.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (112 more removed lines; see GitHub link above)
+     Array.prototype.slice;
```

#### 27. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L652` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20264) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L652)

```diff
-       return parseFloat(VV) || 0
+       return "object" === typeof ii && "length" in ii ? ii : Array.from(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L654` → after: `L20266-L20267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20266-L20267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20266-L20267) · [Before (L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L654)

```diff
- 
+   },
+   9424: (ii, ui, Ui) => {
```

#### 29. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L656-L659` → after: `L20269-L20271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20269-L20271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20269-L20271) · [Before (L656-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L656-L659)

```diff
-       for (var GV = [], FV = 1; FV < arguments.length; FV++) GV[FV - 1] = arguments[FV];
-       return GV.reduce((function(GV, FV) {
-         return GV + LV(VV["border-" + FV + "-width"])
-       }), 0)
+       return function() {
+         return ii
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L663-L671` → after: `L20287-L20299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20287-L20299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20287-L20299) · [Before (L663-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L663-L671)

```diff
-       var GV = VV.clientWidth,
-         FV = VV.clientHeight;
-       if (!GV && !FV) return MV;
-       var kV = XV(VV).getComputedStyle(VV),
-         iV = function(VV) {
-           for (var GV = {}, FV = 0, kV = ["top", "right", "bottom", "left"]; FV < kV.length; FV++) {
-             var iV = kV[FV],
-               lV = VV["padding-" + iV];
-             GV[iV] = LV(lV)
+       this._ += ii[0];
+       for (let ui = 1, Ui = ii.length; ui < Ui; ++ui) this._ += arguments[ui] + ii[ui]
+     }
+     class Gi {
+       constructor(ii) {
+         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == ii ? li : function(ii) {
+           let ui = Math.floor(ii);
+           if (!(ui >= 0)) throw new Error(`invalid digits: ${ii}`);
+           if (ui > 15) return li;
+           const Ui = 10 ** ui;
+           return function(ii) {
+             this._ += ii[0];
+             for (let ui = 1, ei = ii.length; ui < ei; ++ui) this._ += Math.round(arguments[ui] * Ui) / Ui + ii[ui]
```

#### 31. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L673-L692` → after: `L20301-L20359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20301-L20359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20301-L20359) · [Before (L673-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L673-L692)

```diff
-           return GV
-         }(kV),
-         lV = iV.left + iV.right,
-         fV = iV.top + iV.bottom,
-         KV = LV(kV.width),
-         yV = LV(kV.height);
-       if ("border-box" === kV.boxSizing && (Math.round(KV + lV) !== GV && (KV -= jV(kV, "left", "right") + lV), Math.round(yV + fV) !== FV && (yV -= jV(kV, "top", "bottom") + fV)), ! function(VV) {
-           return VV === XV(VV).document.documentElement
-         }(VV)) {
-         var IV = Math.round(KV + lV) - GV,
-           dV = Math.round(yV + fV) - FV;
-         1 !== Math.abs(IV) && (KV -= IV), 1 !== Math.abs(dV) && (yV -= dV)
-       }
-       return YV(iV.left, iV.top, KV, yV)
-     }
-     var eV = "undefined" !== typeof SVGGraphicsElement ? function(VV) {
- ... (4 more removed lines; see GitHub link above)
+         }(ii)
+       }
+       moveTo(ii, ui) {
+         this._append`M${this._x0=this._x1=+ii},${this._y0=this._y1=+ui}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(ii, ui) {
+         this._append`L${this._x1=+ii},${this._y1=+ui}`
+       }
+       quadraticCurveTo(ii, ui, Ui, ei) {
+         this._append`Q${+ii},${+ui},${this._x1=+Ui},${this._y1=+ei}`
+       }
+       bezierCurveTo(ii, ui, Ui, ei, Ri, Wi) {
+         this._append`C${+ii},${+ui},${+Ui},${+ei},${this._x1=+Ri},${this._y1=+Wi}`
+ ... (43 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L695-L698` → after: `L20362-L20372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20362-L20372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20362-L20372) · [Before (L695-L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L695-L698)

```diff
-       return iV ? eV(VV) ? function(VV) {
-         var GV = VV.getBBox();
-         return YV(0, 0, GV.width, GV.height)
-       }(VV) : RV(VV) : MV
+       let ui = 3;
+       return ii.digits = function(Ui) {
+         if (!arguments.length) return ui;
+         if (null == Ui) ui = null;
+         else {
+           const ii = Math.floor(Ui);
+           if (!(ii >= 0)) throw new RangeError(`invalid digits: ${Ui}`);
+           ui = ii
+         }
+         return ii
+       }, () => new Gi(ui)
```

#### 33. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L701-L706` → after: `L20383-L20388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R20383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L20383-L20388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/156.js#L20383-L20388) · [Before (L701-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/156.js#L701-L706)

```diff
-     function YV(VV, GV, FV, kV) {
-       return {
-         x: VV,
-         y: GV,
-         width: FV,
-         height: kV
+     function Wi(ii, ui) {
+       if (!ii) {
+         if (ei) throw new Error(Ri);
+         var Ui = "function" === typeof ui ? ui() : ui,
+           Wi = Ui ? "".concat(Ri, ": ").concat(Ui) : Ri;
+         throw new Error(Wi)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L3)

```diff
- export const ids = [157];
+ export const ids = [157, 710];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L5-L14` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L4-L42) · [Before (L5-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L5-L14)

```diff
-   41553: (VV, GV) => {
-     var FV = "anchor",
-       kV = [9875],
-       iV = "f13d",
-       lV = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     GV.e = {
-       prefix: "fas",
-       iconName: FV,
-       icon: [576, 512, kV, iV, lV]
-     }, GV.g = GV.e
+   10579: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => vi
+     });
+     var ei = Ui(2013),
+       Ri = Ui(1939),
+       Wi = Ui(1470),
+       mi = Ui(10586),
+       li = Ui(10554),
+       Gi = Ui(8208),
+       Ii = Ui(1366);
+ 
+     function vi() {
+       const {
+         t: ii
+       } = (0, Wi.H)(), ui = (0, ei.useNavigatePreserveSearch)();
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L16-L18` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L44-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L44-L47) · [Before (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L16-L18)

```diff
-   10735: (VV, GV) => {
-     Object.defineProperty(GV, "__esModule", {
-       value: !0
+   10660: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       g: () => Wi
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L20-L28` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L49-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L49-L55) · [Before (L20-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L20-L28)

```diff
-     var FV = "bolt",
-       kV = [9889, "zap"],
-       iV = "f0e7",
-       lV = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     GV.definition = {
-       prefix: "fas",
-       iconName: FV,
-       icon: [448, 512, kV, iV, lV]
-     }, GV.faBolt = GV.definition, GV.prefix = "fas", GV.iconName = FV, GV.width = 448, GV.height = 512, GV.ligatures = kV, GV.unicode = iV, GV.svgPathData = lV, GV.aliases = kV
+     var ei = Ui(45);
+     const Ri = "shaderPack";
+     async function Wi() {
+       var ii;
+       let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L30-L294` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L57-L58) · [Before (L30-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L30-L294)

```diff
-   10825: (VV, GV) => {
-     var FV = "circle",
-       kV = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       iV = "f111",
-       lV = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     GV.b = {
-       prefix: "fas",
-       iconName: FV,
-       icon: [512, 512, kV, iV, lV]
-     }, GV.c = GV.b
-   },
-   41556: (VV, GV) => {
-     var FV = "cloud",
-       kV = [9729],
-       iV = "f0c2",
-       lV = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
- ... (249 more removed lines; see GitHub link above)
+   8339: (ii, ui, Ui) => {
+     var ei = Ui(8345);
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L337-L338` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L101-L102) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L337-L338)

```diff
-   8078: (VV, GV, FV) => {
-     VV.exports = FV(8082)()
+   8330: (ii, ui, Ui) => {
+     ii.exports = Ui(8339)()
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L340` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/157.js#L104) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/157.js#L340)

```diff
-   8090: VV => {
+   8345: ii => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 159];
+ export const ids = [158];
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4-L7` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L4-L446) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/158.js#L4-L7)

```diff
-   8101: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV,
-       c: () => lV
+   10704: (ii, ui, Ui) => {
+     function ei(ii) {
+       return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ii) {
+         return typeof ii
+       } : function(ii) {
+         return ii && "function" == typeof Symbol && ii.constructor === Symbol && ii !== Symbol.prototype ? "symbol" : typeof ii
+       }, ei(ii)
+     }
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
+     }), ui.default = void 0;
+     var Ri = Si(Ui(1320)),
+       Wi = function(ii, ui) {
+         if (!ui && ii && ii.__esModule) return ii;
+         if (null === ii || "object" !== ei(ii) && "function" !== typeof ii) return {
+           default: ii
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L9-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L448-L449) · [Before (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/158.js#L9-L28)

```diff
-     var kV = FV(1572),
-       iV = FV(2019);
-     async function lV(VV, GV) {
-       try {
-         return await iV.e.getGame(VV, GV, !0)
-       } catch (FV) {
-         if ((0, iV.f)(FV)) throw FV;
-         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
-       }
-     }
-     async function fV(VV) {
-       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (4 more removed lines; see GitHub link above)
+     var ti = Oi;
+     ui.default = ti
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L30-L36` → after: `L451-L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L451-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L451-L520) · [Before (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/158.js#L30-L36)

```diff
-   13157: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => MV,
-       h: () => yV,
-       l: () => IV,
-       n: () => XV,
-       q: () => LV
+   10698: (ii, ui, Ui) => {
+     var ei;
+     ui.e = void 0;
+     var Ri = ((ei = Ui(10704)) && ei.__esModule ? ei : {
+       default: ei
+     }).default;
+     ui.e = Ri
+   },
+   10716: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
+     }), ui.capitalize = function(ii) {
+       return ii.charAt(0).toUpperCase() + ii.substr(1)
+     }, ui.clamp = function(ii, ui, Ui) {
+       return Math.min(Math.max(ii, ui), Ui)
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L38-L104` → after: `L522-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L522-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L522-L794) · [Before (L38-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/158.js#L38-L104)

```diff
-     var kV = FV(453),
-       iV = FV(1614),
-       lV = FV(2459);
-     const fV = 5e3;
- 
-     function KV(VV) {
-       return VV.code !== kV.o.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.uG ? null : void 0 !== VV.debugResult.error ? (0, lV.c)(VV.debugResult.error) ? "unreachable" : null : VV.message === kV.p || VV.message === kV.m ? "noServer" : null
-     }
- 
-     function yV(VV, GV) {
-       return iV.c.errorWithCode(VV, kV.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== GV && Number.isFinite(GV) ? {
-           retryAfterMs: GV
-         } : {}
-       })
- ... (51 more removed lines; see GitHub link above)
+     var ei = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function ii(ii, ui) {
+           var Ui = -1;
+           return ii.some((function(ii, ei) {
+             return ii[0] === ui && (Ui = ei, !0)
+           })), Ui
+         }
+         return function() {
+           function ui() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(ui.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (257 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L106-L248` → after: `L796-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L796-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/158.js#L796-L799) · [Before (L106-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/158.js#L106-L248)

```diff
-         if (!kV.result.isError()) return FV.placed(), kV;
-         const VV = kV.result.asError(),
-           {
-             retryAfterMs: IV,
-             ...dV
-           } = VV.debugResult,
-           XV = void 0 === IV ? KV(VV) : null;
-         if (void 0 === IV && null === XV) return kV;
-         const MV = await FV.waitToAskAgain(null !== IV && void 0 !== IV ? IV : fV, null === XV ? null : null !== (yV = kV.askedAt) && void 0 !== yV ? yV : kV.at);
-         if ("left" === MV) return null;
-         if ("over" === MV) {
-           if (null !== XV && !lV) return kV;
-           return {
-             result: iV.c.errorWithCode(VV.message, VV.code, {
-               ...dV,
-               serverWaitEnded: !0
- ... (127 more removed lines; see GitHub link above)
+         return (ui = ti.get(this))[ii].apply(ui, arguments)
+       }
+     }));
+     const qi = "undefined" !== typeof Wi.ResizeObserver ? Wi.ResizeObserver : Ti
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4` → after: `L5-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L5-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L5-L343) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/159.js#L4)

```diff
-   8101: (VV, GV, FV) => {
+   41658: (ii, ui) => {
+     var Ui = "anchor",
+       ei = [9875],
+       Ri = "f13d",
+       Wi = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     ui.d = {
+       prefix: "fas",
+       iconName: Ui,
+       icon: [576, 512, ei, Ri, Wi]
+     }, ui.e = ui.d
+   },
+   11019: (ii, ui) => {
+     Object.defineProperty(ui, "__esModule", {
+       value: !0
+     });
+     var Ui = "bolt",
+ ... (323 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L6-L7` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L345) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/159.js#L6-L7)

```diff
-       b: () => fV,
-       c: () => lV
+       d: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L9-L17` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L347-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L347-L366) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/159.js#L9-L17)

```diff
-     var kV = FV(1572),
-       iV = FV(2019);
-     async function lV(VV, GV) {
-       try {
-         return await iV.e.getGame(VV, GV, !0)
-       } catch (FV) {
-         if ((0, iV.f)(FV)) throw FV;
-         return console.error("Failed to get game, asking again", FV), await iV.e.getGame(VV, GV, !0)
-       }
+     var ei = Ui(80);
+     const Ri = ei.useLayoutEffect;
+     const Wi = function(ii) {
+       var ui = (0, ei.useRef)(ii);
+       return Ri((function() {
+         ui.current = ii
+       })), ui
+     };
+     var mi = function(ii) {
+       var ui = Wi(ii);
+       (0, ei.useEffect)((function() {
+         var ii = function(ii) {
+           var Ui;
+           if (null != ui.current && (Ui = ui.current(ii)), ii.defaultPrevented && (ii.returnValue = ""), "string" === typeof Ui) return ii.returnValue = Ui, Ui
+         };
+         return window.addEventListener("beforeunload", ii),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L19-L41` → after: `L368-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L368-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/159.js#L368-L482) · [Before (L19-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/159.js#L19-L41)

```diff
-     async function fV(VV) {
-       const GV = await fetch(`${kV.clientSideServerUrls.s3Url}/${VV}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === GV.status || 403 === GV.status) return null;
-       if (!GV.ok) throw new Error(`Failed to download the texture pack (${GV.status})`);
-       return await GV.json()
-     }
-   },
-   44358: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       gamePackSource: () => iV
-     });
-     var kV = FV(8101);
- ... (7 more removed lines; see GitHub link above)
+   },
+   42328: ii => {
+     var ui, Ui = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       ei = /OS X/.test(Ui),
+       Ri = /Opera/.test(Ui),
+       Wi = !/like Gecko/.test(Ui) && !Ri,
+       mi = ii.exports = {
+         0: ei ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+ ... (99 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160, 165, 202];
+ export const ids = [160, 161];
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4-L55` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L4-L55)

```diff
-   8133: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       c: () => IV
-     });
-     var kV = FV(76),
-       iV = FV(1979),
-       lV = FV(1565),
-       fV = FV(116),
-       KV = FV(6088),
-       yV = FV(1444);
- 
-     function IV() {
-       return !(0, fV.isMobile)()
-     }
- 
- ... (36 more removed lines; see GitHub link above)
+   8353: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L58-L94` → after: `L7-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L7-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L7-L92) · [Before (L58-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L58-L94)

```diff
-       f: () => yV
-     });
-     var kV = FV(1897),
-       iV = FV(8115),
-       lV = FV(1444);
-     const fV = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel",
-       sky: "shaderPack:variantSky"
-     };
- 
-     function KV(VV) {
-       let {
- ... (21 more removed lines; see GitHub link above)
+       g: () => Wi
+     });
+     var ei = Ui(1478),
+       Ri = Ui(1996);
+     async function Wi(ii, ui) {
+       try {
+         return await Ri.d.getGame(ii, ui, !0)
+       } catch (Ui) {
+         if ((0, Ri.f)(Ui)) throw Ui;
+         return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
+       }
+     }
+     async function mi(ii) {
+       const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
+         headers: {
+           Accept: "application/json"
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L96-L220` → after: `L94-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L94-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L94-L124) · [Before (L96-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L96-L220)

```diff
-             })]
-           }, GV)
-         })), FV > 0 && (0, lV.jsx)("li", {
-           children: kV("shaderPack:moreErrors", {
-             count: String(FV)
-           })
-         })]
-       })
-     }
- 
-     function yV(VV) {
-       let {
-         className: GV,
-         label: FV,
-         diagnostics: iV,
-         t: fV
- ... (109 more removed lines; see GitHub link above)
+             }))
+           }(Ui, this.joinSignal) ? "again" : "left")
+       }
+       placed() {
+         this.shownWaiting && this.onWaiting(!1)
+       }
+     }
+     async function Di(ii, ui, Ui) {
+       let ei = ii,
+         Wi = !1;
+       for (;;) {
+         var Gi;
+         if (!ei.result.isError()) return Ui.placed(), ei;
+         const ii = ei.result.asError(),
+           {
+             retryAfterMs: Ii,
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L226-L279` → after: `L131-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L131-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L131-L141) · [Before (L226-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L226-L279)

```diff
-   8115: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => fV,
-       f: () => lV
-     });
-     var kV = FV(8120);
-     const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];
- 
-     function lV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kV = {};
-       for (const iV in FV) kV[iV] = `\0${iV}\0`;
-       return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+   44338: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       gamePackSource: () => Ri
+     });
+     var ei = Ui(8353);
+ 
+     function Ri(ii) {
+       return {
+         packKey: async ui => (await (0, ei.g)(ii, ui)).customTexturePackKey,
+         fetchPack: ei.d
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L282-L333` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L144) · [Before (L282-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L282-L333)

```diff
-   10423: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
-     });
-     var kV = FV(76),
-       iV = FV(7961),
-       lV = FV(1565),
-       fV = FV(7957),
-       KV = FV(1444);
-     const yV = "\ue000",
-       IV = "\ue001",
-       dV = new RegExp(`([${yV}${IV}])`);
- 
-     function XV(VV) {
-       let {
-         href: GV,
- ... (36 more removed lines; see GitHub link above)
+   55511: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L335-L572` → after: `L146-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L146-L185) · [Before (L335-L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L335-L572)

```diff
-       ShaderPackPublishForm: () => oV
-     });
-     var kV = FV(76),
-       iV = FV(7961),
-       lV = FV(770),
-       fV = FV(8124),
-       KV = FV(1897),
-       yV = FV(1979),
-       IV = FV(2351),
-       dV = FV(1472),
-       XV = FV(10360),
-       MV = FV(10369),
-       LV = FV(2019),
-       jV = FV(1565),
-       RV = FV(10375),
-       eV = FV(10405),
- ... (222 more removed lines; see GitHub link above)
+       fetchGuestContext: () => Zi,
+       guestJoinTarget: () => Oi,
+       guestJoinWithPack: () => Qi,
+       guestPackForGame: () => Xi,
+       invalidateGuestTrafficCode: () => si
+     });
+     var ei = Ui(1515),
+       Ri = Ui(1478),
+       Wi = Ui(1996),
+       mi = Ui(121),
+       li = Ui(42206),
+       Gi = Ui(13466),
+       Ii = Ui(1399),
+       vi = Ui(41858),
+       Si = Ui(44338),
+       Pi = Ui(44078);
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L575-L606` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L188-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L188-L198) · [Before (L575-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L575-L606)

```diff
- 
-     function fV() {
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
-       })), lV
-     }
- 
-     function KV() {
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
-     }
- ... (16 more removed lines; see GitHub link above)
+     async function di() {
+       if ((null === zi || zi.hasExpired()) && (Yi ??= (0, Ii.fetchAnonymousUserContext)(!0, {
+           canPrompt: !1
+         }).then((ii => {
+           zi = ii
+         })).finally((() => {
+           Yi = null
+         })), await Yi), null === zi) throw new Error("no guest context to post as");
+       return zi.getMetricsCookies()
+     }
+     async function si() {
```

#### 9. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L608-L683` → after: `L200-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L200-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L200-L217) · [Before (L608-L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L608-L683)

```diff
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
-         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
-       return kV ? {
-         forWarnings: kV,
-         errors: FV,
-         warnings: []
-       } : {
-         forWarnings: kV,
-         errors: VV.errors,
-         warnings: FV
-       }
-     }
- 
-     function XV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
- ... (60 more removed lines; see GitHub link above)
+       await (null === (ii = zi) || void 0 === ii ? void 0 : ii.invalidateTrafficCode())
+     }
+     async function Oi(ii, ui, Ui) {
+       let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       Di();
+       const vi = null !== mi && void 0 !== mi ? mi : await (0, Ii.fetchAnonymousUserContext)(!0, {
+         canPrompt: !1
+       });
+       if (zi = vi, vi.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
+       const Si = await async function(ii, ui, Ui) {
+         const Ri = async Ri => {
+           const mi = performance.now();
+           let Ii;
+           try {
+             const mi = await Wi.d.matchmakePlayer(ii, ui, Ui, (0, li.b)(), Ri);
+             Ii = "gameServerHost" in mi ? ei.c.value(mi) : (0, Gi.g)(mi.failReason)
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L685-L689` → after: `L219-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L219-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L219-L239) · [Before (L685-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L685-L689)

```diff
-         };
-       return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
-     }
- 
-     function jV(VV, GV, FV) {
+           return {
+             result: Ii,
+             at: performance.now(),
+             askedAt: mi
+           }
+         }, mi = new Gi.c((new AbortController).signal, (() => {})), Ii = await (0, Gi.m)(await Ri(!1), Ri, mi);
+         if (!Ii.result.isError()) return Ii.result.getValue();
+         const vi = Ii.result.asError(),
+           {
+             error: Si
+           } = vi.debugResult;
+         if (Si instanceof Error) throw Si;
+         if (void 0 !== Si) throw new Error(vi.message);
+         throw new Error(`matchmaking refused: ${vi.message}`)
+       }(vi, ui, ii), Zi = performance.now(), Xi = Ri.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Si.gameServerHost);
+       if (Xi.isError()) throw new Error(`no socket URL for ${Si.gameServerHost}: ${Xi.asError().message}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L691-L803` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L241-L243) · [Before (L691-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L691-L803)

```diff
-         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === GV.length,
-         errors: GV.slice(0, yV),
-         moreErrors: Math.max(0, GV.length - yV),
-         offInStrict: FV.offInStrict,
-         warnings: FV.warnings
-       }
-     }
-   },
-   8124: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => fV,
-       l: () => kV,
-       o: () => RV,
-       p: () => XV,
- ... (97 more removed lines; see GitHub link above)
+         target: {
+           ...await (0, Pi.d)(vi, Qi, Ui, !1),
+           postCookies: di
```

#### 12. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L805-L878` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L245-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/160.js#L245-L246) · [Before (L805-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/160.js#L805-L878)

```diff
-         KV = new Set(iV.map((VV => {
-           let [GV] = VV;
-           return fV(GV)?.root ?? GV
-         }))),
-         yV = (VV, FV) => {
-           const kV = VV.replace(/_?0$/, "");
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
-         },
-         IV = new Map;
-       for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
-       const dV = iV.reduce(((VV, GV) => {
-           let [, FV] = GV;
-           return Math.max(VV, FV + 1)
-         }), 0),
-         XV = Array.from({
-           length: dV
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: Zi,
+         freshMs: Pi.c
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161, 292];
+ export const ids = [161];
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4-L16230` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L4) · [Before (L4-L16230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L4-L16230)

```diff
-   39356: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
-     });
-     var kV = FV(76);
-     const iV = 2e3,
-       lV = 10;
- 
-     function fV(VV) {
-       let {
-         waiting: GV,
-         store: FV,
-         data: fV,
-         arrived: KV,
-         onArrived: yV,
-         onGaveUp: IV
- ... (16211 more removed lines; see GitHub link above)
+   8353: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16233-L16235` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L7) · [Before (L16233-L16235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L16233-L16235)

```diff
-       e: () => IV,
-       g: () => RV,
-       j: () => jV
+       g: () => Wi
```

#### 4. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16237-L16301` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L9-L10) · [Before (L16237-L16301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L16237-L16301)

```diff
-     var kV = FV(453),
-       iV = FV(1634),
-       lV = FV(1572),
-       fV = FV(1475),
-       KV = FV(2421);
-     const yV = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function IV(VV) {
-       return yV[VV]
-     }
- 
- ... (49 more removed lines; see GitHub link above)
+     var ei = Ui(1478),
+       Ri = Ui(1996);
```

#### 5. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16409-L16416` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L13) · [Before (L16409-L16416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L16409-L16416)

```diff
-         const VV = IV(),
-           GV = navigator.gpu;
-         if (void 0 === VV || void 0 === GV) return !1;
-         const FV = await (0, fV.o)(GV, {
-           seed: !1,
-           compatibility: VV
-         });
-         return "string" !== typeof FV && FV.compatibility && !(0, fV.i)(FV.adapter)
+         return await Ri.d.getGame(ii, ui, !0)
```

#### 6. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16418-L16623` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L15-L16) · [Before (L16418-L16623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L16418-L16623)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", VV), !1
-       }
-     }
-   },
-   9784: (VV, GV, FV) => {
-     function kV(VV) {
-       let GV = lV[VV];
-       const FV = VV.split(" ");
-       if (FV.splice(FV.length - 2, 2), FV.length > 0) {
-         const VV = FV.join(" "),
-           kV = iV[VV];
-         kV && (GV = kV)
-       }
-       return GV
-     }
-     FV.d(GV, {
- ... (190 more removed lines; see GitHub link above)
+         if ((0, Ri.f)(Ui)) throw Ui;
+         return console.error("Failed to get game, asking again", Ui), await Ri.d.getGame(ii, ui, !0)
```

#### 7. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L16626-L17009` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L19-L22) · [Before (L16626-L17009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L16626-L17009)

```diff
-   },
-   9974: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       f: () => fV
-     });
-     const kV = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (368 more removed lines; see GitHub link above)
+     async function mi(ii) {
+       const ui = await fetch(`${ei.clientSideServerUrls.s3Url}/${ii}`, {
+         headers: {
+           Accept: "application/json"
```

#### 8. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17011-L17180` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L24-L27) · [Before (L17011-L17180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L17011-L17180)

```diff
-       };
- 
-     function fV(VV) {
-       var GV;
-       return null !== (GV = lV[VV]) && void 0 !== GV ? GV : {
-         translationKey: ""
-       }
-     }
-     const KV = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
- ... (154 more removed lines; see GitHub link above)
+       });
+       if (404 === ui.status || 403 === ui.status) return null;
+       if (!ui.ok) throw new Error(`Failed to download the texture pack (${ui.status})`);
+       return await ui.json()
```

#### 9. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17183-L17195` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L30-L32) · [Before (L17183-L17195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L17183-L17195)

```diff
-   39415: () => {},
-   8124: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV,
-       h: () => fV,
-       l: () => kV,
-       o: () => RV,
-       p: () => XV,
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+   44338: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       gamePackSource: () => Ri
```

#### 10. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17197-L17256` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L34) · [Before (L17197-L17256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L17197-L17256)

```diff
-     const kV = 5;
- 
-     function iV(VV) {
-       return VV === kV
-     }
- 
-     function lV(VV) {
-       return [...VV.features]
-     }
-     const fV = 262144,
-       KV = 256,
-       yV = 256;
- 
-     function IV(VV) {
-       if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
-       const GV = [];
- ... (44 more removed lines; see GitHub link above)
+     var ei = Ui(8353);
```

#### 11. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L17351-L17362` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/161.js#L38-L39) · [Before (L17351-L17362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/161.js#L17351-L17362)

```diff
-         named: [...MV].sort(((VV, GV) => {
-           let [FV] = VV, [kV] = GV;
-           return FV < kV ? -1 : FV > kV ? 1 : 0
-         })).map((VV => {
-           let [GV, FV] = VV;
-           return {
-             name: GV,
-             id: FV
-           }
-         })),
-         aliases: [...LV.values()],
-         layers: XV
+         packKey: async ui => (await (0, ei.g)(ii, ui)).customTexturePackKey,
+         fetchPack: ei.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162, 165, 202];
+ export const ids = [162, 167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8120: (VV, GV, FV) => {
+   8386: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6-L10` → after: `L6-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L6-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L6-L561) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L6-L10)

```diff
-       b: () => kV.l,
-       f: () => iV,
-       h: () => kV.q
-     });
-     var kV = FV(8124);
+       e: () => vi,
+       h: () => Ii
+     });
+     var ei = Ui(80),
+       Ri = Ui(1939),
+       Wi = Ui(1470),
+       mi = Ui(121),
+       li = Ui(6413),
+       Gi = Ui(1366);
+ 
+     function Ii() {
+       return !(0, mi.isMobile)()
+     }
+ 
+     function vi(ii) {
+       let {
+ ... (540 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L16` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L567) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L16)

```diff
-   43874: (VV, GV, FV) => {
+   10630: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L18-L101` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L569) · [Before (L18-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L18-L101)

```diff
-       d: () => LV,
-       installListedShaderPack: () => MV
-     });
-     var kV = FV(7961),
-       iV = FV(8124),
-       lV = FV(1572),
-       fV = FV(10375),
-       KV = FV(8120),
-       yV = FV(5846),
-       IV = FV(5860),
-       dV = FV(10411),
-       XV = FV(10405);
-     async function MV(VV) {
-       const GV = await (0, fV.loadPageShaderPackCompiler)();
-       if (null === GV) return {
-         kind: "failed",
- ... (68 more removed lines; see GitHub link above)
+       b: () => mi,
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L104` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L572) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L104)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L109` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L577) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L109)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L115` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L583) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L115)

```diff
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L124` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L592) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L124)

```diff
-   10405: (VV, GV, FV) => {
+   10641: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L126-L134` → after: `L594-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L594-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L594-L602) · [Before (L126-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L126-L134)

```diff
-       b: () => dV,
-       e: () => LV,
-       h: () => XV
-     });
-     var kV = FV(5868),
-       iV = FV(10409),
-       lV = FV(10411),
-       fV = FV(10393),
-       KV = FV(817);
+       c: () => vi,
+       g: () => Di,
+       i: () => Si
+     });
+     var ei = Ui(6174),
+       Ri = Ui(10646),
+       Wi = Ui(10652),
+       mi = Ui(10630),
+       li = Ui(792);
```

#### 11. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L140` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L608) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L140)

```diff
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
+       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
```

#### 12. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L154-L155` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L622-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L622-L623) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L154-L155)

```diff
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
+       return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
```

#### 13. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L161` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L629) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L161)

```diff
-         return (0, KV.b)(VV, "validate the shader pack")
+         return (0, li.d)(ii, "validate the shader pack")
```

#### 14. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L164` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L632) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L164)

```diff
-       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
+       if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
```

#### 15. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L197` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L665) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L197)

```diff
-         return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
+         return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
```

#### 16. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L206` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L674) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L206)

```diff
-       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
+       let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
```

#### 17. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L208` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L676) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L208)

```diff
-       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
+       const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
```

#### 18. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L213` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L681) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L213)

```diff
-           validation: dV ? IV : {
+           validation: vi ? Ii : {
```

#### 19. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L232` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L700) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L232)

```diff
-   8124: (VV, GV, FV) => {
+   8383: (ii, ui, Ui) => {
```

#### 20. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L236-L237` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L706-L707) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L236-L237)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 21. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L239-L243` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L709-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L709-L711) · [Before (L239-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L239-L243)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 22. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L262` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L730) · [Before (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L262)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 23. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L271` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L739) · [Before (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L271)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 24. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L279` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L747) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L279)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 25. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L282` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L750) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L282)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 26. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L307-L310` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L775-L778) · [Before (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L307-L310)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 27. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L343` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/162.js#L811) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/162.js#L343)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163, 165, 202, 203, 207];
+ export const ids = [163, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   8120: (VV, GV, FV) => {
+   39395: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6-L8` → after: `L6-L16177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L16177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L6-L16177) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L6-L8)

```diff
-       b: () => kV.l,
-       f: () => iV,
-       h: () => kV.q
+       d: () => mi
+     });
+     var ei = Ui(80);
+     const Ri = 2e3,
+       Wi = 10;
+ 
+     function mi(ii) {
+       let {
+         waiting: ui,
+         store: Ui,
+         data: mi,
+         arrived: li,
+         onArrived: Gi,
+         onGaveUp: Ii
+       } = ii;
+       const vi = (0, ei.useRef)({
+ ... (16156 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L10-L14` → after: `L16179-L16187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16179-L16187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16179-L16187) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L10-L14)

```diff
-     var kV = FV(8124);
-     const iV = [!1, !0].flatMap((VV => ["terrain", "liquid", "model", "sky"].map((GV => ({
-       strict: VV,
-       program: GV
-     })))))
+     var ei = Ui(22);
+ 
+     function Ri(ii, ui) {
+       return ii && !ui
+     }
+ 
+     function Wi() {
+       return Ri(ei.c.get("isTouchScreen"), ei.c.get("clientEscMenuOptions").touchActionButtons)
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L16-L45` → after: `L16189-L16214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16189-L16214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16189-L16214) · [Before (L16-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L16-L45)

```diff
-   10411: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       forgetOwnShaderPack: () => OV,
-       forgetShaderPackActiveHint: () => UV,
-       isOtherApiVersion: () => BV,
-       isShaderPackActive: () => pV,
-       loadOwnShaderPack: () => oV,
-       pageShaderPackValidationVersion: () => mV,
-       reconcileStoredShaderPackHint: () => CV,
-       removeShaderPack: () => TV,
-       removeShaderPackIf: () => cV,
-       replaceShaderPack: () => tV,
-       restoreOwnShaderPack: () => wV,
-       saveShaderPack: () => gV,
-       shaderPackNeedsCheck: () => DV,
-       storedPackOutcome: () => aV,
- ... (14 more removed lines; see GitHub link above)
+   39367: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     const ei = (0, Ui(1881).e)((ii => ii.PadLobbyShortcuts))
+   },
+   39361: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       C: () => Pi,
+       E: () => Gi,
+       I: () => vi,
+       L: () => Yi,
+       c: () => Wi,
+       g: () => Ri,
+       h: () => li,
+       k: () => Si,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L47-L54` → after: `L16216-L16219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16216-L16219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16216-L16219) · [Before (L47-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L47-L54)

```diff
-     function LV(VV, GV, FV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, kV.v)(VV.files),
-         validation: GV,
-         ...FV && {
-           listing: FV
-         }
+     function mi(ii) {
+       if ("" !== ii) return {
+         "--team": (0, ei.M)(ii),
+         "--teamText": (0, ei.N)(ii)
```

#### 7. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L59-L62` → after: `L16224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16224) · [Before (L59-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L59-L62)

```diff
-       return Object.keys(VV.files).map((GV => ({
-         path: GV,
-         source: VV.files[GV]
-       })))
+       return `${(0,ei.K)(ii)} Bed`
```

#### 8. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L67-L68` → after: `L16228-L16229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16228-L16229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16228-L16229) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L67-L68)

```diff
-       const GV = RV.then(VV);
-       return RV = GV.catch((() => {})), GV
+       const ui = /^_?(\w+) Bed$/.exec(ii);
+       return ui ? (0, ei.B)(ui[1]) : null
```

#### 9. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L72-L75` → after: `L16233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16233) · [Before (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L72-L75)

```diff
-       return eV((async () => {
-         const FV = await qV(VV, GV);
-         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
-       }))
+       return ii(`${Ri}team_${ui}`)
```

#### 10. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L79-L82` → after: `L16237-L16247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16237-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16237-L16247) · [Before (L79-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L79-L82)

```diff
-       return eV((async () => {
-         const FV = await (0, IV.i)(!0);
-         return !(null !== FV && void 0 === FV.preset && !await lV.g.setItem(XV, FV)) && (null === VV ? (await AV(), !0) : qV(VV, GV))
-       }))
+       return [...ii.filter((ii => {
+         let [Ui] = ii;
+         return Ui === ui
+       })), ...ii.filter((ii => {
+         let [Ui] = ii;
+         return Ui !== ui
+       }))]
+     }
+ 
+     function Si(ii, ui) {
+       return ii(`${Ri}phase_${ui}`)
```

#### 11. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L86` → after: `L16251-L16309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16251-L16309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16251-L16309) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L86)

```diff
-       return eV((async () => {
+       switch (ii) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+         case "slowerRespawns":
+           return null
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L88-L89` → after: `L16311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16311) · [Before (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L88-L89)

```diff
-         const FV = null !== (GV = await lV.g.getItem(XV)) && void 0 !== GV ? GV : null;
-         return null !== FV && await qV(FV, VV) ? (await lV.g.removeItem(XV), FV) : null
+         return (null === (Ri = ii[ui]) || void 0 === Ri ? void 0 : Ri.inventoryAmount) === Ui[ei]
```

#### 13. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L94` → after: `L16336-L16360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16336-L16360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16336-L16360) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L94)

```diff
-       return null !== (VV = await lV.g.getItem(XV)) && void 0 !== VV ? VV : null
+       let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
+     }
+   },
+   38974: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Yi,
+       i: () => Ii,
+       l: () => Xi,
+       n: () => Zi
+     });
+     var ei = Ui(433),
+       Ri = Ui(1545),
+       Wi = Ui(1478),
+       mi = Ui(1399),
+       li = Ui(2363);
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L97-L100` → after: `L16363-L16364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16363-L16364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16363-L16364) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L97-L100)

```diff
-     function OV() {
-       return eV((async () => {
-         await lV.g.removeItem(XV)
-       }))
+     function vi(ii) {
+       return (0, li.b)(ii) ? "outdated" : ii instanceof ei.d ? 429 === ii.httpCode ? "busy" : "server" : "offline"
```

#### 15. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L104` → after: `L16368-L16391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16368-L16391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16368-L16391) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L104)

```diff
-       return eV((async () => JSON.stringify(await (0, IV.i)()) === JSON.stringify(VV) && (null === GV ? (await AV(), !0) : qV(GV, FV))))
+       return (0, mi.postJsonWithMetricsCookiesAndJsonResponse)(`${Wi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+         retries: 3
+       }, ii.getMetricsCookies()).catch((ii => (console.error("Bad response from the server when trying to change name:", ui, ii), {
+         outcome: "failed",
+         failure: vi(ii)
+       })))
+     }
+ 
+     function Pi(ii) {
+       return "outcome" in ii && "failed" === ii.outcome
+     }
+ 
+     function Di(ii) {
+       return console.error("Error when trying to get with new name from DB", ii), {
+         outcome: "refused",
+         message: ii
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L107-L108` → after: `L16394-L16402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16394-L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16394-L16402) · [Before (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L107-L108)

```diff
-       const FV = await lV.g.setItem(IV.e, VV);
-       return FV && JV(VV, GV), FV
+       const Ui = await Si(ii, "/index/name/update", {
+         name: ui
+       });
+       return Pi(Ui) ? Ui : "err" in Ui ? Di(Ui.err) : Ui.nameExists ? {
+         outcome: "taken"
+       } : (ii.setPlayerName(ui), {
+         outcome: "changed",
+         name: ui
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L110-L111` → after: `L16404-L16437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16404-L16437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16404-L16437) · [Before (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L110-L111)

```diff
-     async function AV() {
-       await lV.g.removeItem(IV.e), (0, KV.i)(null)
+ 
+     function Qi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const ei = 1 === ui ? 1 : 10 ** (ui - 1),
+         Wi = String(ei + Math.floor(Ui() * (10 ** ui - ei)));
+       return `${ii.slice(0,Ri.k-ui)}${Wi}`
+     }
+     const zi = [1, 2, 3, 4];
+     async function Yi(ii, ui) {
+       const Ui = await Xi(ii, ui);
+       if ("taken" !== Ui.outcome) return Ui;
+       for (const ei of zi) {
+         const Ui = Qi(ui, ei),
+           Ri = await Xi(ii, Ui);
+         if ("taken" !== Ri.outcome) return Ri
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L114-L115` → after: `L16440-L16444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16440-L16444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16440-L16444) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L114-L115)

```diff
-     function TV() {
-       return eV(AV)
+     function mi(ii) {
+       return null === Ri ? ii : {
+         horizontal: Math.min(ii.horizontal, Ri.horizontal),
+         vertical: Math.min(ii.vertical, Ri.vertical)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L119-L122` → after: `L16448-L16449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16448-L16449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16448-L16449) · [Before (L119-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L119-L122)

```diff
-       return eV((async () => {
-         const GV = await (0, IV.i)(!0);
-         return !(null === GV || !VV(GV)) && (await AV(), !0)
-       }))
+       const [ui, Ui] = (0, ei.b)(ii);
+       return null === Ri ? [ui, Ui] : [Math.max(ii[0], Math.min(ui, Ri.horizontal)), Math.max(ii[1], Math.min(Ui, Ri.vertical))]
```

#### 20. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L125-L126` → after: `L16462-L16464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16462-L16464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16462-L16464) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L125-L126)

```diff
-     function pV(VV, GV) {
-       return "active" === aV(VV, GV).kind
+     function li() {
+       var ii;
+       return null === (ii = ei.c.get("showDistantNametags")) || void 0 === ii || ii
```

#### 21. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L129` → after: `L16467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16467) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L129)

```diff
-     function aV(VV, GV) {
+     function Gi() {
```

#### 22. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L131-L158` → after: `L16469-L16677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16469-L16677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16469-L16677) · [Before (L131-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L131-L158)

```diff
-       if (null === VV) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if ((0, fV.p)(VV)) return {
-         kind: "active"
-       };
-       if (BV(VV)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.ok) && (VV.validation.failedInGame || !VV.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === GV) return {
- ... (12 more removed lines; see GitHub link above)
+       return null !== (ii = function() {
+         const ii = new URLSearchParams(window.location.search).get(Wi),
+           ui = null === ii || "" === ii ? NaN : Number(ii);
+         return Number.isFinite(ui) && ui >= 0 ? Math.min(ui, mi) : null
+       }()) && void 0 !== ii ? ii : li() ? 0 : Ri
+     }
+   },
+   9990: (ii, ui, Ui) => {
+     function ei(ii) {
+       let ui = Wi[ii];
+       const Ui = ii.split(" ");
+       if (Ui.splice(Ui.length - 2, 2), Ui.length > 0) {
+         const ii = Ui.join(" "),
+           ei = Ri[ii];
+         ei && (ui = ei)
+       }
+ ... (193 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L163` → after: `L16869-L16895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16869-L16895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16869-L16895) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L163)

```diff
-       return !(0, iV.h)(VV.manifest.apiVersion)
+       let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof ii) {
+         if (!Number.isFinite(ii)) return "0";
+         if (Math.abs(ii) < 100) {
+           const ui = ii < 0 ? "-" : "",
+             Ui = Math.abs(ii);
+           return Ui >= 10 ? `${ui}${Ui.toFixed(1).replace(/\.0$/,"")}` : `${ui}${Ui.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         ui = BigInt(Math.floor(ii))
+       } else ui = ii;
+       const Ri = ui < 0n ? -ui : ui,
+         Wi = ui < 0n ? "-" : "",
+         mi = Ri.toString();
+       if (mi.length <= Ui) return `${Wi}${mi}`;
+       const li = 3 * Math.floor((mi.length - 1) / 3);
+       if (li < 3) return `${Wi}${mi}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L167` → after: `L16914-L16926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16914-L16926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16914-L16926) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L167)

```diff
-       return MV ??= VV.mJ((0, dV.shaderPackTextures)()), MV
+       const ui = Math.abs(ii),
+         Ui = ii < 0 ? "-" : "";
+       for (const {
+           threshold: ei,
+           suffix: Ri
+         }
+         of Wi)
+         if (ui >= ei) {
+           const ii = ui / ei;
+           if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
+           let Wi;
+           return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
+         } return `${Ui}${ui}`
```

#### 25. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L170` → after: `L16935-L16955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16935-L16955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16935-L16955) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L170)

```diff
-     function DV(VV, GV) {
+     function Ri(ii) {
+       return [Math.max(ei.e.maxChunkHorizAddDistance, ii[0]), Math.max(ei.e.maxChunkVertAddDistance, ii[1])]
+     }
+   },
+   9974: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Qi,
+       h: () => zi,
+       i: () => Zi,
+       l: () => Si,
+       p: () => Pi
+     });
+     var ei = Ui(9982),
+       Ri = Ui(9997),
+       Wi = Ui(9990),
+       mi = Ui(159);
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L172` → after: `L16957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16957) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L172)

```diff
-       return (null === (FV = VV.validation) || void 0 === FV ? void 0 : FV.headerVersion) !== mV(GV)
+       return !li.has(ii) && !Gi.test(ii) && (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.name) === ii
```

#### 27. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L176-L179` → after: `L16961-L16970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16961-L16970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16961-L16970) · [Before (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L176-L179)

```diff
-       return eV((async () => {
-         const GV = await (0, IV.i)(!0);
-         (null !== VV || null !== GV && null !== (0, fV.s)(GV)) && JV(GV, VV)
-       }))
+       return Ii.has(ii)
+     }
+ 
+     function Pi(ii) {
+       return vi(ii) || Si(ii)
+     }
+     const Di = ["SuperGem", "MemberCore"];
+ 
+     function Zi(ii) {
+       return Di.includes(ii)
```

#### 28. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L183-L185` → after: `L16975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16975) · [Before (L183-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L183-L185)

```diff
-       return eV((async () => {
-         (0, KV.i)(null)
-       }))
+       return null === Xi && (Ri.i.finish(), Xi = Object.keys(Ri.l).filter(vi).sort(((ii, ui) => Number(void 0 === Ri.l[ii].type) - Number(void 0 === Ri.l[ui].type)))), Xi
```

#### 29. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L188-L189` → after: `L16978-L16980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16978-L16980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16978-L16980) · [Before (L188-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L188-L189)

```diff
-     function JV(VV, GV) {
-       null !== VV && pV(VV, GV) && !(0, yV.shaderPackPresetTestStopsForcing)(VV) ? (0, KV.i)(null !== (0, fV.s)(VV) ? "builtIn" : "active") : (0, KV.i)(null)
+     function zi(ii) {
+       var ui, Ui;
+       return ("GrayscaleArmour" === (null === (ui = (0, mi.e)(Ri.l, ii)) || void 0 === ui ? void 0 : ui.type) || Object.hasOwn(Wi.d, ii)) && null !== (Ui = (0, Wi.f)(ii)) && void 0 !== Ui ? Ui : null
```

#### 30. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L192` → after: `L16983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16983) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L192)

```diff
-   10419: (VV, GV, FV) => {
+   39303: (ii, ui, Ui) => {
```

#### 31. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L195` → after: `L16986-L16988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16986-L16988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16986-L16988) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L195)

```diff
-       i: () => lV
+       f: () => mi,
+       i: () => Ii,
+       j: () => Gi
```

#### 32. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L197-L199` → after: `L16990-L17067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R16990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L16990-L17067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L16990-L17067) · [Before (L197-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L197-L199)

```diff
-     var kV = FV(36);
-     const iV = "shaderPack";
-     async function lV() {
+     var ei = Ui(171);
+     const Ri = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       Wi = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (62 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L201-L202` → after: `L17069-L17173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17069-L17173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17069-L17173) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L201-L202)

```diff
-       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+       return null !== (ui = Wi[ii]) && void 0 !== ui ? ui : {
+         translationKey: ""
+       }
+     }
+     const li = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+ ... (89 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L205` → after: `L17176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17176) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L205)

```diff
-   10393: (VV, GV, FV) => {
+   9982: (ii, ui, Ui) => {
```

#### 35. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L208` → after: `L17179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17179) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L208)

```diff
-       shaderPackTextures: () => KV
+       g: () => Ri
```

#### 36. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L210-L223` → after: `L17181-L17231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17181-L17231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17181-L17231) · [Before (L210-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L210-L223)

```diff
-     var kV = FV(8124);
-     let iV = null,
-       lV = null;
- 
-     function fV() {
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
-       })), lV
-     }
+     const ei = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
+       Ri = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+   },
+   10132: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri,
+       h: () => Wi
+     });
+     var ei = Ui(10042);
+     const Ri = "Air",
+       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   39455: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+ ... (35 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L225-L227` → after: `L17233-L17234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17233-L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17233-L17234) · [Before (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L225-L227)

```diff
-     function KV() {
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
+     function Si(ii) {
+       return Math.ceil(ii / 16384 * 1e3)
```

#### 38. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L230` → after: `L17237-L17238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17237-L17238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17237-L17238) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L230)

```diff
-   8124: (VV, GV, FV) => {
+   39448: () => {},
+   8383: (ii, ui, Ui) => {
```

#### 39. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L234-L235` → after: `L17244-L17245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17244-L17245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17244-L17245) · [Before (L234-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L234-L235)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 40. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L237-L241` → after: `L17247-L17249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17247-L17249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17247-L17249) · [Before (L237-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L237-L241)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 41. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L260` → after: `L17268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17268) · [Before (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L260)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 42. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L269` → after: `L17277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17277) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L269)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 43. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L277` → after: `L17285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17285) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L277)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 44. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L280` → after: `L17288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17288) · [Before (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L280)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 45. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L305-L308` → after: `L17313-L17316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17313-L17316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17313-L17316) · [Before (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L305-L308)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 46. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L341` → after: `L17349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R17349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L17349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/163.js#L17349) · [Before (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/163.js#L341)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L2)

```diff
- export const ids = [164, 165, 202];
+ export const ids = [164, 167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8120: (VV, GV, FV) => {
+   8378: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L6-L8)

```diff
-       b: () => kV.l,
-       f: () => iV,
-       h: () => kV.q
+       c: () => ei.h,
+       e: () => Ri,
+       i: () => ei.p
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L10)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 5. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L16-L21` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L16-L19) · [Before (L16-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L16-L21)

```diff
-   42096: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       ShaderPackPage: () => LV,
-       harnessShaderPackMode: () => gV,
-       setHarnessUrlShaderPack: () => eV,
-       shaderPackPage: () => RV
+   43869: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Di,
+       installListedShaderPack: () => Pi
```

#### 6. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L23-L38` → after: `L21-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L21-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L21-L58) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L23-L38)

```diff
-     var kV = FV(116),
-       iV = (FV(5841), FV(5868)),
-       lV = FV(5846),
-       fV = (FV(8120), FV(5834)),
-       KV = FV(1114),
-       yV = FV(10419),
-       IV = FV(5822),
-       dV = FV(5860);
-     FV(10393);
-     const XV = {
-         status: "active",
-         pack: {
-           name: "Low Preset",
-           builtIn: "low",
-           preset: "low",
-           fromTestArm: !0
+     var ei = Ui(8217),
+       Ri = Ui(8383),
+       Wi = Ui(1478),
+       mi = Ui(10607),
+       li = Ui(8378),
+       Gi = Ui(6157),
+       Ii = Ui(6167),
+       vi = Ui(10652),
+       Si = Ui(10641);
+     async function Pi(ii) {
+       const ui = await (0, mi.loadPageShaderPackCompiler)();
+       if (null === ui) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Ui = await Di(ii, ui);
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L40-L145` → after: `L60-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L60-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L60-L96) · [Before (L40-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L40-L145)

```diff
-       },
-       MV = {
-         status: "none"
-       };
-     class LV {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, fV.g)(kV.featureFlags.settings.canUseShaderPacks) && !(0, dV.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), jV().then((VV => {
-             VV && (0, KV.i)(null)
-           })), this.stored;
-           this.prefetchHint() && !(0, KV.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
-         }
-         return this.stored
- ... (90 more removed lines; see GitHub link above)
+       }(ii);
+       if (null === Ui) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: mi,
+         keepCircleShadows: Gi
+       } = Ui;
+       if (!(0, li.i)(mi)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const Ii = (0, Ri.w)(Ui.files);
+       if ("string" === typeof Ii) return console.error(`A listed shader pack breaks the pack rules: ${Ii}`), {
+         kind: "failed",
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L148` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L99) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L148)

```diff
-   10419: (VV, GV, FV) => {
+   10630: (ii, ui, Ui) => {
```

#### 9. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L150-L163` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L101) · [Before (L150-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L150-L163)

```diff
-       e: () => iV,
-       i: () => lV
-     });
-     var kV = FV(36);
-     const iV = "shaderPack";
-     async function lV() {
-       var VV;
-       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
-     }
-   },
-   10393: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV,
+       b: () => mi,
```

#### 10. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L166` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L104) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L166)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 11. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L171` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L109) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L171)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 12. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L177` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L115) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L177)

```diff
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
```

#### 13. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L186` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L124) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L186)

```diff
-   8124: (VV, GV, FV) => {
+   10641: (ii, ui, Ui) => {
```

#### 14. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L190-L191` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L238-L239) · [Before (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L190-L191)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 15. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L193-L197` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L241-L243) · [Before (L193-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L193-L197)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 16. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L216` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L262) · [Before (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L216)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L225` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L271) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L225)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L233` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L279) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L233)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L236` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L282) · [Before (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L236)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L261-L264` → after: `L307-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L307-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L307-L310) · [Before (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L261-L264)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L297` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/164.js#L343) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/164.js#L297)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165, 202];
+ export const ids = [165, 167, 204, 205, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   10393: (VV, GV, FV) => {
+   8378: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L9` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L210) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L9)

```diff
-     var kV = FV(8124);
+     var ei = Ui(8383);
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L14` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L215) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L14)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L20` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L221) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L20)

```diff
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L29` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L230) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L29)

```diff
-   8124: (VV, GV, FV) => {
+   8383: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L33-L34` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L236-L237) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L33-L34)

```diff
-       l: () => kV,
-       o: () => RV,
+       j: () => Xi,
+       n: () => Si,
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L36-L40` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L239-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L239-L241) · [Before (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L36-L40)

```diff
-       q: () => iV,
-       t: () => lV,
-       u: () => IV,
-       v: () => dV,
-       y: () => MV
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L59` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L260) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L59)

```diff
-         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L68` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L269) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L68)

```diff
-           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L76` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L277) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L76)

```diff
-             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L79` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L280) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L79)

```diff
-           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
```

#### 13. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L104-L107` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L305-L308) · [Before (L104-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L104-L107)

```diff
-       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
-       if (VV.length > yV) return `A file path is over ${yV} characters.`;
-       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
-       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 14. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L140` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/165.js#L341) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/165.js#L140)

```diff
-           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L3)

```diff
- export const ids = [166];
+ export const ids = [166, 167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L5-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L4-L8) · [Before (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L5-L13)

```diff
-   9560: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Graph: () => WV,
-       debug: () => BF,
-       default: () => DF,
-       graphlib: () => lV,
-       layout: () => LF,
-       util: () => mF,
-       version: () => lG
+   8378: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei.h,
+       e: () => Ri,
+       i: () => ei.p
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L15-L30` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L10-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L10-L21) · [Before (L15-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L15-L30)

```diff
-     var kV = Object.defineProperty,
-       iV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? kV(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" != typeof GV ? GV + "" : GV, FV),
-       lV = {};
-     ((VV, GV) => {
-       for (var FV in GV) kV(VV, FV, {
-         get: GV[FV],
-         enumerable: !0
-       })
-     })(lV, {
-       Graph: () => WV,
-       alg: () => gV
+     var ei = Ui(8383);
+     const Ri = [!1, !0].flatMap((ii => ["terrain", "liquid", "model", "sky"].map((ui => ({
+       strict: ii,
+       program: ui
+     })))))
+   },
+   42198: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       ShaderPackPage: () => Di,
+       harnessShaderPackMode: () => zi,
+       setHarnessUrlShaderPack: () => Qi,
+       shaderPackPage: () => Xi
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L32-L240` → after: `L23-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L23-L38) · [Before (L32-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L32-L240)

```diff
-     var fV = Object.defineProperty,
-       KV = (VV, GV) => {
-         for (var FV in GV) fV(VV, FV, {
-           get: GV[FV],
-           enumerable: !0
-         })
-       },
-       yV = class {
-         constructor(VV) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (193 more removed lines; see GitHub link above)
+     var ei = Ui(121),
+       Ri = (Ui(6149), Ui(6174)),
+       Wi = Ui(6157),
+       mi = (Ui(8378), Ui(6140)),
+       li = Ui(1085),
+       Gi = Ui(10660),
+       Ii = Ui(6131),
+       vi = Ui(6167);
+     Ui(10630);
+     const Si = {
+         status: "active",
+         pack: {
+           name: "Low Preset",
+           builtIn: "low",
+           preset: "low",
+           fromTestArm: !0
```

#### 5. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L243-L257` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L44-L46) · [Before (L243-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L243-L257)

```diff
- 
-     function IV(VV, GV) {
-       VV[GV] ? VV[GV]++ : VV[GV] = 1
-     }
- 
-     function dV(VV, GV) {
-       void 0 !== VV[GV] && !--VV[GV] && delete VV[GV]
-     }
- 
-     function XV(VV, GV, FV, kV) {
-       let iV = "" + GV,
-         lV = "" + FV;
-       if (!VV && iV > lV) {
-         let VV = iV;
-         iV = lV, lV = VV
+     class Di {
+       constructor() {
+         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
```

#### 6. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L259-L387` → after: `L48-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L48-L55) · [Before (L259-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L259-L387)

```diff
-       return iV + "\x01" + lV + "\x01" + (void 0 === kV ? "\0" : kV)
-     }
- 
-     function MV(VV, GV) {
-       return XV(VV, GV.v, GV.w, GV.name)
-     }
- 
-     function LV(VV) {
-       let GV = {
-           options: {
-             directed: VV.isDirected(),
-             multigraph: VV.isMultigraph(),
-             compound: VV.isCompound()
-           },
-           nodes: jV(VV),
-           edges: RV(VV)
- ... (113 more removed lines; see GitHub link above)
+       preload() {
+         if (null === this.stored) {
+           if ((0, mi.f)(ei.featureFlags.settings.canUseShaderPacks) && !(0, vi.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), Zi().then((ii => {
+             ii && (0, li.j)(null)
+           })), this.stored;
+           this.prefetchHint() && !(0, li.g)() && this.compiler().catch((() => {})), this.stored = this.readStored()
+         }
+         return this.stored
```

#### 7. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L389-L530` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L57-L58) · [Before (L389-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L389-L530)

```diff
-       return VV.nodes().forEach((function(VV) {
-         GV = [], iV(VV), GV.length && kV.push(GV)
-       })), kV
-     }
-     var OV = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
-           return this._arr.length
-         }
-         keys() {
-           return this._arr.map((VV => VV.key))
-         }
-         has(VV) {
-           return VV in this._keyIndices
- ... (126 more removed lines; see GitHub link above)
+       prefetchHint() {
+         return (0, mi.e)(ei.featureFlags.settings.canUseShaderPacks)
```

#### 8. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L532-L583` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L60-L70) · [Before (L532-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L532-L583)

```diff
-       return VV.nodes().forEach((function(VV) {
-         VV in kV || lV(VV)
-       })), iV
-     }
- 
-     function cV(VV) {
-       return TV(VV).filter((function(GV) {
-         var FV;
-         let kV = GV[0];
-         return !!kV && (GV.length > 1 || 1 === GV.length && (null != (FV = VV.outEdges(kV, kV)) ? FV : []).length > 0)
-       }))
-     }
-     var pV = () => 1;
- 
-     function aV(VV, GV, FV) {
-       return function(VV, GV, FV) {
- ... (36 more removed lines; see GitHub link above)
+       async loadActivePreset() {
+         const ii = await this.load();
+         return "active" === ii.status ? ii.pack : null
+       }
+       loadAhead() {
+         return this.loadOnce()
+       }
+       load() {
+         return !this.taken && (0, Wi.d)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((ii => "active" === ii.status && (0, Ii.shaderPackPresetTestDroppedHere)(ii.pack) ? Pi : ii))
+       }
+       hasNone() {
```

#### 9. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L585-L590` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L72) · [Before (L585-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L585-L590)

```diff
-         return null != (FV = VV.outEdges(GV)) ? FV : []
-       })
-     }
-     var BV = class extends Error {
-       constructor(VV) {
-         super(VV), this.name = "CycleException"
+         return "none" === (null === (ii = this.resolved) || void 0 === ii ? void 0 : ii.status)
```

#### 10. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L592-L611` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L74-L76) · [Before (L592-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L592-L611)

```diff
-     };
- 
-     function mV(VV) {
-       let GV = {},
-         FV = {},
-         kV = [];
-       if (VV.sinks().forEach((function iV(lV) {
-           var fV;
-           if (lV in FV) throw new BV;
-           lV in GV || (FV[lV] = !0, GV[lV] = !0, null == (fV = VV.predecessors(lV)) || fV.forEach(iV), delete FV[lV], kV.push(lV))
-         })), Object.keys(GV).length !== VV.nodeCount()) throw new BV;
-       return kV
-     }
- 
-     function DV(VV) {
-       try {
- ... (4 more removed lines; see GitHub link above)
+       presetLabel(ii) {
+         var ui, Ui;
+         return ii && "active" === (null === (ui = this.resolved) || void 0 === ui ? void 0 : ui.status) ? null !== (Ui = this.resolved.pack.preset) && void 0 !== Ui ? Ui : "custom" : "none"
```

#### 11. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L613-L661` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L78-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L78-L83) · [Before (L613-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L613-L661)

```diff
-       return !0
-     }
- 
-     function CV(VV, GV, FV, kV, iV) {
-       Array.isArray(GV) || (GV = [GV]);
-       let lV = GV => {
-           var FV;
-           return null != (FV = VV.isDirected() ? VV.successors(GV) : VV.neighbors(GV)) ? FV : []
-         },
-         fV = {};
-       return GV.forEach((function(GV) {
-         if (!VV.hasNode(GV)) throw new Error("Graph does not have node: " + GV);
-         iV = UV(VV, GV, "post" === FV, fV, lV, kV, iV)
-       })), iV
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+       block(ii) {
+         this.resolved = {
+           status: "blocked",
+           messageKey: ii,
+           variants: null
+         }, this.pagePack = Promise.resolve(this.resolved)
```

#### 12. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L663-L674` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L85-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L85-L88) · [Before (L663-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L663-L674)

```diff
-       if (0 === VV.nodeCount()) return iV;
-       VV.nodes().forEach((function(VV) {
-         fV.add(VV, Number.POSITIVE_INFINITY), iV.setNode(VV)
-       }));
-       let IV = VV.nodes()[0];
-       void 0 !== IV && fV.decrease(IV, 0);
-       let dV = !1;
-       for (; fV.size() > 0;) {
-         if (kV = fV.removeMin(), kV in lV) iV.setEdge(kV, lV[kV]);
-         else {
-           if (dV) throw new Error("Input graph is not connected: " + VV);
-           dV = !0
+       loadOnce() {
+         if (null === this.pagePack) {
+           const ii = this.read().catch((ii => (console.error("Failed to load the shader pack", ii), Pi))).then((ui => (this.pagePack === ii && (this.resolved = ui), ui)));
+           this.pagePack = ii
```

#### 13. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L676` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L90) · [Before (L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L676)

```diff
-         null == (FV = VV.nodeEdges(kV)) || FV.forEach(KV)
+         return this.pagePack
```

#### 14. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L678-L736` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L92-L93) · [Before (L678-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L678-L736)

```diff
-       return iV
-     }
- 
-     function ZV(VV, GV, FV, kV) {
-       return function(VV, GV, FV, kV) {
-         if (void 0 === FV) return qV(VV, GV, FV, kV);
-         let iV = !1,
-           lV = VV.nodes();
-         for (let fV = 0; fV < lV.length; fV++) {
-           let KV = lV[fV];
-           if (void 0 === KV) continue;
-           let yV = kV(KV);
-           for (let VV = 0; VV < yV.length; VV++) {
-             let GV = yV[VV];
-             if (!GV) continue;
-             let kV = GV.v === KV ? GV.v : GV.w;
- ... (43 more removed lines; see GitHub link above)
+       compiler() {
+         return this.compiling ??= Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(208)]).then((() => Ui(54673))).then((ii => (ii.prefetchCompiler(), ii))), this.compiling
```

#### 15. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L738-L765` → after: `L95-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L95-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L95-L126) · [Before (L738-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L738-L765)

```diff
-     }
- 
-     function HV(VV) {
-       let GV = VG(NV(VV) + 1).map((() => []));
-       return VV.nodes().forEach((FV => {
-         let kV = VV.node(FV),
-           iV = kV.rank;
-         void 0 !== iV && (GV[iV] || (GV[iV] = []), GV[iV][kV.order] = FV)
-       })), GV
-     }
- 
-     function nV(VV, GV, FV, kV) {
-       let iV = {
-         width: 0,
-         height: 0
-       };
- ... (12 more removed lines; see GitHub link above)
+       async readStored() {
+         const ii = await Zi();
+         if (!ii) return ii;
+         const ui = null !== (0, Ri.n)(ii);
+         void 0 === ii.preset || ui || Ui.e(338).then((() => Ui(43861))).catch((() => {}));
+         return (ui ? Ui.e(209).then((() => Ui(10652))).then((ii => {
+           let {
+             reconcileStoredShaderPackHint: ui
+           } = ii;
+           return () => ui(null)
+         })) : this.compiler().then((ii => ii.reconcileHint))).then((async ii => (await this.pagePack, ii()))).catch((ii => {
+           console.error("Failed to correct the shader pack hint", ii)
+         })), ii
+       }
+       async read() {
+         const ii = await this.preload();
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L767-L769` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L128) · [Before (L767-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L767-L769)

```diff
-           return FV
-         }(GV);
-         return VV(...FV.map((GV => VV(...GV))))
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L781-L783` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L131-L132) · [Before (L781-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L781-L783)

```diff
- 
-     function zV(VV, GV) {
-       let FV = Date.now();
+     async function Zi() {
+       if (!(0, mi.g)(ei.featureFlags.settings.canUseShaderPacks)) return null;
```

#### 18. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L785-L787` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L134-L137) · [Before (L785-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L785-L787)

```diff
-         return GV()
-       } finally {
-         console.log(VV + " time: " + (Date.now() - FV) + "ms")
+         const ii = await (0, Gi.g)(!0);
+         return ii || (0, li.j)("none"), await (0, vi.startShaderPackPresetV2)(ii), ii
+       } catch (ii) {
+         return console.error("Failed to read the stored shader pack", ii), (0, li.j)(null), null
```

#### 19. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L791-L794` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L142) · [Before (L791-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L791-L794)

```diff
-     function bV(VV, GV) {
-       return GV()
-     }
-     var hV = 0;
+     function Qi(ii, ui) {}
```

#### 20. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L796-L842` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L144-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L144-L145) · [Before (L796-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L796-L842)

```diff
-     function QV(VV) {
-       return VV + "" + ++hV
-     }
- 
-     function VG(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == GV && (GV = VV, VV = 0);
-       let kV = VV => VV < GV;
-       FV < 0 && (kV = VV => GV < VV);
-       let iV = [];
-       for (let lV = VV; kV(lV); lV += FV) iV.push(lV);
-       return iV
-     }
- 
-     function GG(VV, GV) {
-       let FV = {};
- ... (31 more removed lines; see GitHub link above)
+     function zi() {
+       return null
```

#### 21. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L844-L955` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L147-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L147-L155) · [Before (L844-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L844-L955)

```diff
-     var lG = "3.1.1";
- 
-     function fG(VV) {
-       VV._prev._next = VV._next, VV._next._prev = VV._prev, delete VV._next, delete VV._prev
-     }
- 
-     function KG(VV, GV) {
-       if ("_next" !== VV && "_prev" !== VV) return GV
-     }
-     var yG = class {
-         constructor() {
-           iV(this, "_sentinel");
-           let VV = {};
-           VV._next = VV._prev = VV, this._sentinel = VV
-         }
-         dequeue() {
- ... (96 more removed lines; see GitHub link above)
+   },
+   10660: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       g: () => Wi
+     });
+     var ei = Ui(45);
+     const Ri = "shaderPack";
+     async function Wi() {
```

#### 22. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L957-L1018` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L157-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L157-L168) · [Before (L957-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L957-L1018)

```diff
-       ("greedy" === VV.graph().acyclicer ? dG(VV, (FV = VV, VV => FV.edge(VV).weight)) : function(VV, GV) {
-         let FV = [],
-           kV = {},
-           iV = {};
- 
-         function lV(GV) {
-           Object.hasOwn(iV, GV) || (iV[GV] = !0, kV[GV] = !0, VV.outEdges(GV).forEach((VV => {
-             Object.hasOwn(kV, VV.w) ? FV.push(VV) : lV(VV.w)
-           })), delete kV[GV])
-         }
- 
-         function fV(lV) {
-           var KV;
-           Object.hasOwn(iV, lV) || (iV[lV] = !0, kV[lV] = !0, null == (KV = VV.outEdges(lV)) || KV.forEach((iV => {
-             var KV, yV;
-             Object.hasOwn(kV, iV.w) || (null == (KV = GV.node(lV)) ? void 0 : KV.rank) > (null == (yV = GV.node(iV.w)) ? void 0 : yV.rank) && function(VV, GV, FV) {
- ... (46 more removed lines; see GitHub link above)
+       let ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (ii = await ei.g.getItem(Ri, ui)) && void 0 !== ii ? ii : null
+     }
+   },
+   10630: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       shaderPackTextures: () => li
+     });
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
```

#### 23. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1020-L1030` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L170-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L170-L178) · [Before (L1020-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1020-L1030)

```diff
-     function RG(VV) {
-       let GV = {};
-       VV.sources().forEach((function FV(kV) {
-         let iV = VV.node(kV);
-         if (Object.hasOwn(GV, kV)) return iV.rank;
-         GV[kV] = !0;
-         let lV = VV.outEdges(kV),
-           fV = lV ? lV.map((GV => null == GV ? Number.POSITIVE_INFINITY : FV(GV.w) - VV.edge(GV).minlen)) : [],
-           KV = sV(Math.min, fV);
-         return KV === Number.POSITIVE_INFINITY && (KV = 0), iV.rank = KV
-       }))
+     function mi() {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
+         } = ii;
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+       })), Wi
```

#### 24. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1033-L1044` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L181-L182) · [Before (L1033-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1033-L1044)

```diff
-     function eG(VV, GV) {
-       return VV.node(GV.w).rank - VV.node(GV.v).rank - VV.edge(GV).minlen
-     }
-     var gG = function(VV) {
-       let GV = new WV({
-           directed: !1
-         }),
-         FV = VV.nodes();
-       if (0 === FV.length) throw new Error("Graph must have at least one node");
-       let kV, iV, lV = FV[0],
-         fV = VV.nodeCount();
-       for (GV.setNode(lV, {}); YG(GV, VV) < fV && (kV = wG(GV, VV), kV);) iV = GV.hasNode(kV.v) ? eG(VV, kV) : -eG(VV, kV), oG(GV, VV, iV);
+     function li() {
+       if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 25. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1065-L1072` → after: `L185-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L185-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L185-L199) · [Before (L1065-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1065-L1072)

```diff
- 
-     function oG(VV, GV, FV) {
-       VV.nodes().forEach((VV => GV.node(VV).rank += FV))
-     }
-     var {
-       preorder: OG,
-       postorder: tG
-     } = gV, qG = AG;
+   },
+   8383: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => Pi,
+       c: () => li,
+       e: () => mi,
+       h: () => ei,
+       j: () => Xi,
+       n: () => Si,
+       p: () => Ri,
+       s: () => Wi,
+       w: () => Ii,
+       z: () => vi
+     });
+     const ei = 5;
```

#### 26. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1075-L1136` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L202) · [Before (L1075-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1075-L1136)

```diff
-       VV = function(VV) {
-         let GV = (new WV).setGraph(VV.graph());
-         return VV.nodes().forEach((FV => GV.setNode(FV, VV.node(FV)))), VV.edges().forEach((FV => {
-           let kV = GV.edge(FV.v, FV.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             iV = VV.edge(FV);
-           GV.setEdge(FV.v, FV.w, {
-             weight: kV.weight + iV.weight,
-             minlen: Math.max(kV.minlen, iV.minlen)
-           })
-         })), GV
-       }(VV), RG(VV);
-       let GV, FV, kV = gG(VV);
-       for (pG(kV), TG(kV, VV); GV = BG(kV);) FV = mG(kV, VV, GV), DG(kV, VV, GV, FV)
- ... (46 more removed lines; see GitHub link above)
+       return ii === ei
```

#### 27. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1140-L1168` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L206) · [Before (L1140-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1140-L1168)

```diff
-       return VV.edges().find((GV => VV.edge(GV).cutvalue < 0))
-     }
- 
-     function mG(VV, GV, FV) {
-       let kV = FV.v,
-         iV = FV.w;
-       GV.hasEdge(kV, iV) || (kV = FV.w, iV = FV.v);
-       let lV = VV.node(kV),
-         fV = VV.node(iV),
-         KV = lV,
-         yV = !1;
-       return lV.lim > fV.lim && (KV = fV, yV = !0), GV.edges().filter((GV => yV === CG(VV, VV.node(GV.v), KV) && yV !== CG(VV, VV.node(GV.w), KV))).reduce(((VV, FV) => eG(GV, FV) < eG(GV, VV) ? FV : VV))
-     }
- 
-     function DG(VV, GV, FV, kV) {
-       let iV = FV.v,
- ... (13 more removed lines; see GitHub link above)
+       return [...ii.features]
```

#### 28. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1170-L1193` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L208-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L208-L210) · [Before (L1170-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1170-L1193)

```diff
- 
-     function CG(VV, GV, FV) {
-       return FV.low <= GV.lim && GV.lim <= FV.lim
-     }
-     AG.initLowLimValues = pG, AG.initCutValues = TG, AG.calcCutValue = cG, AG.leaveEdge = BG, AG.enterEdge = mG, AG.exchangeEdges = DG;
-     var UG = function(VV) {
-       let GV = VV.graph().ranker;
-       if ("function" == typeof GV) return GV(VV);
-       switch (GV) {
-         case "network-simplex":
-         default:
-           EG(VV);
-           break;
-         case "tight-tree":
-           ! function(VV) {
-             RG(VV), gG(VV)
- ... (8 more removed lines; see GitHub link above)
+     const mi = 262144,
+       li = 256,
+       Gi = 256;
```

#### 29. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1196-L1232` → after: `L213-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L213-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L213-L228) · [Before (L1196-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1196-L1232)

```diff
-       qG(VV)
-     }
-     var uG = function(VV) {
-       let GV = function(VV) {
-           let GV = {},
-             FV = 0;
- 
-           function kV(iV) {
-             let lV = FV;
-             VV.children(iV).forEach(kV), GV[iV] = {
-               low: lV,
-               lim: FV++
-             }
-           }
-           return VV.children(kG).forEach(kV), GV
-         }(VV),
- ... (21 more removed lines; see GitHub link above)
+       if ("object" !== typeof ii || null === ii || Array.isArray(ii)) return "The pack has no files.";
+       const ui = [];
+       for (const [Ui, ei] of Object.entries(ii)) {
+         if ("string" !== typeof ei) return `${Ui} isn't text.`;
+         ui.push({
+           path: Ui,
+           source: ei
+         })
+       }
+       return ui.sort(((ii, ui) => Si(ii.path, ui.path))),
+         function(ii) {
+           if (0 === ii.length) return "The pack has no .wgsl files.";
+           if (ii.length > li) return `The pack has more than ${li} .wgsl files.`;
+           const ui = new Set;
+           for (const {
+               path: Ui
```

#### 30. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1234-L1262` → after: `L230-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L230-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L230-L234) · [Before (L1234-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1234-L1262)

```diff
-           }(VV, GV, iV.v, iV.w),
-           fV = lV.path,
-           KV = lV.lca,
-           yV = 0,
-           IV = fV[yV],
-           dV = !0;
-         for (; FV !== iV.w;) {
-           if (kV = VV.node(FV), dV) {
-             for (;
-               (IV = fV[yV]) !== KV && VV.node(IV).maxRank < kV.rank;) yV++;
-             IV === KV && (dV = !1)
-           }
-           if (!dV) {
-             for (; yV < fV.length - 1 && VV.node(fV[yV + 1]).minRank <= kV.rank;) yV++;
-             IV = fV[yV]
-           }
- ... (13 more removed lines; see GitHub link above)
+             of ii) {
+             const ii = Di(Ui);
+             if (null !== ii) return ii;
+             if (ui.has(Ui)) return `The pack has two files at ${Ui}.`;
+             ui.add(Ui)
```

#### 31. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1264-L1363` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L236-L237) · [Before (L1264-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1264-L1363)

```diff
-           return VV.children(kG).forEach((VV => FV(VV, 1))), GV
-         }(VV),
-         kV = Object.values(FV),
-         iV = sV(Math.max, kV) - 1,
-         lV = 2 * iV + 1;
-       VV.graph().nestingRoot = GV, VV.edges().forEach((GV => VV.edge(GV).minlen *= lV));
-       let fV = function(VV) {
-         return VV.edges().reduce(((GV, FV) => GV + VV.edge(FV).weight), 0)
-       }(VV) + 1;
-       VV.children(kG).forEach((kV => {
-         ZG(VV, GV, lV, fV, iV, FV, kV)
-       })), VV.graph().nodeRankFactor = lV
-     }
- 
-     function ZG(VV, GV, FV, kV, iV, lV, fV) {
-       var KV;
- ... (84 more removed lines; see GitHub link above)
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
+         }(ui) ?? ui
```

#### 32. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1367-L1393` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L241-L242) · [Before (L1367-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1367-L1393)

```diff
-       let GV = VV.x;
-       VV.x = VV.y, VV.y = GV
-     }
- 
-     function sG(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         FV = {},
-         kV = VV.nodes().filter((GV => !VV.children(GV).length)),
-         iV = kV.map((GV => VV.node(GV).rank)),
-         lV = VG(sV(Math.max, iV) + 1).map((() => []));
-       return kV.sort(((GV, FV) => VV.node(GV).rank - VV.node(FV).rank)).forEach((function kV(iV) {
-         if (FV[iV]) return;
-         FV[iV] = !0;
-         let fV = VV.node(iV);
-         lV[fV.rank].push(iV);
-         let KV = VV.successors(iV);
- ... (11 more removed lines; see GitHub link above)
+       const ui = {};
+       for (const Ui of ii) ui[Ui.path] = Ui.source;
```

#### 33. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1424-L1462` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L247) · [Before (L1424-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1424-L1462)

```diff
-       let FV = {};
-       return VV.forEach(((VV, GV) => {
-           let kV = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [VV.v],
-             i: GV
-           };
-           void 0 !== VV.barycenter && (kV.barycenter = VV.barycenter, kV.weight = VV.weight), FV[VV.v] = kV
-         })), GV.edges().forEach((VV => {
-           let GV = FV[VV.v],
-             kV = FV[VV.w];
-           void 0 !== GV && void 0 !== kV && (kV.indegree++, GV.out.push(kV))
-         })),
-         function(VV) {
- ... (23 more removed lines; see GitHub link above)
+       return ii < ui ? -1 : ii > ui ? 1 : 0
```

#### 34. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1465-L1496` → after: `L250-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L250-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L250-L254) · [Before (L1465-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1465-L1496)

```diff
-     function hG(VV, GV, FV, kV, iV) {
-       let lV = {},
-         fV = null,
-         KV = null,
-         yV = iV;
-       "boolean" == typeof GV ? (yV = GV, lV = {}) : GV && (lV = GV, fV = null != FV ? FV : null, KV = null != kV ? kV : null);
-       let IV = function(VV, GV) {
-           let FV = {
-             lhs: [],
-             rhs: []
-           };
-           return VV.forEach((VV => {
-             GV(VV) ? FV.lhs.push(VV) : FV.rhs.push(VV)
-           })), FV
-         }(VV, (VV => Object.hasOwn(VV, "barycenter"))),
-         dV = IV.lhs,
- ... (16 more removed lines; see GitHub link above)
+     function Pi(ii) {
+       const ui = new TextEncoder;
+       let Ui = 0;
+       for (const {
+           source: ei
```

#### 35. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1498-L1514` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L256) · [Before (L1498-L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1498-L1514)

```diff
-       }(KV, fV, !!yV));
-       for (let [gV, YV] of Object.entries(lV)) {
-         let VV = dV.findIndex((VV => VV.vs[0] === gV));
-         dV.splice(VV + 1, 0, YV)
-       }
-       RV = QG(MV, XV, RV), dV.forEach((VV => {
-         RV += VV.vs.length, MV.push(VV.vs), LV += VV.barycenter * VV.weight, jV += VV.weight, RV = QG(MV, XV, RV)
-       }));
-       let eV = {
-         vs: MV.flat(1)
-       };
-       return jV && (eV.barycenter = LV / jV, eV.weight = jV), eV
-     }
- 
-     function QG(VV, GV, FV) {
-       let kV;
- ... (1 more removed lines; see GitHub link above)
+         of ii) Ui += ui.encode(ei).byteLength;
```

#### 36. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1645-L1699` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L261-L264) · [Before (L1645-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1645-L1699)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof GV.customOrder) return void GV.customOrder(VV, FF);
-       let kV = NV(VV),
-         iV = kF(VV, VG(1, kV + 1), "inEdges"),
-         lV = kF(VV, VG(kV - 1, -1, -1), "outEdges"),
-         fV = sG(VV, FV);
-       if (lF(VV, fV), GV.disableOptimalOrderHeuristic) return;
-       let KV, yV = Number.POSITIVE_INFINITY,
-         IV = GV.constraints || [];
-       for (let dV = 0, XV = 0; XV < 4; ++dV, ++XV) {
-         iF(dV % 2 ? iV : lV, dV % 4 >= 2, IV, FV), fV = HV(VV);
-         let GV = NG(VV, fV);
-         GV < yV ? (XV = 0, KV = Object.assign({}, fV), yV = GV) : GV === yV && (KV = structuredClone(fV))
-       }
-       lF(VV, KV)
- ... (39 more removed lines; see GitHub link above)
+       if (!ii.toLowerCase().endsWith(".wgsl")) return `${ii} isn't a .wgsl file.`;
+       if (ii.length > Gi) return `A file path is over ${Gi} characters.`;
+       if (ii.includes("\\") || /[\u0000-\u001f]/.test(ii)) return `${ii} isn't a valid file path.`;
+       return ii.split("/").some((ii => "" === ii || "." === ii || ".." === ii)) ? `${ii} isn't a valid file path.` : null
```

#### 37. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1703-L1920` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L269-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L269-L276) · [Before (L1703-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1703-L1920)

```diff
-       Object.values(GV).forEach((GV => GV.forEach(((GV, FV) => VV.node(GV).order = FV))))
-     }
- 
-     function fF(VV, GV, FV) {
-       if (GV > FV) {
-         let VV = GV;
-         GV = FV, FV = VV
-       }
-       let kV = VV[GV];
-       kV || (VV[GV] = kV = {}), kV[FV] = !0
-     }
- 
-     function KF(VV, GV, FV) {
-       if (GV > FV) {
-         let VV = GV;
-         GV = FV, FV = VV
- ... (202 more removed lines; see GitHub link above)
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const ei = new Map;
+       ui.forEach(((ii, ui) => {
+         let {
+           numAnimStates: Ui,
+           animStartIdx: Ri
+         } = ii;
+         for (let Wi = 1; Wi < Ui; Wi++) ei.set(Ri + Wi - 1, ui)
```

#### 38. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L1922-L2014` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L278-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L278-L282) · [Before (L1922-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L1922-L2014)

```diff
-       let fV = function(VV, GV) {
-         return Object.values(GV).reduce(((GV, FV) => {
-           let kV = Number.NEGATIVE_INFINITY,
-             iV = Number.POSITIVE_INFINITY;
-           Object.entries(FV).forEach((GV => {
-             let [FV, lV] = GV, fV = function(VV, GV) {
-               return VV.node(GV).width
-             }(VV, FV) / 2;
-             kV = Math.max(lV + fV, kV), iV = Math.min(lV - fV, iV)
-           }));
-           let lV = kV - iV;
-           return lV < GV[0] && (GV = [lV, FV]), GV
-         }), [Number.POSITIVE_INFINITY, null])[1]
-       }(VV, lV);
-       return function(VV, GV) {
-           let FV = Object.values(GV),
- ... (77 more removed lines; see GitHub link above)
+       const Ri = Object.entries(ii),
+         Wi = new Map;
+       for (const [Xi, Qi] of Ri) {
+         const ii = Zi.exec(Xi);
+         "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
```

#### 39. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2016-L2077` → after: `L284-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L284-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L284-L298) · [Before (L2016-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L2016-L2077)

```diff
-     }
- 
-     function RF(VV, GV, FV) {
-       var kV;
-       let iV = VV.nodes().filter((GV => VV.children(GV).length)),
-         lV = {};
-       iV.forEach((kV => {
-         let iV = VV.node(kV);
-         if (iV && iV.rankdir) {
-           let fV = new WV({
-             multigraph: !0,
-             compound: !0
-           });
-           fV.setGraph({
-             rankdir: iV.rankdir
-           });
- ... (46 more removed lines; see GitHub link above)
+       const mi = ii => {
+           const ui = Zi.exec(ii);
+           return ui && Wi.has(ui[1]) ? {
+             root: ui[1],
+             rotation: Number(ui[2]) - 1
+           } : null
+         },
+         li = new Set(Ri.map((ii => {
+           let [ui] = ii;
+           return mi(ui)?.root ?? ui
+         }))),
+         Gi = (ii, Ui) => {
+           const ei = ii.replace(/_?0$/, "");
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
+         },
```

#### 40. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2079-L2083` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L300-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L300-L311) · [Before (L2079-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L2079-L2083)

```diff
-       iV.forEach((GV => {
-         let FV = VV.node(GV);
-         FV && FV.rankdir && lV[GV] && KV.set(GV, (VV.children(GV) || []).filter((VV => VV !== GV)))
-       }));
-       let yV = new Set([...KV.values()].flat()),
+       for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
+       const vi = Ri.reduce(((ii, ui) => {
+           let [, Ui] = ui;
+           return Math.max(ii, Ui + 1)
+         }), 0),
+         Si = Array.from({
+           length: vi
+         }, ((ii, ui) => ({
+           id: ui + 1,
+           rotation: 0
+         }))),
+         Pi = new Map,
```

#### 41. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2085-L2177` → after: `L313-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L313-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L313-L337) · [Before (L2085-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L2085-L2177)

```diff
-       KV.forEach(((GV, FV) => {
-         yV.has(FV) || IV.set(FV, (GV => {
-           let FV = [],
-             kV = (VV.children(GV) || []).filter((VV => VV !== GV));
-           for (; kV.length > 0;) {
-             let GV = kV.shift();
-             FV.push(GV), (VV.children(GV) || []).filter((VV => VV !== GV)).forEach((VV => kV.push(VV)))
-           }
-           return FV
-         })(FV))
-       }));
-       let dV = new Set([...IV.values()].flat()),
-         XV = VV => {
-           for (let [GV, FV] of IV)
-             if (FV.includes(VV)) return GV;
-           return VV
- ... (77 more removed lines; see GitHub link above)
+       for (const [Zi, Xi] of Ri) {
+         const ii = mi(Zi),
+           ui = ei.get(Xi);
+         if (void 0 !== ui) {
+           const Ui = Ii.get(ui);
+           Di.set(Zi, {
+             name: Zi,
+             texture: Ui,
+             kind: "frame"
+           }), ii && !Di.has(ii.root) && Di.set(ii.root, {
+             name: ii.root,
+             texture: Ui,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2179-L2488` → after: `L339-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L339-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L339-L360) · [Before (L2179-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L2179-L2488)

```diff
-             node: kV,
-             parent: iV
-           } = GV;
-           VV.setNode(FV, kV), void 0 !== iV && VV.setParent(FV, iV)
-         })), fV.forEach((GV => {
-           let {
-             edge: FV,
-             label: kV
-           } = GV;
-           VV.setEdge(FV, kV)
-         })), kV.nodes().forEach((GV => {
-           if (GV === FV) return;
-           let iV = kV.node(GV),
-             lV = VV.node(GV);
-           lV && iV && "number" == typeof iV.x && "number" == typeof iV.y && (lV.x = dV + (iV.x - MV), lV.y = XV + (iV.y - LV))
-         })), delete IV._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: ii.rotation
+           }, Pi.set(Ui, ui), Di.set(Zi, {
+             name: Zi,
+             texture: Ui,
+             kind: "rotation"
+           })
+         } else Pi.set(Ui, Xi + 1)
+       }
+       for (const Zi of Pi.keys()) Di.delete(Zi);
+       for (const [Zi, Xi] of Ui) {
+         const ii = Pi.get(Xi);
+         void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
+       }
+       return {
+         named: [...Pi].sort(((ii, ui) => {
+           let [Ui] = ii, [ei] = ui;
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L2490-L2493` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L362-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/166.js#L362-L364) · [Before (L2490-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/166.js#L2490-L2493)

```diff
-         }))
-       }(VV))), {
-         graph: VV,
-         rawNodes: IV
+         })),
+         aliases: [...Di.values()],
+         layers: Si
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167];
+ export const ids = [167, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L124` → after: `L4-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L4-L77) · [Before (L4-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L4-L124)

```diff
-     9620: (VV, GV, FV) => {
-       FV.d(GV, {
-         e: () => JV,
-         g: () => IV,
-         h: () => MV,
-         l: () => cV,
-         p: () => WV,
-         r: () => gV,
-         t: () => XV,
-         u: () => yV,
-         w: () => RV,
-         y: () => mV
-       });
-       var kV = FV(9577),
-         iV = FV(9626);
-       const lV = {
- ... (105 more removed lines; see GitHub link above)
+   10630: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi,
+       shaderPackTextures: () => li
+     });
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
+ 
+     function mi() {
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
+         } = ii;
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L126-L154` → after: `L79-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L79-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L79-L123) · [Before (L126-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L126-L154)

```diff
-         }
-         return null
-       }
-       const LV = /^\s*api\.\w+\s*\(/,
-         jV = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
- 
-       function RV(VV, GV, FV) {
-         if (null === VV || VV.length > kV.r) return null;
-         const iV = VV.split("\n"),
-           lV = [],
-           fV = [];
-         let KV = "";
-         for (const kV of iV) {
-           const VV = eV(kV) && !YV(KV) ? MV(kV, GV, FV) : null;
-           null !== VV && wV(kV, VV, FV) ? lV.push({
-             line: kV.trim(),
- ... (13 more removed lines; see GitHub link above)
+           return Pi(ii) > mi ? `The pack's .wgsl files are over ${mi/1024} KB in total.` : null
+         }(ui) ?? ui
+     }
+ 
+     function vi(ii) {
+       const ui = {};
+       for (const Ui of ii) ui[Ui.path] = Ui.source;
+       return ui
+     }
+ 
+     function Si(ii, ui) {
+       return ii < ui ? -1 : ii > ui ? 1 : 0
+     }
+ 
+     function Pi(ii) {
+       const ui = new TextEncoder;
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L156-L179` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L125) · [Before (L156-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L156-L179)

```diff
-         if (null === GV) return !1;
-         const FV = gV(VV, GV[0].length);
-         return null !== FV && /^\s*;?\s*(?:\/\/.*)?$/.test(VV.slice(FV + 1))
-       }
- 
-       function gV(VV, GV) {
-         let FV = 0,
-           kV = null;
-         for (let iV = GV; iV < VV.length; iV++) {
-           const GV = VV[iV];
-           if (null !== kV) "\\" === GV ? iV++ : GV === kV && (kV = null);
-           else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
-           else if ("([{".includes(GV)) FV++;
-           else if (")]}".includes(GV)) {
-             if (0 === FV) return iV;
-             FV--
- ... (8 more removed lines; see GitHub link above)
+         "1" === ii?.[2] && Wi.set(ii[1], Qi + 1)
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L181-L214` → after: `L127-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L127-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L127-L132) · [Before (L181-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L181-L214)

```diff
- 
-       function wV(VV, GV, FV) {
-         var kV, iV;
-         if (!fV.has(null !== (kV = EV(VV)) && void 0 !== kV ? kV : "") || null === GV.line) return !0;
-         const lV = dV(VV),
-           KV = vV(null !== (iV = null === FV || void 0 === FV ? void 0 : FV.constants) && void 0 !== iV ? iV : []);
-         return null !== lV && oV(lV, GV.line, KV)
-       }
- 
-       function oV(VV, GV, FV) {
-         var kV, iV;
-         let lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const fV = dV(GV);
-         if (null === fV) return !1;
-         const KV = null !== (kV = OV[null !== (iV = EV(GV)) && void 0 !== iV ? iV : ""]) && void 0 !== kV ? kV : [],
-           yV = VV => {
- ... (18 more removed lines; see GitHub link above)
+       const mi = ii => {
+           const ui = Zi.exec(ii);
+           return ui && Wi.has(ui[1]) ? {
+             root: ui[1],
+             rotation: Number(ui[2]) - 1
+           } : null
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L216-L222` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L134) · [Before (L216-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L216-L222)

```diff
-         qV = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         AV = /`([^`\n]+)`/g,
-         TV = 1e3;
- 
-       function cV(VV, GV) {
-         if (null === GV || void 0 === GV || VV.length > TV || !VV.includes("api.")) return null;
-         const FV = new Set([...VV.matchAll(iV.h)].map((VV => {
+         li = new Set(Ri.map((ii => {
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L224-L292` → after: `L136-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L136-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L136-L156) · [Before (L224-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L224-L292)

```diff
-           return GV
-         })));
-         if (FV.size > 1 || 0 === FV.size && !qV.test(VV)) return null;
-         const kV = 1 === FV.size ? [...FV][0] : "onPlayerJoin",
-           lV = vV(GV.constants);
-         for (const [, dV] of VV.matchAll(AV))
-           for (const VV of dV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var fV;
-             const FV = VV[1],
-               XV = Object.hasOwn(tV, FV) ? tV[FV] : void 0,
-               MV = void 0 === XV ? null : yV(dV, VV.index + VV[0].length),
-               LV = null === MV || void 0 === XV ? null : IV(MV[XV], lV);
-             if (null === LV) continue;
-             const jV = (null !== (fV = GV.calls) && void 0 !== fV ? fV : []).find((VV => {
-               var GV;
-               return VV.name === FV && (0, iV.i)(VV.where) === kV && (null === (GV = VV.strings[0]) || void 0 === GV ? void 0 : GV.trim().toLowerCase()) === LV.trim().toLowerCase()
- ... (53 more removed lines; see GitHub link above)
+           return mi(ui)?.root ?? ui
+         }))),
+         Gi = (ii, Ui) => {
+           const ei = ii.replace(/_?0$/, "");
+           return (ui[Ui]?.numAnimStates ?? 0) > 1 && !li.has(ei) ? ei : ii
+         },
+         Ii = new Map;
+       for (const [Zi, Xi] of Ri) Ii.set(Xi, Gi(mi(Zi)?.root ?? Zi, Xi));
+       const vi = Ri.reduce(((ii, ui) => {
+           let [, Ui] = ui;
+           return Math.max(ii, Ui + 1)
+         }), 0),
+         Si = Array.from({
+           length: vi
+         }, ((ii, ui) => ({
+           id: ui + 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L294-L317` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L158-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L158-L161) · [Before (L294-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L294-L317)

```diff
-           iV = UV(GV);
-         return kV.size >= 2 && kV.size >= FV * iV.size && [...kV].every((VV => iV.has(VV)))
-       }
- 
-       function EV(VV) {
-         var GV, FV;
-         return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
-       }
-       const uV = .7,
-         rV = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         ZV = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function WV(VV, GV, FV, fV, dV) {
-         var XV, LV;
-         if (null === VV || null === GV || null === dV || void 0 === dV || VV.length > kV.r) return null;
-         const jV = (null !== (XV = dV.messages) && void 0 !== XV ? XV : []).filter((VV => !VV.text.includes("\u2026"))),
- ... (8 more removed lines; see GitHub link above)
+           ui = ei.get(Xi);
+         if (void 0 !== ui) {
+           const Ui = Ii.get(ui);
+           Di.set(Zi, {
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L319-L346` → after: `L163-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L163-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L163-L174) · [Before (L319-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L319-L346)

```diff
-             text: fV
-           })
-         }
-         if (/\breplace\b/i.test(GV)) {
-           var gV, YV, wV;
-           const VV = null === (gV = /`([^`\n]+)`/.exec(GV)) || void 0 === gV || null === (YV = gV[1]) || void 0 === YV ? void 0 : YV.replace(/\s+/g, " ").trim(),
-             FV = void 0 === VV ? void 0 : jV.find((GV => void 0 !== GV.line && GV.line.replace(/\s+/g, " ").trim() === VV));
-           return void 0 !== FV && 1 === eV.length && EV(FV.line) === eV[0].name && JV(eV[0].text, FV.text, uV) && KV(eV[0].text) !== KV(FV.text) ? {
-             kind: "sameWords",
-             where: FV.where,
-             line: null !== (wV = FV.line) && void 0 !== wV ? wV : null,
-             text: FV.text
-           } : null
-         }
-         const oV = new Set(dV.callbacks.map((VV => {
-             let {
- ... (12 more removed lines; see GitHub link above)
+             texture: Ui,
+             kind: "frame"
+           }), ii && !Di.has(ii.root) && Di.set(ii.root, {
+             name: ii.root,
+             texture: Ui,
+             kind: "frame"
+           });
+           continue
+         }
+         const Ui = Ii.get(Xi),
+           Ri = ii?.root ?? Zi;
+         if (Ui !== Ri && Di.set(Ri, {
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L348-L385` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L176-L183) · [Before (L348-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L348-L385)

```diff
-             text: iV
-           }
-           of eV) {
-           const VV = qV.find((VV => EV(VV.line) === kV && JV(iV, VV.text) && KV(iV) !== KV(VV.text)));
-           var AV;
-           if (void 0 !== VV) return {
-             kind: "sameWords",
-             where: VV.where,
-             line: null !== (AV = VV.line) && void 0 !== AV ? AV : null,
-             text: VV.text
-           }
-         }
-         const TV = qV.find((VV => void 0 !== VV.line && /\bapi\.sendMessage\b/.test(VV.line))),
-           cV = rV.test(`${null!==FV&&void 0!==FV?FV:""}\n${fV}`);
-         var pV;
-         if ("onPlayerJoin" === tV && void 0 !== TV && cV && eV.some((VV => {
- ... (22 more removed lines; see GitHub link above)
+             texture: Ui,
+             kind: "frame"
+           }), ii) {
+           const ui = Wi.get(ii.root);
+           Si[Xi] = {
+             id: ui,
+             rotation: ii.rotation
+           }, Pi.set(Ui, ui), Di.set(Zi, {
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L387-L594` → after: `L185-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L185-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L185-L203) · [Before (L387-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L387-L594)

```diff
-             value: kV
-           } = VV;
-           const iV = null === (GV = /^(["'`])(.*)\1$/.exec(kV)) || void 0 === GV ? void 0 : GV[2];
-           return void 0 === iV ? [] : [
-             [FV, iV]
-           ]
-         })))
-       }
-     },
-     9626: (VV, GV, FV) => {
-       FV.d(GV, {
-         d: () => iV,
-         h: () => kV,
-         i: () => lV,
-         k: () => fV,
-         n: () => KV
- ... (192 more removed lines; see GitHub link above)
+             texture: Ui,
+             kind: "rotation"
+           })
+         } else Pi.set(Ui, Xi + 1)
+       }
+       for (const Zi of Pi.keys()) Di.delete(Zi);
+       for (const [Zi, Xi] of Ui) {
+         const ii = Pi.get(Xi);
+         void 0 === ii || Pi.has(Zi) || (Pi.set(Zi, ii), Di.delete(Zi))
+       }
+       return {
+         named: [...Pi].sort(((ii, ui) => {
+           let [Ui] = ii, [ei] = ui;
+           return Ui < ei ? -1 : Ui > ei ? 1 : 0
+         })).map((ii => {
+           let [ui, Ui] = ii;
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L596-L1193` → after: `L205-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L205-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/167.js#L205-L213) · [Before (L596-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/167.js#L596-L1193)

```diff
-           return null
-         }(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FV ? FV : AV(VV, GV)
-       }
- 
-       function cV(VV, GV) {
-         var FV, kV;
-         return null !== (FV = null === (kV = TV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kV ? void 0 : kV.hint) && void 0 !== FV ? FV : null
-       }
-     },
-     9607: (VV, GV, FV) => {
-         FV.d(GV, {
-           B: () => JV,
-           F: () => RV,
-           I: () => eV,
-           J: () => PV,
-           K: () => YV,
- ... (582 more removed lines; see GitHub link above)
+         })),
+         aliases: [...Di.values()],
+         layers: Si
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const ii in modules) Object.freeze(modules[ii]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L5-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/168.js#L4-L6)

```diff
-   9598: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
+   9761: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       Graph: () => Fi,
+       debug: () => VU,
+       default: () => EU,
+       graphlib: () => Wi,
+       layout: () => XU,
+       util: () => HU,
+       version: () => lu
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L15-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L15-L457) · [Before (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/168.js#L8-L47)

```diff
-     const kV = {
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
+     var ei = Object.defineProperty,
+       Ri = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? ei(ii, ui, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Ui
+       }) : ii[ui] = Ui)(ii, "symbol" != typeof ui ? ui + "" : ui, Ui),
+       Wi = {};
+     ((ii, ui) => {
+       for (var Ui in ui) ei(ii, Ui, {
+         get: ui[Ui],
+         enumerable: !0
+       })
+     })(Wi, {
+       Graph: () => Fi,
+       alg: () => zi
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L50-L155` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L460-L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L460-L2529) · [Before (L50-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/168.js#L50-L155)

```diff
-       lobbyTeamColumns: null,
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
- ... (90 more removed lines; see GitHub link above)
+       ti = () => 1;
+ 
+     function Ti(ii, ui, Ui, ei) {
+       return function(ii, ui, Ui, ei) {
+         let Ri, Wi, mi = {},
+           li = new Oi,
+           Gi = function(ii) {
+             let ui = ii.v !== Ri ? ii.v : ii.w,
+               ei = mi[ui];
+             if (!ei) return;
+             let Gi = Ui(ii),
+               Ii = Wi.distance + Gi;
+             if (Gi < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ii + " Weight: " + Gi);
+             Ii < ei.distance && (ei.distance = Ii, ei.predecessor = Ri, li.decrease(ui, Ii))
+           };
+         for (ii.nodes().forEach((function(ii) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L157-L184` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR2531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L2531-L2549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/168.js#L2531-L2549) · [Before (L157-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/168.js#L157-L184)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (12 more removed lines; see GitHub link above)
+       rU = ["labelpos"];
+ 
+     function kU(ii) {
+       let ui = new Fi({
+           multigraph: !0,
+           compound: !0
+         }),
+         Ui = nU(ii.graph());
+       return ui.setGraph(Object.assign({}, OU, jU(Ui, sU), eu(Ui, tU))), ii.nodes().forEach((Ui => {
+         let ei = jU(nU(ii.node(Ui)), TU);
+         Object.keys(qU).forEach((ii => {
+           void 0 === ei[ii] && (ei[ii] = qU[ii])
+         })), ui.setNode(Ui, ei);
+         let Ri = ii.parent(Ui);
+         void 0 !== Ri && ui.setParent(Ui, Ri)
+       })), ii.edges().forEach((Ui => {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L172` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L4-L23) · [Before (L4-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L4-L172)

```diff
-   10505: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV,
-       e: () => KV
-     });
-     var kV = FV(116);
-     const iV = "AW-16469618203",
-       lV = !(0, kV.isMobileApp)();
- 
-     function fV() {
-       lV && window.gtag("config", iV)
-     }
- 
-     function KV() {
-       lV && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
- ... (153 more removed lines; see GitHub link above)
+     9819: (ii, ui, Ui) => {
+       Ui.d(ui, {
+         c: () => Ni,
+         e: () => Ii,
+         f: () => Pi,
+         i: () => ri,
+         l: () => Fi,
+         o: () => zi,
+         r: () => Si,
+         u: () => Gi,
+         w: () => Xi,
+         z: () => Vi
+       });
+       var ei = Ui(9783),
+         Ri = Ui(9824);
+       const Wi = {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L174-L347` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L25-L28) · [Before (L174-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L174-L347)

```diff
-         place_gone: {
-           ok: "retry_ok:place_gone",
-           failed: "retry_failed:place_gone",
-           unreadable: "retry_skipped_flag_unreadable:place_gone"
-         }
-       },
-       bV = new Set([...uV.b, "seat_timeout"]);
- 
-     function hV(VV, GV) {
-       if (!VV.isError() || GV.direct || GV.review) return null;
-       const {
-         code: FV,
-         debugResult: kV
-       } = VV.asError(), {
-         uG: lV,
-         gameRefused: fV,
- ... (158 more removed lines; see GitHub link above)
+         mi = new Set(["giveItem", "applyEffect"]);
+ 
+       function li(ii) {
+         return ii.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L349-L422` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L30-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L30-L44) · [Before (L349-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L349-L422)

```diff
-     }
- 
-     function TG() {
-       return new Promise((VV => {
-         (0, eG.p)(VV)
-       }))
-     }
- 
-     function cG() {
-       (0, fV.d)() || (0, tG.loadWasmPlayAhead)().catch((VV => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", VV)
-       }))
-     }
- 
-     function pG(VV) {
-       (0, OG.e)(), qG || (0, wG.c)({
- ... (58 more removed lines; see GitHub link above)
+ 
+       function Gi(ii, ui) {
+         const Ui = [];
+         let ei = 0,
+           Ri = null,
+           Wi = ui;
+         for (let mi = ui; mi < ii.length; mi++) {
+           const ui = ii[mi];
+           if (null !== Ri) "\\" === ui ? mi++ : ui === Ri && (Ri = null);
+           else if ('"' === ui || "'" === ui || "`" === ui) Ri = ui;
+           else if ("([{".includes(ui)) ei++;
+           else if (")]}".includes(ui)) {
+             if (0 === ei) return Ui.push(ii.slice(Wi, mi).trim()), Ui;
+             ei--
+           } else "," === ui && 0 === ei && (Ui.push(ii.slice(Wi, mi).trim()), Wi = mi + 1)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L424-L450` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L46-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L46-L61) · [Before (L424-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L424-L450)

```diff
-       }(), (0, tG.loadWasmPreviews)()
-     }
-     RG || (RG = !0, document.addEventListener("keydown", (VV => {
-       ! function(VV, GV) {
-         if (!lV.e.get("isKeydownEnabled") || VV.repeat || (0, XG.d)(VV)) return;
-         if ("Escape" !== VV.key && (0, XG.e)(VV.target)) return;
-         const FV = VV.code;
-         "Escape" === VV.key ? (0, MG.j)(VV) : LG.y.OpenSettingsPage.includes(FV) ? (0, MG.N)(VV, IG.j.SETTINGS) : LG.y.OpenSettings.includes(FV) ? (0, MG.M)(VV) : LG.y.OpenCharacterCustomization.includes(FV) ? (0, dG.e)() || (0, MG.N)(VV, IG.j.CUSTOMISATION, GV()) : LG.y.ShowDebu … [truncated]
-           showDebugOverlay: !lV.e.get("showDebugOverlay")
-         })
-       }(VV, jG)
-     }))), (0, KV.d)() ? (0, oG.d)((() => {
-       (0, IV.g)(aG)
-     })) : pG("save_data");
-     const ZG = lV.e.get("router");
-     null === ZG ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(GV) {
- ... (11 more removed lines; see GitHub link above)
+         return null
+       }
+ 
+       function Ii(ii, ui) {
+         var Ui, ei, Ri, Wi;
+         const mi = null !== (Ui = null !== (ei = null === (Ri = /^\[\s*(.*?)\s*\]$/.exec(null !== ii && void 0 !== ii ? ii : "")) || void 0 === Ri ? void 0 : Ri[1]) && void 0 !== ei ? ei : ii) && void 0 !== Ui ? Ui : "",
+           li = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(mi);
+         return null !== li ? li[2] : null !== (Wi = ui.get(mi)) && void 0 !== Wi ? Wi : null
+       }
+ 
+       function vi(ii) {
+         const ui = /\bapi\.\w+\s*\(/.exec(ii);
+         return null === ui ? null : Gi(ii, ui.index + ui[0].length)
+       }
+ 
+       function Si(ii, ui, Ui, ei) {
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L452-L590` → after: `L63-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L63-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L63-L112) · [Before (L452-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L452-L590)

```diff
-         (0, XV.j)(VV) && !(0, XV.g)(VV) && (GV = eV.j.getItem(YV), kV = Date.now(), "number" !== typeof GV || kV < GV || kV - GV >= wV) && (0, IV.g)((() => {
-           (async function() {
-             if ("landingPage" !== lV.e.get("gameState")) return;
-             const VV = await (0, gV.i)();
-             if (void 0 === (null === VV || void 0 === VV ? void 0 : VV.listing)) return;
-             eV.j.setItem(YV, Date.now());
-             const {
-               followListingUpdates: GV
-             } = await Promise.all([FV.e(104), FV.e(198), FV.e(199), FV.e(139)]).then((() => FV(54410)));
-             await GV(VV, VV.listing) || eV.j.removeItem(YV)
-           })().catch((VV => {
-             console.error("Failed to check the shader pack listing for an update", VV)
-           }))
-         }))
-       }(), MV.shaderPackPage.prefetchHint() && (0, KV.d)() && (0, IV.g)((() => {
-         (0, fV.d)() || (0, dV.d)() || (0, LV.shaderPackPresetTestUndecided)() || (0, jV.shaderPackPresetV2Undecided)() || (0, LV.shaderPackPresetTestLeftHere)() || (0, yV.e)() || ((0, XV.c)(!0), MV.shaderPackPage.loadAhead().finally((() => {
- ... (123 more removed lines; see GitHub link above)
+         const mi = null === (Ri = vi(ui)) || void 0 === Ri ? void 0 : Ri[0];
+         if (void 0 === ii || void 0 === mi) return !1;
+         if (ii.replace(/\s+/g, "") === mi.replace(/\s+/g, "")) return !0;
+         const li = null === (Wi = ei.callbacks.find((ii => {
+             let {
+               name: ui
+             } = ii;
+             return ui === Ui
+           }))) || void 0 === Wi ? void 0 : Wi.params,
+           Gi = (null !== li && void 0 !== li ? li : []).filter((ii => null !== ii && /player|id$|^p$/i.test(ii)));
+         return void 0 !== li && 1 === Gi.length
+       }
+ 
+       function Pi(ii, ui, Ui) {
+         let vi = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === ii || null === ui || null === Ui || void 0 === Ui || ii.length > ei.u || /\breplace\b/i.test(ui)) return null;
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L592-L604` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L114-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L114-L124) · [Before (L592-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L592-L604)

```diff
-           if (JV.isError() && "retry" === nV && !yV.aborted && uV.d.takeAutoRetry()) {
-             if (!await uV.d.waitToRetry(yV)) return FG();
-             console.log("Joining through Cloudflare again"), XV.matchmadeAgain = !0;
-             const VV = await gV();
-             if (yV.aborted) return FG();
-             if (VV.isError()) return uV.d.afterAutoRetryFailed(null), JV.asError().forward();
-             if (JV = await wV(yV), JV.isError() && !yV.aborted) {
-               const VV = JV.asError().debugResult;
-               await uV.d.afterJoinFailed(LV.endpoint, VV, null), uV.d.afterAutoRetryFailed(VV)
-             } else if (!JV.isError()) {
-               var xV;
-               uV.d.afterAutoRetryJoined(null !== (xV = EV()) && void 0 !== xV ? xV : 0)
-             }
+           if (!mi.has(ui)) continue;
+           const Oi = Pi.flatMap((ii => {
+               const ui = Ii(ii, Xi);
+               return null === ui ? [] : [ui]
+             })),
+             ti = 0 === Oi.length ? void 0 : (null !== (Qi = Ui.calls) && void 0 !== Qi ? Qi : []).find((ii => ii.name === ui && (0, Ri.h)(ii.where) === Zi && ii.strings.join("\n") === Oi.join("\n") && (void 0 === ii.line || Si(Pi[0], ii.line, Zi, Ui)) && (vi || void 0 === ii.line … [truncated]
+           var di;
+           if (void 0 !== ti) return {
+             where: ti.where,
+             line: null !== (di = ti.line) && void 0 !== di ? di : null,
+             text: ti.strings.join(", ")
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L614-L633` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L127) · [Before (L614-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L614-L633)

```diff
-       }(VV);
-       return function() {
-         for (var VV = arguments.length, FV = new Array(VV), kV = 0; kV < VV; kV++) FV[kV] = arguments[kV];
-         const [iV, , lV, , fV, KV] = FV, yV = {
-           loadStartMarked: !1,
-           matchmadeAgain: !1,
-           serverWait: new PV.e(fV, (VV => {
-             TV.i.wX("waitingForServer", VV)
-           }))
-         };
-         return VG((VV => GV({
-           retrying: VV,
-           state: yV
-         }, ...FV)), {
-           direct: !(0, oV.E)(lV),
-           quickPlay: (0, oV.E)(iV),
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L635-L654` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L129-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L129-L151) · [Before (L635-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L635-L654)

```diff
-     }((async function(VV, GV) {
-       let {
-         place: FV,
-         userContext: lV,
-         direct: fV,
-         matchedAt: KV,
-         rematch: yV
-       } = VV;
-       const IV = fV ? 1 / 0 : KV;
-       let dV;
-       try {
-         dV = await (0, tG.loadWasmPlay)()
-       } catch (XV) {
-         return console.error("The wasm client did not load:", XV), (0, CV.o)({
-           websocketUrl: null
-         }), kV.c.errorWithCode(String(XV), iV.o.CONNECT_TO_GAME_SERVER, {
- ... (4 more removed lines; see GitHub link above)
+       const Di = /^\s*api\.\w+\s*\(/,
+         Zi = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function Xi(ii, ui, Ui) {
+         if (null === ii || ii.length > ei.u) return null;
+         const Ri = ii.split("\n"),
+           Wi = [],
+           mi = [];
+         let li = "";
+         for (const ei of Ri) {
+           const ii = Qi(ei) && !Yi(li) ? Pi(ei, ui, Ui) : null;
+           null !== ii && di(ei, ii, Ui) ? Wi.push({
+             line: ei.trim(),
+             done: ii
+           }) : mi.push(ei), "" === ei.trim() || /^\s*\/\//.test(ei) || (li = ei)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L656-L685` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L153-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/169.js#L153-L158) · [Before (L656-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/169.js#L656-L685)

```diff
-       return dV.playWasmGame({
-         userContext: lV,
-         place: FV,
-         matchedAt: IV,
-         rematch: yV
-       }, GV)
-     }));
- 
-     function vG() {
-       return (0, tG.loadWasmPlay)().catch((() => {})), WG(...arguments)
-     }
-   },
-   9659: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       d: () => LV
- ... (14 more removed lines; see GitHub link above)
+ 
+       function Qi(ii) {
+         const ui = Di.exec(ii);
+         if (null === ui) return !1;
+         const Ui = zi(ii, ui[0].length);
+         return null !== Ui && /^\s*;?\s*(?:\/\/.*)?$/.test(ii.slice(Ui + 1))
```
