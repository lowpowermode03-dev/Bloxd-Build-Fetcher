# Changed — Bundle Modifications Report (Part 015 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `15 / 87` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L120-L160` → after: `L16-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L16-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L16-L244) · [Before (L120-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/196.js#L120-L160)

```diff
-         className: fV()("ShaderPackBrowseResults", {
-           Loading: FV && null !== GV
-         }),
-         children: [FV && null === GV && (0, aV.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, aV.jsx)(qV.c, {})
-         }), kV && (0, aV.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [yV("shaderPackListing:loadFailed"), (0, aV.jsx)(MV.d, {
-             onClick: iV,
-             children: yV("general:tryAgain")
-           })]
-         }), "listing" === (null === GV || void 0 === GV ? void 0 : GV.kind) && XV > 0 && (0, aV.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: GV.page.results.map((VV => (0, aV.jsx)(BV, {
-             pack: {
- ... (25 more removed lines; see GitHub link above)
+         className: "LegalText",
+         children: [(0, Ri.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ii("homePage:termsOfService")
+         }), (0, Ri.jsx)("p", {
+           children: (0, Ri.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, Ri.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Ri.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, Ri.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, Ri.jsx)("h3", {
+           children: "2. Definitions"
+ ... (213 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L319` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/197.js#L4-L319)

```diff
-   10440: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => gV,
-       e: () => qV,
-       g: () => YV,
-       h: () => tV
-     });
-     var kV = FV(76),
-       iV = FV(10446),
-       lV = FV(6816),
-       fV = FV(1878),
-       KV = FV(5086),
-       yV = FV(1414),
-       IV = FV.n(yV),
-       dV = FV(21),
-       XV = FV(2208),
- ... (300 more removed lines; see GitHub link above)
+   10538: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L323-L350` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L8-L18) · [Before (L323-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/197.js#L323-L350)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(7961),
-       fV = FV(786),
-       KV = FV(169),
-       yV = FV(2076),
-       IV = FV(1988),
-       dV = FV(2043),
-       XV = FV(1979),
-       MV = FV(1878),
-       LV = FV(2168),
-       jV = FV(4969),
-       RV = FV(5617),
-       eV = FV(7053),
-       gV = FV(1472),
-       YV = FV(2019),
- ... (12 more removed lines; see GitHub link above)
+     var ei = Ui(1956),
+       Ri = Ui(80),
+       Wi = Ui(135),
+       mi = Ui(2020),
+       li = Ui(771),
+       Gi = Ui(476),
+       Ii = Ui(2456);
+     const vi = new URL(li.o[Gi.b.PRODUCTION]),
+       Si = vi.origin,
+       Pi = [Ii.d, ...[vi.hostname, ...Gi.M].flatMap((ii => "bloxd.dev" === ii ? [ii] : [ii, `www.${ii}`]))].map((ii => `https://${ii}`));
+     var Di = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L352-L376` → after: `L20-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L20-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L20-L31) · [Before (L352-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/197.js#L352-L376)

```diff
-     function BV(VV) {
-       let {
-         details: GV,
-         owner: FV,
-         onChanged: iV
-       } = VV;
-       const {
-         t: fV
-       } = (0, oV.D)(), KV = (0, dV.useNavigatePreserveSearch)(), {
-         userContext: yV
-       } = (0, gV.e)(), [MV, LV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(null), [eV, wV] = (0, kV.useState)(!1), {
-         packId: OV,
-         name: tV,
-         description: BV,
-         live: mV
-       } = GV;
- ... (9 more removed lines; see GitHub link above)
+     function Zi() {
+       const ii = (0, mi.C)();
+       return (0, Ri.useEffect)((() => {
+         const ui = Wi.currentUrl.getSearchParam("code");
+         Wi.currentUrl.removeSearchParam("code"), null === ui && (console.error("No authorization code found in the URL"), window.close());
+         const Ui = {
+           type: `oauth_authentication_${ii.providerName}`,
+           code: ui
+         };
+         for (const ii of (Ri = window.location.origin) === Si ? Pi : [Ri]) {
+           var ei;
+           null === (ei = window.opener) || void 0 === ei || ei.postMessage(Ui, ii)
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L378-L739` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L33-L41) · [Before (L378-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/197.js#L378-L739)

```diff
-       }
-       const CV = (0, cV.p)(yV);
-       return (0, pV.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, pV.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
-           children: fV("general:manage")
-         }), (0, cV.Q)(FV, !(null === mV || void 0 === mV || !mV.renderId), Date.now(), fV).map((VV => (0, pV.jsxs)("div", {
-           className: qV()("ShaderPackOwnerNotice", {
-             Warning: "warning" === VV.tone
-           }),
-           children: [(0, pV.jsx)(AV.e, {
-             name: "warning" === VV.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, pV.jsxs)("div", {
-             children: [VV.text, VV.detail && (0, pV.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
- ... (346 more removed lines; see GitHub link above)
+         var Ri;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, Di.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, Di.jsx)(ei.e, {
+           showFace: !0,
+           loading: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 207];
+ export const ids = [198];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10409: (VV, GV, FV) => {
+   10546: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L6-L12)

```diff
-       SHADER_PACK_PRESETS: () => yV,
-       isShaderPackPreset: () => IV,
-       loadShaderPackPreset: () => XV,
-       shippedPresetOf: () => dV,
-       toStoredPreset: () => MV,
-       turnOffFailedPreset: () => jV,
-       withCurrentPreset: () => LV
+       default: () => Ki
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L14-L19` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L8-L33) · [Before (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L14-L19)

```diff
-     var kV = FV(10372),
-       iV = FV(10411),
-       lV = FV(10419),
-       fV = FV(1274),
-       KV = FV(5868);
-     const yV = ["low", "high", "ultra"];
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(1320),
+       mi = Ui.n(Wi),
+       li = Ui(476),
+       Gi = Ui(8217),
+       Ii = Ui(1845),
+       vi = Ui(2013),
+       Si = Ui(7320),
+       Pi = Ui(1939),
+       Di = Ui(5583),
+       Zi = Ui(7322),
+       Xi = Ui(2304),
+       Qi = Ui(7315),
+       zi = Ui(1397),
+       Yi = Ui(1329),
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L22` → after: `L36-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L36-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L36-L103) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L22)

```diff
-       return yV.includes(VV)
+       let {
+         pack: ui,
+         view: Ui,
+         favourite: ei,
+         notice: Ri
+       } = ii;
+       const {
+         width: Wi,
+         height: li
+       } = Gi.C.thumb, {
+         live: Si
+       } = ui;
+       return (0, ji.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, ji.jsx)(ki.e, {
+           level: 3,
+ ... (52 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L26` → after: `L108-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L108-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L108-L162) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L26)

```diff
-       return IV(VV.preset) ? VV.preset : void 0
+       let {
+         results: ui,
+         loading: Ui,
+         failed: ei,
+         onRetry: Ri,
+         view: Wi,
+         previewView: li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, ti.H)(), Ii = (0, Vi.h)(), vi = Date.now(), Si = null === ui ? 0 : "owned" === ui.kind ? ui.packs.length : ui.page.results.length;
+       return (0, ji.jsxs)("div", {
+         className: mi()("ShaderPackBrowseResults", {
+           Loading: Ui && null !== ui
+         }),
+         children: [Ui && null === ui && (0, ji.jsx)("div", {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L28` → after: `L164-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L164-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L164-L176) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L28)

```diff
-     async function XV(VV) {
+ 
+     function Ei(ii) {
+       return "mine" === ii.section ? "shaderPackListing:noOwnPacks" : (0, gi.u)(ii) ? "general:noResults" : "favourites" === ii.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var fi = Ui(10571);
+     const Ni = 24,
+       yi = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function Ki() {
+       var ii, ui, Ui, Wi;
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L30-L38` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L178-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L178-L193) · [Before (L30-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L30-L38)

```diff
-         PRESET_SOURCES: GV
-       } = await FV.e(336).then((() => FV(43870)));
-       return (0, kV.c)(GV[VV])
-     }
- 
-     function MV(VV, GV, FV) {
-       return {
-         ...(0, iV.toStoredShaderPack)(VV, GV),
-         preset: FV
+         t: Ti
+       } = (0, ti.H)(), qi = (0, vi.useNavigatePreserveSearch)(), ri = (0, Ri.x)(), {
+         userContext: ki,
+         isUserContextUpdating: ni
+       } = (0, zi.d)(), [Ei, Ki] = (0, Vi.g)(), [ci, oi] = (0, Vi.f)(), Fi = (0, ei.useRef)(!1), [xi, ai] = (0, Si.m)(), Ai = (0, gi.E)(xi), [Mi, bi] = (0, ei.useState)(null !== (ii = Ai.searchQuery) && void 0 !== ii ? ii : ""), Ji = (0, ei.useRef)(null), {
+         searchQuery: wi
+       } = Ai;
+       (0, ei.useEffect)((() => {
+         bi(null !== wi && void 0 !== wi ? wi : ""), Ji.current && (Ji.current.value = null !== wi && void 0 !== wi ? wi : "")
+       }), [wi]);
+       const [Bi, Li] = (0, ei.useState)(null), [Ci, iu] = (0, ei.useState)(!1), [uu, Uu] = (0, ei.useState)(!1), [eu, Ru] = (0, ei.useState)(0), Wu = (0, ei.useRef)(0), mu = JSON.stringify(Ai), lu = (0, gi.m)();
+ 
+       function Gu() {
+         null !== lu ? (qi(lu.path), lu.onPauseMenu && Yi.h.openEscMenu(), Yi.h.openPage(li.r.SETTINGS, {
+           openSettingsCategory: "DD"
+         })) : qi("/")
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L40-L56` → after: `L195-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L195-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L195-L257) · [Before (L40-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L40-L56)

```diff
-     }
-     async function LV(VV, GV) {
-       if (!IV(VV.preset)) return VV;
-       const FV = await RV(VV.preset);
-       return null === FV || eV(VV, FV) && !(0, KV.v)(VV.validation) ? VV : await (0, iV.replaceShaderPack)(VV, FV, GV) ? FV : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), VV)
-     }
-     async function jV(VV) {
-       var GV, FV;
-       if (!IV(VV.preset)) return;
-       const kV = null !== (0, KV.s)(VV),
-         yV = kV ? await RV(VV.preset) : null,
-         dV = await (0, lV.i)(!0);
-       if ((null === dV || void 0 === dV ? void 0 : dV.preset) !== VV.preset) return;
-       if (!kV && (!0 !== (null === (GV = dV.validation) || void 0 === GV ? void 0 : GV.ok) || !eV(dV, VV))) return;
-       const XV = null !== yV && void 0 !== yV ? yV : dV,
-         MV = {
- ... (1 more removed lines; see GitHub link above)
+ 
+       function Iu(ii) {
+         ai((ui => {
+           (0, gi.qb)(ui, {
+             ...Ai,
+             pageNumber: 1,
+             ...ii
+           })
+         }))
+       }
+ 
+       function vu() {
+         const ii = Mi.trim() || null;
+         Iu({
+           searchQuery: ii,
+           ...null !== ii && !Fi.current && (0, gi.p)(Ai) && {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L58-L77` → after: `L259-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L259-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L259-L434) · [Before (L58-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L58-L77)

```diff
-       await (0, iV.replaceShaderPack)(dV, {
-         ...XV,
-         validation: {
-           ...null !== (FV = dV.validation) && void 0 !== FV ? FV : KV.e,
-           ok: !1,
-           failedInGame: MV
-         }
-       }, null)
-     }
-     async function RV(VV) {
-       try {
-         return MV(await XV(VV), null, VV)
-       } catch (GV) {
-         return console.error(`Failed to load shader pack preset ${VV}`, GV), null
-       }
-     }
- ... (4 more removed lines; see GitHub link above)
+       return (0, ji.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, ji.jsx)(Pi.b, {
+           onClick: Gu,
+           children: Ti(null === lu ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, ji.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, ji.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, ji.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: Ti("shaderPackListing:title")
+             }), (0, ji.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, ji.jsx)("div", {
+                 className: mi()("ShaderPackBrowseSort", {
+ ... (160 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L80` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L437) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L80)

```diff
-   10372: (VV, GV, FV) => {
+   10550: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L82` → after: `L439-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L439-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L439-L463) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L82)

```diff
-       b: () => IV,
+       b: () => li
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         item: ui,
+         className: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)();
+       return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L85-L258` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L466-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L466-L471) · [Before (L85-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L85-L258)

```diff
-     var kV = FV(8124),
-       iV = FV(8120),
-       lV = FV(6159);
-     const fV = 33554432,
-       KV = 1024,
-       yV = 65536;
-     async function IV(VV) {
-       const GV = (0, lV.k)(VV);
-       if (GV) {
-         if (GV.size > fV) throw new lV.b("shaderPack:loadZipTooBig", {
-           megabytes: String(fV / 1048576)
-         });
-         return async function(VV) {
-           return XV((0, lV.e)(VV, KV).map((GV => ({
-             path: GV.path,
-             read: FV => (0, lV.i)(VV, GV, FV)
- ... (158 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(8217),
+       mi = Ui(1470),
+       li = Ui(8208),
+       Gi = Ui(1366);
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L261-L391` → after: `L474-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L474-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L474-L506) · [Before (L261-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/198.js#L261-L391)

```diff
-       return Object.keys(VV.files).map((GV => ({
-         path: GV,
-         source: VV.files[GV]
-       })))
-     }
-     let RV = Promise.resolve();
- 
-     function eV(VV) {
-       const GV = RV.then(VV);
-       return RV = GV.catch((() => {})), GV
-     }
- 
-     function gV(VV, GV) {
-       return eV((async () => {
-         const FV = await qV(VV, GV);
-         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
- ... (115 more removed lines; see GitHub link above)
+       let {
+         selected: ui,
+         onSelect: Ui,
+         imageUrl: ei
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)();
+       return (0, Gi.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Wi.Q.map((ii => {
+           const Wi = ei(ii);
+           return (0, Gi.jsxs)("button", {
+             type: "button",
+             "aria-pressed": ii === ui,
+             className: Ri()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L23` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L4-L9) · [Before (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L4-L23)

```diff
-   10375: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       loadPageShaderPackCompiler: () => jG
-     });
-     var kV = {};
-     FV.r(kV), FV.d(kV, {
-       wVV: () => iV,
-       eW: () => lV,
-       default: () => nV,
-       zGV: () => fV,
-       bGV: () => KV,
-       initSync: () => HV,
-       EG: () => yV,
-       wW: () => IV,
-       hGV: () => dV,
-       QGV: () => XV,
- ... (4 more removed lines; see GitHub link above)
+   10690: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => zi,
+       f: () => Ti,
+       h: () => Yi,
+       j: () => ti
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L25-L184` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L11-L24) · [Before (L25-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L25-L184)

```diff
-     class iV {
-       static __wrap(VV) {
-         const GV = Object.create(iV.prototype);
-         return GV.__wbg_ptr = VV, gV.register(GV, GV.__wbg_ptr, GV), GV
-       }
-       __destroy_into_raw() {
-         const VV = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, gV.unregister(this), VV
-       }
-       free() {
-         const VV = this.__destroy_into_raw();
-         vV.wHa5(VV, 0)
-       }
-       get FFV() {
-         let VV, GV;
-         try {
- ... (144 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(10698),
+       Wi = Ui(7103),
+       mi = Ui(1815),
+       li = Ui(5328),
+       Gi = Ui(1320),
+       Ii = Ui.n(Gi),
+       vi = Ui(22),
+       Si = Ui(2190),
+       Pi = Ui(1803),
+       Di = Ui(2365),
+       Zi = Ui(10685),
+       Xi = Ui(10719),
+       Qi = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L187-L210` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L27-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L27-L70) · [Before (L187-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L187-L210)

```diff
-       let GV, FV;
-       try {
-         const lV = vV.lGIy(VV);
-         var kV = lV[0],
-           iV = lV[1];
-         if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
-         return GV = kV, FV = iV, qV(kV, iV)
-       } finally {
-         vV.wUum(GV, FV, 1)
-       }
-     }
- 
-     function MV() {
-       return vV.Yu3P() >>> 0
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       let {
+         label: ui,
+         onClick: Ui,
+         checked: ei,
+         circleInfoText: Ri,
+         className: li,
+         disabled: Gi,
+         note: vi
+       } = ii;
+       return (0, Qi.jsxs)("div", {
+         "aria-disabled": Gi || void 0,
+         "data-pad-focusable": !0,
+         className: Ii()("SettingBox CheckboxContainer", {
+           [li]: li,
+           SettingBoxDisabled: Gi
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L213-L227` → after: `L73-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L73-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L73-L145) · [Before (L213-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L213-L227)

```diff
-     function jV(VV, GV) {
-       let FV, kV;
-       try {
-         const fV = CV(VV, vV.QlMB),
-           KV = SV,
-           yV = DV(GV, vV.QlMB),
-           IV = SV,
-           dV = vV.HpGo(fV, KV, yV, IV);
-         var iV = dV[0],
-           lV = dV[1];
-         if (dV[3]) throw iV = 0, lV = 0, UV(dV[2]);
-         return FV = iV, kV = lV, qV(iV, lV)
-       } finally {
-         vV.wUum(FV, kV, 1)
-       }
+     function Yi(ii) {
+       let {
+         name: ui,
+         onChange: Ui,
+         min: Ri,
+         max: Wi,
+         step: li,
+         initValue: Gi,
+         circleInfoText: vi,
+         format: Si,
+         formatLabel: Pi = Si,
+         className: Di,
+         padStep: Zi,
+         disabled: Xi = !1,
+         selectableMax: zi,
+         cappedNote: Yi,
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L231-L240` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L150-L151) · [Before (L231-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L231-L240)

```diff
-       let GV, FV;
-       try {
-         const lV = vV.fIqL(YV(VV));
-         var kV = lV[0],
-           iV = lV[1];
-         if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
-         return GV = kV, FV = iV, qV(kV, iV)
-       } finally {
-         vV.wUum(GV, FV, 1)
-       }
+       var ui;
+       return (null !== (ui = String(ii).split(".")[1]) && void 0 !== ui ? ui : "").length
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L243-L286` → after: `L154-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L154-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L154-L211) · [Before (L243-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L243-L286)

```diff
-     function eV() {
-       return {
-         __proto__: null,
-         nWJT: {
-           __proto__: null,
-           K6OH: function(VV, GV) {
-             return YV(Error(qV(VV, GV)))
-           },
-           IRtz: function(VV) {
-             return null === aV(VV)
-           },
-           iYcr: function(VV) {
-             return "string" === typeof aV(VV)
-           },
-           MOrg: function(VV, GV) {
-             const FV = aV(GV),
- ... (28 more removed lines; see GitHub link above)
+     function Oi(ii) {
+       let {
+         value: ui,
+         min: Ui,
+         max: Wi,
+         step: mi,
+         onChange: li,
+         orientation: Gi,
+         reverse: Ii,
+         setIsChanging: vi,
+         tooltip: Si,
+         labels: Pi,
+         handleLabel: Di,
+         format: zi,
+         onChangeStart: Yi,
+         onChangeComplete: Oi,
+ ... (42 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L288-L289` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L213-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L213-L214) · [Before (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L288-L289)

```diff
-           PPuh: function(VV, GV) {
-             return aV(VV).charCodeAt(GV >>> 0)
+           Ri = ii => {
+             Ui = Array.from(ii.touches).some((ii => ii.target instanceof Node && ui.contains(ii.target))), "touchcancel" !== ii.type || Ui || ei()
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L291-L292` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L216-L217) · [Before (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L291-L292)

```diff
-           Cso0: function(VV, GV) {
-             console.error(qV(VV, GV))
+           Wi = () => {
+             Ui || document.hasFocus() || ei()
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L294-L295` → after: `L219-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L219-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L219-L259) · [Before (L294-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L294-L295)

```diff
-           e00S: function(VV) {
-             return aV(VV).length
+           mi = ii => {
+             Ui || ii.buttons !== 1 << [0, 2, 1][ii.button] || ei()
+           };
+         return ui.addEventListener("touchstart", Ri, !0), ui.addEventListener("touchend", Ri, !0), ui.addEventListener("touchcancel", Ri, !0), window.addEventListener("blur", Wi), document.addEventListener("mousedown", mi, !0), () => {
+           ui.removeEventListener("touchstart", Ri, !0), ui.removeEventListener("touchend", Ri, !0), ui.removeEventListener("touchcancel", Ri, !0), window.removeEventListener("blur", Wi), document.removeEventListener("mousedown", mi, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Hi = (0, ei.useRef)(!1);
+       return (0, Zi.e)(gi, {
+         adjust: ii => {
+           if (Ti) return;
+           const ei = null !== ti && void 0 !== ti ? ti : Math.max(mi, Math.round((Wi - Ui) / 20 / mi) * mi),
+             Ri = ki(ui + ii * ei * (Ii ? -1 : 1));
+           Ri !== ui && (null === Yi || void 0 === Yi || Yi(), li(Ri), null === Oi || void 0 === Oi || Oi())
+         },
+         setFraction: ii => {
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L297-L298` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L261-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L261-L268) · [Before (L297-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L297-L298)

```diff
-           gaZN: function(VV, GV) {
-             return YV(qV(VV, GV))
+           orientation: Gi,
+           reverse: Ii,
+           tooltip: Si,
+           labels: Pi,
+           handleLabel: Di,
+           format: zi,
+           onChangeStart: () => {
+             null === Yi || void 0 === Yi || Yi(), null === vi || void 0 === vi || vi(!0)
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L300-L301` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L270-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L270-L271) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L300-L301)

```diff
-           ynLV: function(VV) {
-             UV(VV)
+           onChangeComplete: () => {
+             Vi.current()
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L303-L323` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L273-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L273-L274) · [Before (L303-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L303-L323)

```diff
-         }
-       }
-     }
-     Symbol.dispose && (iV.prototype[Symbol.dispose] = iV.prototype.free);
-     const gV = "undefined" === typeof FinalizationRegistry ? {
-       register: () => {},
-       unregister: () => {}
-     } : new FinalizationRegistry((VV => vV.wHa5(VV, 1)));
- 
-     function YV(VV) {
-       mV === BV.length && BV.push(BV.length + 1);
-       const GV = mV;
-       return mV = BV[GV], BV[GV] = VV, GV
-     }
- 
-     function wV(VV, GV) {
- ... (5 more removed lines; see GitHub link above)
+         })
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L325-L349` → after: `L276-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L276-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L276-L287) · [Before (L325-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L325-L349)

```diff
- 
-     function oV(VV, GV) {
-       return VV >>>= 0, pV().subarray(VV / 1, VV / 1 + GV)
-     }
-     let OV = null;
- 
-     function tV() {
-       return null !== OV && OV.buffer === vV.memory.buffer || (OV = new DataView(vV.memory.buffer)), OV
-     }
- 
-     function qV(VV, GV) {
-       return function(VV, GV) {
-         uV += GV, uV >= EV && (JV = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), JV.decode(), uV = GV);
- ... (9 more removed lines; see GitHub link above)
+     async function ti() {
+       const ii = Pi.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== vi.c.get("gameState") || (0, Si.q)() ? "confirm" : "cancel"
+       });
+       !0 === await ii.getResult() && (0, Di.reloadBloxd)()
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L353-L368` → after: `L291-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L291-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L291-L316) · [Before (L353-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L353-L368)

```diff
-       return BV[VV]
-     }
-     let BV = new Array(1024).fill(void 0);
-     BV.push(void 0, null, !0, !1);
-     let mV = BV.length;
- 
-     function DV(VV, GV) {
-       const FV = GV(4 * VV.length, 4) >>> 0;
-       return (null !== TV && 0 !== TV.byteLength || (TV = new Uint32Array(vV.memory.buffer)), TV).set(VV, FV / 4), SV = VV.length, FV
-     }
- 
-     function CV(VV, GV) {
-       const FV = GV(4 * VV.length, 4) >>> 0,
-         kV = tV();
-       for (let iV = 0; iV < VV.length; iV++) kV.setUint32(FV + 4 * iV, YV(VV[iV]), !0);
-       return SV = VV.length, FV
+       let {
+         label: ui,
+         options: Ui,
+         value: ei,
+         onChange: Ri,
+         circleInfoText: Wi,
+         note: Gi
+       } = ii;
+       return (0, Qi.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Qi.jsxs)("div", {
+           className: "SliderText",
+           children: [ui, Wi && (0, Qi.jsx)(mi.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Wi
+           })]
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L372-L389` → after: `L353-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L353-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L353-L377) · [Before (L372-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L372-L389)

```diff
-       const GV = aV(VV);
-       return function(VV) {
-         VV < 1028 || (BV[VV] = mV, mV = VV)
-       }(VV), GV
-     }
-     let JV = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     JV.decode();
-     const EV = 2146435072;
-     let uV = 0;
-     const rV = new TextEncoder;
-     "encodeInto" in rV || (rV.encodeInto = function(VV, GV) {
-       const FV = rV.encode(VV);
-       return GV.set(FV), {
- ... (2 more removed lines; see GitHub link above)
+       let {
+         details: ui,
+         owner: Ui,
+         onChanged: Ri
+       } = ii;
+       const {
+         t: mi
+       } = (0, si.H)(), li = (0, vi.useNavigatePreserveSearch)(), {
+         userContext: Gi
+       } = (0, zi.d)(), [Pi, Di] = (0, ei.useState)(!1), [Zi, Xi] = (0, ei.useState)(null), [Qi, di] = (0, ei.useState)(!1), {
+         packId: Oi,
+         name: ti,
+         description: ni,
+         live: Vi
+       } = ui;
+       async function Hi(ii) {
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L391-L395` → after: `L379-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L379-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L379-L513) · [Before (L391-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L391-L395)

```diff
-     });
-     let ZV, WV, vV, SV = 0;
- 
-     function PV(VV, GV) {
-       return WV = VV, vV = VV.exports, ZV = GV, OV = null, AV = null, TV = null, cV = null, vV.uHxt(), vV
+       const Ei = (0, ri.r)(Gi);
+       return (0, ki.jsxs)("section", {
+         className: "ShaderPackOwnerPanel",
+         children: [(0, ki.jsx)("h2", {
+           className: "ShaderPackSectionTitle",
+           children: mi("general:manage")
+         }), (0, ri._)(Ui, !(null === Vi || void 0 === Vi || !Vi.renderId), Date.now(), mi).map((ii => (0, ki.jsxs)("div", {
+           className: Ti()("ShaderPackOwnerNotice", {
+             Warning: "warning" === ii.tone
+           }),
+           children: [(0, ki.jsx)(qi.e, {
+             name: "warning" === ii.tone ? "triangle-exclamation" : "circle-info"
+           }), (0, ki.jsxs)("div", {
+             children: [ii.text, ii.detail && (0, ki.jsx)("pre", {
+               className: "ShaderPackOwnerNoticeDetail",
+               children: ii.detail
+ ... (119 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L399-L413` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L526-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L526-L528) · [Before (L399-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L399-L413)

```diff
-       if (void 0 !== vV) return vV;
-       void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
-         module: VV
-       } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const GV = eV();
-       VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
-       return PV(new WebAssembly.Instance(VV, GV), VV)
-     }
-     async function nV(VV) {
-       if (void 0 !== vV) return vV;
-       void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
-         module_or_path: VV
-       } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const GV = eV();
-       ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
+       let {
+         item: ui
+       } = ii;
```

#### 18. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L415-L432` → after: `L530-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L530-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L530-L599) · [Before (L415-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L415-L432)

```diff
-         instance: FV,
-         module: kV
-       } = await async function(VV, GV) {
-         if ("function" === typeof Response && VV instanceof Response) {
-           if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(VV, GV)
-           } catch (FV) {
-             if (! function(VV) {
-                 switch (VV) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
- ... (2 more removed lines; see GitHub link above)
+         t: Ui
+       } = (0, si.H)(), [Ri] = (0, yi.g)(), [mi, li] = (0, ei.useState)(Ri), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(!1), {
+         s3Url: Pi
+       } = Ni.clientSideServerUrls, {
+         width: Di,
+         height: Zi
+       } = Wi.C.large, Xi = (0, Wi.G)(Pi, ui, mi, "large"), {
+         renderVersion: Qi
+       } = ui;
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, ki.jsx)(ci.c, {
+           selected: mi,
+           onSelect: ii => {
+             li(ii), Ii(!1)
+           },
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L434-L444` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L601-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L601-L602) · [Before (L434-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L434-L444)

```diff
-           const kV = await VV.arrayBuffer();
-           return await WebAssembly.instantiate(kV, GV)
-         } {
-           const FV = await WebAssembly.instantiate(VV, GV);
-           return FV instanceof WebAssembly.Instance ? {
-             instance: FV,
-             module: VV
-           } : FV
-         }
-       }(await VV, GV);
-       return PV(FV, kV)
+         })]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L459-L465` → after: `L605-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L605-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L605-L615) · [Before (L459-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L459-L465)

```diff
-     function hV() {
-       return zV ? Promise.resolve(zV) : (bV || (bV = async function() {
-         let VV;
-         try {
-           VV = await (0, xV.I)(new FV.U(FV(10384)), (0, sV.e)("bloxd_wasm_shader_pack", "optional"))
-         } catch (GV) {
-           throw new NV((0, xV.N)(GV), GV)
+     function xi(ii) {
+       let {
+         fullUrl: ui,
+         largeUrl: Ui,
+         alt: Ri,
+         onClose: Wi
+       } = ii;
+       const mi = (0, ei.useRef)(null);
+       return (0, Ei.q)("popup", mi, Wi), (0, ei.useEffect)((() => {
+         function ii(ii) {
+           "Escape" === ii.key && (ii.stopPropagation(), Wi())
```

#### 21. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L467-L472` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L617-L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L617-L618) · [Before (L467-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L467-L472)

```diff
-         try {
-           await nV({
-             module_or_path: VV
-           })
-         } catch (GV) {
-           throw new NV("instantiate", GV)
+         return window.addEventListener("keydown", ii, !0), () => {
+           window.removeEventListener("keydown", ii, !0)
```

#### 22. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L474-L477` → after: `L620-L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L620-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L620-L636) · [Before (L474-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L474-L477)

```diff
-         return zV = kV, zV
-       }(), bV.then(void 0, (() => {
-         bV = null
-       }))), bV)
+       }), [Wi]), (0, Vi.createPortal)((0, ki.jsxs)("div", {
+         ref: mi,
+         className: "ShaderPackFullSize",
+         onClick: Wi,
+         children: [(0, ki.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: ui,
+           alt: Ri,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${Ui})`
+           }
+         }), (0, ki.jsx)(Si.h, {
+           className: "ShaderPackFullSizeClose",
+           onClick: Wi
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L479` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L638) · [Before (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L479)

```diff
-     var QV = FV(10397);
+     const ai = 5;
```

#### 24. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L482-L489` → after: `L641-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L641-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L641-L651) · [Before (L482-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L482-L489)

```diff
-       let [GV, FV, kV, iV] = VV;
-       const lV = {
-         file: GV,
-         line: FV,
-         message: kV
-       };
-       return iV && (lV.variants = iV.map(QV.l)), lV
-     }
+       let {
+         item: ui,
+         packUrl: Ui,
+         baselineUrl: Ri
+       } = ii;
+       const {
+         t: mi
+       } = (0, si.H)(), [li, Gi] = (0, ei.useState)(50), Ii = (0, ei.useRef)(!1), vi = (0, ei.useRef)(null), {
+         width: Si,
+         height: Pi
+       } = Wi.C.large;
```

#### 25. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L491-L493` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L653-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L653-L655) · [Before (L491-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L491-L493)

```diff
-     function GG(VV) {
-       return JSON.parse(VV).map(VG)
-     }
+       function Di(ii) {
+         Gi((ui => (0, Hi.d)(ui + ii, 0, 100)))
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L495-L497` → after: `L657-L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L657-L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L657-L724) · [Before (L495-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L495-L497)

```diff
-     function FG(VV, GV) {
-       if (!Number.isInteger(VV) || VV < 0 || VV > 4294967295) throw new Error(`${GV} ${VV} is not a whole number from 0 to 4294967295`);
-       return VV
+       function Zi(ii) {
+         const ui = ii.currentTarget.getBoundingClientRect();
+         Gi((0, Hi.d)((ii.clientX - ui.left) / ui.width * 100, 0, 100))
+       }
+       return (0, fi.e)(vi, {
+         adjust: ii => {
+           Di(ii * ai)
+         },
+         setFraction: ii => {
+           Gi(100 * ii)
+         },
+         endDrag: () => {}
+       }), (0, ki.jsxs)(oi.e, {
+         level: 3,
+         surface: "raised",
+         ref: vi,
+ ... (52 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L501-L513` → after: `L728-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L728-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L728-L741) · [Before (L501-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L501-L513)

```diff
-       return [VV.named.map((VV => VV.name)), Uint32Array.from(VV.named, (VV => FG(VV.id, "Texture ID")))]
-     }
-     const iG = new WeakMap;
-     const lG = new WeakMap,
-       fG = new WeakSet;
- 
-     function KG(VV, GV) {
-       if (fG.has(VV)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
-       try {
-         return GV()
-       } catch (FV) {
-         throw FV instanceof WebAssembly.RuntimeError && fG.add(VV), FV
-       }
+       let {
+         side: ui,
+         onClick: Ui,
+         children: ei
+       } = ii;
+       return (0, ki.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${ui}`,
+         onClick: Ui,
+         children: (0, ki.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: ei
+         })
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L517-L523` → after: `L757-L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L757-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L757-L779) · [Before (L517-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L517-L523)

```diff
-       let GV = lG.get(VV);
-       if (!GV) {
-         let FV, kV;
-         GV = {
-           eW: (GV, FV) => KG(VV, (() => function(VV, GV, FV) {
-             const kV = VV.eW(GV.map((VV => VV.path)), GV.map((VV => VV.source)), ...kG(FV), FV.aliases.map((VV => VV.name)), FV.aliases.map((VV => VV.texture)), FV.aliases.map((VV => VV.kind)));
-             let iV = !1;
+       const {
+         userContext: ui
+       } = (0, zi.d)(), [Ri, Wi] = (0, ei.useState)(null), [mi, li] = (0, ei.useState)(!1), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(null), Pi = null === ii || void 0 === ii ? void 0 : ii.packId, Di = null === ii || void 0 === ii ? void 0 : ii.sourceHash;
+       return (0, ei.useEffect)((() => {
+         if (li(!1), Si(null), void 0 === Pi) return;
+         let ii = !1;
+         return Promise.all([(0, di.hasUsableWebGpuAdapter)(), (0, Bi.g)()]).then((ui => {
+           let [Ui, ei] = ui;
+           var Ri;
+           ii || (Wi(Ui), li((null === ei || void 0 === ei || null === (Ri = ei.listing) || void 0 === Ri ? void 0 : Ri.packId) === Pi && ei.listing.sourceHash === Di))
+         })).catch((ui => {
+           console.error("Failed to check whether this shader pack can be used", ui), ii || Wi(!1)
+         })), () => {
+           ii = !0
+         }
+       }), [Pi, Di]), {
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L525-L543` → after: `L781-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L781-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L781-L795) · [Before (L525-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L525-L543)

```diff
-               const VV = kV.validationModuleCodes,
-                 GV = Array.from(kV.validationModuleKeys, ((GV, FV) => ({
-                   key: (0, QV.l)(GV),
-                   code: VV[FV]
-                 }))),
-                 FV = {
-                   errors: GG(kV.FFV),
-                   offInStrict: GG(kV.kFV),
-                   warnings: GG(kV.iFV),
-                   variants: (0, QV.g)(kV),
-                   validationModules: GV,
-                   features: kV.features
-                 };
-               return GV.forEach(((VV, GV) => {
-                 iG.set(VV, {
-                   pack: kV,
- ... (3 more removed lines; see GitHub link above)
+               const {
+                 installListedShaderPack: ei
+               } = await Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(164)]).then((() => Ui(43869))), Ri = await ei({
+                 packId: ii.packId,
+                 sourceHash: ii.sourceHash,
+                 name: ii.name,
+                 ownerName: ii.ownerName,
+                 description: ii.description
+               });
+               if ("failed" === Ri.kind) return void Si(Li[Ri.reason]);
+               li(!0), Yi.d.recordShaderPackDownload(ui, ii.packId).catch((ii => {
+                 console.error("Failed to count a shader pack's download", ii)
+               })), (0, bi.j)()
+             } catch (ei) {
+               console.error("Failed to use the shader pack", ei), Si("shaderPack:unexpectedError")
```

#### 30. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L545` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L797) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L545)

```diff
-               iV || kV.free()
+               Ii(!1)
```

#### 31. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L547-L577` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L799-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L799-L800) · [Before (L547-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L547-L577)

```diff
-           }(VV, GV, FV))),
-           mapValidationMessage: (GV, FV) => {
-             const kV = iG.get(GV);
-             if (!kV) throw new Error("mapValidationMessage takes a validation module this compiler made");
-             return VG(JSON.parse(KG(VV, (() => kV.pack.mapValidationMessage(kV.index, FV.lineNum, FV.linePos, FV.message, FV.type)))))
-           },
-           wW: GV => KG(VV, (() => function(VV, GV) {
-             const FV = new Int32Array(GV.length),
-               kV = [];
-             return GV.forEach(((VV, GV) => {
-               FV[GV] = VV.variants ? VV.variants.length : -1;
-               for (const FV of VV.variants ?? []) kV.push((0, QV.i)(FV))
-             })), GG(VV.wW(GV.map((VV => VV.file)), Uint32Array.from(GV, (VV => FG(VV.line, "Diagnostic line"))), GV.map((VV => VV.message)), FV, Uint8Array.from(kV)))
-           }(VV, GV))),
-           mJ: GV => KG(VV, (() => VV.mJ(...kG(GV)))),
-           get SHADER_PACK_HEADER_VERSION() {
- ... (15 more removed lines; see GitHub link above)
+           }(ii)
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L587-L602` → after: `L804-L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L804-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L804-L836) · [Before (L587-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L587-L602)

```diff
-     function jG() {
-       return LG ??= async function() {
-         if ("undefined" === typeof WebAssembly) return RG("unsupported", "This browser has no WebAssembly"), null;
-         const VV = (0, XG.e)().then((() => !0), (VV => (console.error("Could not load the shader pack textures, so shader packs can't run", VV), !1)));
-         try {
-           await (0, dG.p)();
-           const GV = await async function() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hV;
-             return yG(await VV())
-           }();
-           return await VV ? GV : null
-         } catch (GV) {
-           const VV = GV instanceof Error ? GV.message : String(GV);
-           return RG(IG.c[GV instanceof NV ? GV.stage : "instantiate"], VV), null
-         }
-       }(), LG
+     function iu(ii) {
+       let {
+         packUse: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, si.H)(), {
+         webGpuUsable: ei,
+         inUse: Ri,
+         busy: Wi,
+         errorKey: mi,
+         use: li
+       } = ui, Gi = (0, wi.e)(), Ii = Ri && !Gi;
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, ki.jsxs)(Si.j, {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L605-L631` → after: `L839-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L839-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L839-L848) · [Before (L605-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L605-L631)

```diff
-     function RG(VV, GV) {
-       (0, IG.i)(MG, `Shader pack wasm ${VV}, so shader packs can't run: ${GV}`, GV, `shader_pack_${VV}`)
-     }
-   },
-   10384: (VV, GV, FV) => {
-     VV.exports = FV.p + "static/media/bloxd_wasm_shader_pack_bg.934481e0116f595f5c00.wasm"
-   },
-   10381: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(3376);
-     const iV = {
-       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
-       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
-       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
- ... (11 more removed lines; see GitHub link above)
+     function uu() {
+       var ii;
+       const {
+         t: ui
+       } = (0, si.H)(), Ui = (0, vi.useNavigatePreserveSearch)(), {
+         packId: Wi
+       } = (0, Ri.C)(), {
+         userContext: mi,
+         isUserContextUpdating: li
+       } = (0, zi.d)(), [Pi, Zi] = (0, ei.useState)(null), [Xi, di] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(0), Ti = (0, ei.useRef)(0);
```

#### 34. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L633-L638` → after: `L850-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L850-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L850-L865) · [Before (L633-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L633-L638)

```diff
-     function fV(VV, GV) {
-       const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
-       if (void 0 !== FV) return {
-         sha256: FV,
-         onMismatch: () => {
-           (0, lV.k)(VV, GV)
+       function qi() {
+         var ii;
+         null !== (ii = (0, vi.getPreviousLocation)()) && void 0 !== ii && ii.startsWith(ri.Z) ? Ui(-1) : Ui(ri.Z)
+       }(0, Qi.d)(qi), (0, yi.d)(), (0, ei.useEffect)((() => {
+         if (li || void 0 === Wi) return;
+         const ii = ++Ti.current;
+         di(null), Yi.d.getShaderPack(mi, Wi).then((ui => {
+           Ti.current === ii && Zi(ui)
+         })).catch((ui => {
+           Ti.current === ii && (console.error("Failed to get the shader pack", ui), Zi(null), di({
+             error: ui
+           }))
+         }))
+       }), [Wi, mi, li, Oi]);
+       const gi = () => {
+           ti((ii => ii + 1))
```

#### 35. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L640-L644` → after: `L867-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L867-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L867-L912) · [Before (L640-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L640-L644)

```diff
-         onReloaded: () => {
-           (0, lV.k)(VV, "reload")
-         }
-       };
-       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
+         ji = (null === Pi || void 0 === Pi ? void 0 : Pi.packId) === Wi ? Pi : null,
+         Vi = (0, yi.h)(),
+         Hi = Ci(null !== (ii = null === ji || void 0 === ji ? void 0 : ji.live) && void 0 !== ii ? ii : null),
+         Ei = null !== ji && void 0 !== ji && ji.live ? (0, ki.jsx)(Uu, {
+           item: ji.live,
+           favourites: Vi,
+           packUse: Hi
+         }) : null;
+       return (0, ki.jsxs)("article", {
+         className: "ShaderPackInformation AnimFadeIn",
+         children: [null !== ji && (0, ki.jsx)(Di.b, {
+           meta: (0, Gi.db)(ji.name)
+         }), (0, ki.jsx)(Si.b, {
+           onClick: qi,
+           children: ui("shaderPackListing:backToPacks")
+         }), null === ji && null === Xi && (0, ki.jsx)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L674-L677` → after: `L916-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L916-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L916-L934) · [Before (L674-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L674-L677)

```diff
-       if (!VV) return 0;
-       const GV = oV.indexOf(VV);
-       if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
-       return GV
+       let {
+         item: ui,
+         favourites: Ui,
+         packUse: ei
+       } = ii;
+       const Ri = Ui.isFavourite(ui.packId);
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [di.featureFlags.settings.canUseShaderPacks && (0, ki.jsx)(iu, {
+           packUse: ei
+         }), (0, ki.jsx)(Si.x, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             Ui.toggle(ui.packId)
+           },
+           isLiked: !0 === Ri,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L681-L684` → after: `L938-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L938-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L938-L1026) · [Before (L681-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L681-L684)

```diff
-       if (0 === VV) return null;
-       const GV = oV[VV];
-       if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
-       return GV
+       let {
+         item: ui,
+         ownerPreview: Ui,
+         bloxdhubSlug: ei,
+         actions: Ri
+       } = ii;
+       const {
+         t: li
+       } = (0, si.H)(), Gi = (0, Xi.m)(), Ii = null === ei ? null : (0, Wi.g)(ei);
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [ui.description && (0, ki.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: ui.description
+         }), (0, ki.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L688-L691` → after: `L1030-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1030-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1030-L1044) · [Before (L688-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L688-L691)

```diff
-       const GV = kV.d.length;
-       return {
-         strict: VV >= GV,
-         program: kV.d[VV % GV]
+       let {
+         label: ui,
+         time: Ui,
+         now: ei
+       } = ii;
+       const {
+         t: Ri,
+         selectedLanguage: Wi
+       } = (0, si.H)(), mi = new Date(Ui);
+       let Gi = mi.toLocaleDateString();
+       if (ei - Ui <= 30 * li.f) {
+         const ii = (0, si.s)(Wi.code, "shaderPackListing:timeAgo");
+         Gi = Ri("shaderPackListing:timeAgo", {
+           time: (0, li.W)(ii, Ui, ei)
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L696-L707` → after: `L1068-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1068-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1068-L1080) · [Before (L696-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L696-L707)

```diff
-       return Number(VV.strict) * kV.d.length + kV.d.indexOf(VV.program)
-     }
- 
-     function TV(VV) {
-       return "" === VV ? [] : VV.split(" ")
-     }
- 
-     function cV(VV) {
-       if (null === VV) return 0;
-       if (VV === kV.l) return jV;
-       if (VV === kV.j) return RV;
-       throw new Error(`"${VV}" is not what bloxdSky calls`)
+       let {
+         item: ui,
+         className: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)();
+       return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
+         className: Ri()("ShaderPackPreviewsNotice", Ui),
+         children: (0, mi.jsx)("span", {
+           children: ei(null === ui.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 40. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L711-L727` → after: `L1095-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1095-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1095-L1127) · [Before (L711-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L711-L727)

```diff
-       const GV = {
-         variantFlags: new Uint16Array(iV),
-         hooks: new Uint8Array(iV * lV),
-         moduleCodes: Array(iV).fill(""),
-         reads: Array(2 * iV).fill("")
-       };
-       for (const FV of VV) {
-         const VV = AV(FV.key),
-           kV = (VV, GV) => null === FV.hooks.surface || FV.reads.fragment.includes(VV) ? 0 : GV;
-         GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.st … [truncated]
-       }
-       if (VV.some((VV => void 0 !== VV.retryModuleCode))) {
-         const FV = Array(iV).fill("");
-         for (const GV of VV) FV[AV(GV.key)] = GV.retryModuleCode ?? "";
-         GV.moduleCodes.push(...FV)
-       }
- ... (1 more removed lines; see GitHub link above)
+       let {
+         selected: ui,
+         onSelect: Ui,
+         imageUrl: ei
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)();
+       return (0, Gi.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Wi.Q.map((ii => {
+           const Wi = ei(ii);
+           return (0, Gi.jsxs)("button", {
+             type: "button",
+             "aria-pressed": ii === ui,
+             className: Ri()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L730-L744` → after: `L1146-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1146-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1146-L1160) · [Before (L730-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L730-L744)

```diff
-     function aV(VV) {
-       const {
-         hooks: GV,
-         moduleCodes: FV,
-         reads: XV
-       } = VV;
-       return Array.from(VV.variantFlags, ((VV, MV) => {
-         const LV = MV * lV,
-           oV = FV[iV + MV];
-         return {
-           key: qV(MV),
-           hooks: {
-             vertex: tV(GV[LV]),
-             surface: tV(GV[LV + 1]),
-             light: tV(GV[LV + 2])
+     function Si(ii, ui, Ui) {
+       const Ri = (0, ei.useRef)(Ui);
+       Ri.current = Ui, (0, ei.useEffect)((() => {
+         const Ui = ii.current;
+         if (!ui || null === Ui) return;
+         let ei = null;
+         const Wi = ii => {
+             ei = null;
+             const ui = ii.touches[0];
+             1 !== ii.touches.length || !(ii.target instanceof Element) || ui.clientX < Ii || ui.clientX > window.innerWidth - Ii || null !== ii.target.closest(vi) || (ei = {
+               x: ui.clientX,
+               y: ui.clientY,
+               time: ii.timeStamp,
+               target: ii.target
+             })
```

#### 42. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L746-L760` → after: `L1162-L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1162-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1162-L1174) · [Before (L746-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L746-L760)

```diff
-           moduleCode: FV[MV],
-           sceneDepth: 0 !== (VV & fV),
-           sunShadow: 0 !== (VV & yV),
-           airShadow: 0 !== (VV & IV),
-           movesVertices: 0 !== (VV & KV),
-           discards: 0 !== (VV & dV),
-           sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
-           noise: 0 !== (VV & eV),
-           stars: 0 !== (VV & gV),
-           texel: 0 !== (VV & YV),
-           skyCells: 0 !== (VV & wV),
-           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FV[MV]),
-           reads: {
-             vertex: TV(XV[2 * MV]),
-             fragment: TV(XV[2 * MV + 1])
+           Si = ii => {
+             const ui = ei;
+             if (ei = null, null === ui || ii.touches.length > 0 || ii.timeStamp - ui.time > Gi) return;
+             const Wi = ii.changedTouches[0],
+               Ii = Wi.clientX - ui.x,
+               vi = Wi.clientY - ui.y;
+             Math.abs(Ii) >= mi && Math.abs(Ii) >= li * Math.abs(vi) && ! function(ii, ui) {
+               for (let Ui = ii; null !== Ui && Ui !== ui; Ui = Ui.parentElement)
+                 if (Ui.scrollWidth > Ui.clientWidth + 1) {
+                   const ii = getComputedStyle(Ui).overflowX;
+                   if ("auto" === ii || "scroll" === ii) return !0
+                 } return !1
+             }(ui.target, Ui) && Ri.current(Ii < 0 ? 1 : -1)
```

#### 43. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L762-L764` → after: `L1176-L1186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1176-L1186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1176-L1186) · [Before (L762-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L762-L764)

```diff
-           ...oV ? {
-             retryModuleCode: oV
-           } : {}
+           Pi = () => {
+             ei = null
+           };
+         return Ui.addEventListener("touchstart", Wi, {
+           passive: !0
+         }), Ui.addEventListener("touchend", Si, {
+           passive: !0
+         }), Ui.addEventListener("touchcancel", Pi, {
+           passive: !0
+         }), () => {
+           Ui.removeEventListener("touchstart", Wi), Ui.removeEventListener("touchend", Si), Ui.removeEventListener("touchcancel", Pi)
```

#### 44. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L766` → after: `L1188-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1188-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1188-L1232) · [Before (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/199.js#L766)

```diff
-       }))
+       }), [ii, ui])
+     }
+   },
+   10685: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       e: () => mi
+     });
+     var ei = Ui(80);
+     const Ri = new WeakMap,
+       Wi = ii => {
+         var ui;
+         const Ui = ii.closest("[data-pad-slider]");
+         return Ui && null !== (ui = Ri.get(Ui)) && void 0 !== ui ? ui : null
+       },
+       mi = (ii, ui) => {
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200, 300];
+ export const ids = [200, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   41451: (VV, GV, FV) => {
+   10646: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6-L10` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L6-L12) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => lV,
-       reportCappedWasmFailure: () => yV,
-       reportUncappedWasmFailure: () => KV,
-       reportWasmCrash: () => iV,
-       reportWasmFailure: () => fV
+       SHADER_PACK_PRESETS: () => Gi,
+       isShaderPackPreset: () => Ii,
+       loadShaderPackPreset: () => Si,
+       shippedPresetOf: () => vi,
+       toStoredPreset: () => Pi,
+       turnOffFailedPreset: () => Zi,
+       withCurrentPreset: () => Di
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L12-L34` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L14-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L14-L77) · [Before (L12-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L12-L34)

```diff
-     var kV = FV(2461);
- 
-     function iV(VV) {
-       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
-     }
-     const lV = kV.MAX_ERRORS_PER_VISIT - 4;
- 
-     function fV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
-         context: iV
-       })
-     }
- 
-     function KV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
-         context: iV
- ... (7 more removed lines; see GitHub link above)
+     var ei = Ui(10603),
+       Ri = Ui(10652),
+       Wi = Ui(10660),
+       mi = Ui(1208),
+       li = Ui(6174);
+     const Gi = ["low", "high", "ultra"];
+ 
+     function Ii(ii) {
+       return Gi.includes(ii)
+     }
+ 
+     function vi(ii) {
+       return Ii(ii.preset) ? ii.preset : void 0
+     }
+     async function Si(ii) {
+       const {
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L37-L343` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L80) · [Before (L37-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L37-L343)

```diff
-   41447: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       WasmTextureWorker: () => AV
-     });
-     var kV = FV(460),
-       iV = FV(6188),
-       lV = FV(41449),
-       fV = FV.n(lV);
- 
-     function KV() {
-       return fV()('(()=>{var VV={d:(GV,FV)=>{for(var kV in FV)VV.o(FV,kV)&&!VV.o(GV,kV)&&Object.defineProperty(GV,kV,{enumerable:!0,get:FV[kV]})},o:(VV,GV)=>Object.prototype.hasOwnProperty.call(VV,GV),r:VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(V … [truncated]
-     }
-     var yV = FV(3376),
-       IV = FV(41465),
-       dV = FV(10381);
-     let XV = null;
- ... (291 more removed lines; see GitHub link above)
+   10603: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L349-L415` → after: `L85-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L85-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L85-L116) · [Before (L349-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L349-L415)

```diff
-     const kV = 1024,
-       iV = 1024 * kV;
- 
-     function lV(VV) {
-       return (VV / iV).toFixed(1)
-     }
-   },
-   41463: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => lV,
-       f: () => IV
-     });
-     var kV = FV(15);
-     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
- ... (51 more removed lines; see GitHub link above)
+     var ei = Ui(8383),
+       Ri = Ui(8378),
+       Wi = Ui(6469);
+     const mi = 33554432,
+       li = 1024,
+       Gi = 65536;
+     async function Ii(ii) {
+       const ui = (0, Wi.r)(ii);
+       if (ui) {
+         if (ui.size > mi) throw new Wi.e("shaderPack:loadZipTooBig", {
+           megabytes: String(mi / 1048576)
+         });
+         return async function(ii) {
+           return Si((0, Wi.j)(ii, li).map((ui => ({
+             path: ui.path,
+             read: Ui => (0, Wi.o)(ii, ui, Ui)
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L417-L459` → after: `L118-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L118-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L118-L139) · [Before (L417-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L417-L459)

```diff
-       } catch (IV) {
-         if (!kV) throw Error("Inline worker is not supported");
-         return new iV[GV](kV, FV)
-       }
-     }
-   },
-   41471: (VV, GV, FV) => {
-     VV.exports = FV.p + "static/media/bloxd_wasm_textures_bg.6913099c14bae9764a79.wasm"
-   },
-   41465: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => yV,
-       i: () => IV,
-       m: () => dV,
-       n: () => lV
-     });
- ... (27 more removed lines; see GitHub link above)
+       })))
+     }
+     async function Si(ii) {
+       const ui = function(ii) {
+           const ui = ii.length > 0 ? ii[0].path.indexOf("/") : -1;
+           if (-1 === ui) return ii;
+           const Ui = ii[0].path.slice(0, ui + 1);
+           if (!ii.every((ii => ii.path.startsWith(Ui)))) return ii;
+           return ii.map((ii => ({
+             ...ii,
+             path: ii.path.slice(Ui.length)
+           })))
+         }(ii.filter((ii => !(0, Wi.h)(ii.path)))),
+         Ui = ui.filter((ii => "pack.json" === ii.path.toLowerCase()));
+       if (0 === Ui.length) throw new Wi.e("shaderPack:loadNoManifest");
+       if (Ui.length > 1) throw new Wi.e("shaderPack:loadDuplicateManifest");
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L462` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L142) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L462)

```diff
-             VV = GV()
+             ui = JSON.parse(ii)
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L464-L499` → after: `L144-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L144-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L144-L296) · [Before (L464-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L464-L499)

```diff
-             return void iV(lV)
-           }(0, kV.x)(VV, FV, iV)
-         };
-         (0, kV.x)(VV, lV, lV)
-       }))
-     }
- 
-     function yV(VV) {
-       if (null === iV) return VV();
-       const GV = KV(iV.core, VV);
-       return iV.core = fV(GV), GV
-     }
- 
-     function IV(VV) {
-       if (null === iV) return VV();
-       const GV = iV.optional,
- ... (20 more removed lines; see GitHub link above)
+             throw new Wi.e("shaderPack:loadManifestNotJson", {
+               error: Ii.message
+             }, {
+               cause: Ii
+             })
+           }
+           if ("object" !== typeof ui || null === ui || Array.isArray(ui)) throw new Wi.e("shaderPack:loadManifestNotObject");
+           const {
+             apiVersion: Ui,
+             name: ei,
+             author: mi,
+             description: li,
+             keepCircleShadows: Gi
+           } = ui;
+           if (void 0 === Ui) throw new Wi.e("shaderPack:loadNoApiVersion", {
+             version: String(Ri.c)
+ ... (137 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L503-L538` → after: `L300-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L300-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L300-L391) · [Before (L503-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/200.js#L503-L538)

```diff
-       return null !== iV
-     }
-   },
-   10381: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(3376);
-     const iV = {
-       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
-       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
-       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
-       bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
-       bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
-       bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
-       bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
- ... (20 more removed lines; see GitHub link above)
+       return Qi((async () => {
+         await Wi.g.removeItem(Si)
+       }))
+     }
+ 
+     function ti(ii, ui, Ui) {
+       return Qi((async () => JSON.stringify(await (0, Ii.g)()) === JSON.stringify(ii) && (null === ui ? (await qi(), !0) : Ti(ui, Ui))))
+     }
+     async function Ti(ii, ui) {
+       const Ui = await Wi.g.setItem(Ii.d, ii);
+       return Ui && Ni(ii, ui), Ui
+     }
+     async function qi() {
+       await Wi.g.removeItem(Ii.d), (0, li.j)(null)
+     }
+ 
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L7` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L4-L23) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L4-L7)

```diff
-   44061: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => yV
+   10607: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       loadPageShaderPackCompiler: () => Qu
+     });
+     var ei = {};
+     Ui.r(ei), Ui.d(ei, {
+       i9: () => Ri,
+       JF: () => Wi,
+       default: () => bi,
+       kui: () => mi,
+       jui: () => li,
+       initSync: () => Mi,
+       We: () => Gi,
+       Rx: () => Ii,
+       nui: () => vi,
+       Vui: () => Si,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L12` → after: `L25-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L25-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L25-L132) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L9-L12)

```diff
-     var kV = FV(41465),
-       iV = FV(44064),
-       lV = FV(5946),
-       fV = FV(3151);
+     class Ri {
+       static __wrap(ii) {
+         const ui = Object.create(Ri.prototype);
+         return ui.__wbg_ptr = ii, zi.register(ui, ui.__wbg_ptr, ui), ui
+       }
+       __destroy_into_raw() {
+         const ii = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, zi.unregister(this), ii
+       }
+       free() {
+         const ii = this.__destroy_into_raw();
+         xi.AS10(ii, 0)
+       }
+       get fui() {
+         let ii, ui;
+         try {
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L15` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L135-L137) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L15)

```diff
-       (0, fV.h)() && (0, kV.n)()
+       const ii = xi.XpDZ();
+       var ui = di(ii[0], ii[1]);
+       return xi.cuLF(ii[0], 4 * ii[1], 4), ui
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L19` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L141-L143) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L19)

```diff
-       (0, lV.l)() && (0, iV.g)()
+       const ii = xi.cVTy();
+       var ui = di(ii[0], ii[1]);
+       return xi.cuLF(ii[0], 4 * ii[1], 4), ui
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L21-L40` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L145-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L145-L147) · [Before (L21-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L21-L40)

```diff
-   },
-   44086: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => IV,
-       d: () => dV
-     });
-     var kV = FV(44090),
-       iV = FV(44042),
-       lV = FV(6887),
-       fV = FV(1021),
-       KV = FV(41710),
-       yV = FV(44061);
-     async function IV(VV, GV) {
-       return await Promise.all([(0, lV.k)(void 0, !0), (0, fV.p)()]), (0, yV.c)(), (0, yV.d)(), (0, kV.p)(VV, iV.f, {
-         ...GV,
-         memoryMaximumBytes: (0, KV.l)()
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Gi() {
+       xi.CUTH()
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L72-L75` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L150-L173) · [Before (L72-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L72-L75)

```diff
-     function jV(VV) {
-       const GV = GV => VV.filter((VV => XV.get(VV)?.state === GV)).length,
-         FV = GV("compiled");
-       return FV > 0 && FV === VV.length ? "compiled" : FV + GV("compiling") > 0 ? "compiling" : "none"
+     function Ii(ii, ui, Ui, ei, Ri) {
+       let Wi, mi;
+       try {
+         const Ii = Ei(ii, xi.v8jc),
+           vi = ai,
+           Si = Hi(ui, xi.v8jc),
+           Pi = ai,
+           Di = Ei(Ui, xi.v8jc),
+           Zi = ai,
+           Xi = Hi(ei, xi.v8jc),
+           Qi = ai,
+           zi = function(ii, ui) {
+             const Ui = ui(1 * ii.length, 1) >>> 0;
+             return ki().set(ii, Ui / 1), ai = ii.length, Ui
+           }(Ri, xi.v8jc),
+           Yi = ai,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L79` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L177-L183) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L79)

```diff
-       return LV ?? jV([...XV.keys()])
+       let ii, ui;
+       try {
+         const Ui = xi.tCxy();
+         return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
+       } finally {
+         xi.cuLF(ii, ui, 1)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L82-L87` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L186-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L186-L196) · [Before (L82-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L82-L87)

```diff
-     function eV(VV, GV, FV) {
-       if (null === IV) IV = tV(VV, GV, FV?.memoryMaximumBytes);
-       else if (function(VV, GV, FV) {
-           GV !== VV.build ? console.warn(`Bloxd wasm: ${GV.name} was asked for after ${VV.build.name} started loading, which this thread keeps`) : FV.name !== VV.workers.name && console.warn(`Bloxd wasm: ${FV.name} was asked for workers after ${VV.workers.name}, which this thread … [truncated]
-         }(IV, VV, GV), IV.recycled && null !== IV.tX.compiled) return IV = wV(IV.build, IV.workers, IV.tX.compiled, FV?.memoryMaximumBytes ?? IV.memoryMaximumBytes), IV.loaded;
-       return FV?.reloadFailedDownload && !dV && (0, kV._)() && (dV = !0, IV = tV(IV.build, IV.workers, IV.memoryMaximumBytes)), IV.loaded
+     function Si(ii) {
+       let ui, Ui;
+       try {
+         const Wi = xi.ktOL(ii);
+         var ei = Wi[0],
+           Ri = Wi[1];
+         if (Wi[3]) throw ei = 0, Ri = 0, fi(Wi[2]);
+         return ui = ei, Ui = Ri, Ti(ei, Ri)
+       } finally {
+         xi.cuLF(ui, Ui, 1)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L91` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L200) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L91)

```diff
-       return null !== IV && !IV.recycled && null !== IV.tX.compiled && "ready" === (0, kV.B)() && (0, kV.k)() === IV.build && "function" === typeof IV.build.bindings.UL
+       return xi.lg2F() >>> 0
```

#### 10. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L95-L120` → after: `L204-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L204-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L204-L226) · [Before (L95-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L95-L120)

```diff
-       return !(null === IV || !gV()) && (IV.build.bindings.UL(), (0, kV.bb)(), MV.clear(), IV = {
-         ...IV,
-         loaded: (0, iV.k)((VV => {
-           VV(!1)
-         })),
-         recycled: !0
-       }, !0)
-     }
- 
-     function wV(VV, GV, FV, iV) {
-       const lV = (0, kV.G)((() => ((0, KV.l)(), MV.clear(), MV.set(VV.name, {
-         path: "tX",
-         ms: 0
-       }), MV.set(GV.name, {
-         path: "tX",
-         ms: 0
- ... (10 more removed lines; see GitHub link above)
+       let ii, ui;
+       try {
+         const Ui = xi.wsV6();
+         return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
+       } finally {
+         xi.cuLF(ii, ui, 1)
+       }
+     }
+ 
+     function Zi(ii, ui) {
+       let Ui, ei;
+       try {
+         const mi = Ei(ii, xi.v8jc),
+           li = ai,
+           Gi = Hi(ui, xi.v8jc),
+           Ii = ai,
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L125-L134` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L231-L239) · [Before (L125-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L125-L134)

```diff
-       if (null === IV) return (0, iV.k)((VV => {
-         VV(!1)
-       }));
-       if (!IV.recycled && (0, kV.X)()) {
-         const {
-           build: GV,
-           workers: FV,
-           tX: kV
-         } = IV, iV = VV ?? IV.memoryMaximumBytes;
-         IV = null === kV.compiled ? tV(GV, FV, iV) : wV(GV, FV, kV.compiled, iV)
+       let ui, Ui;
+       try {
+         const Wi = xi.Bdqt(Yi(ii));
+         var ei = Wi[0],
+           Ri = Wi[1];
+         if (Wi[3]) throw ei = 0, Ri = 0, fi(Wi[2]);
+         return ui = ei, Ui = Ri, Ti(ei, Ri)
+       } finally {
+         xi.cuLF(ui, Ui, 1)
```

#### 12. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L139-L194` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L243) · [Before (L139-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L139-L194)

```diff
-     function OV(VV, GV, FV) {
-       if (null !== IV) return (0, iV.g)([]);
-       const kV = VV.filter((VV => !XV.has(VV.name))).map((VV => {
-         const kV = new AbortController,
-           KV = () => {
-             dV.downloaded = !1, null !== IV && kV.abort()
-           },
-           dV = {
-             compiled: (0, lV.e)((() => (0, yV.c)(VV, (0, fV.e)(VV.name, "ahead"), {
-               priority: GV,
-               uG: kV.signal,
-               onProgress: FV,
-               onDownloaded: () => {
-                 dV.downloaded = !0
-               },
-               onRefetch: KV,
- ... (40 more removed lines; see GitHub link above)
+     function Qi() {
```

#### 13. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L196-L201` → after: `L245-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L245-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L245-L303) · [Before (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L196-L201)

```diff
-         build: VV,
-         workers: GV,
-         memoryMaximumBytes: FV,
-         loaded: fV,
-         tX: lV,
-         recycled: !1
+         __proto__: null,
+         MxQB: {
+           __proto__: null,
+           gAmm: function(ii, ui) {
+             return Yi(Error(Ti(ii, ui)))
+           },
+           hW8i: function(ii) {
+             return null === ji(ii)
+           },
+           ODlS: function(ii) {
+             return "string" === typeof ji(ii)
+           },
+           JdVh: function(ii, ui) {
+             const Ui = ji(ui),
+               ei = "string" === typeof Ui ? Ui : void 0;
+             var Ri, Wi = void 0 === (Ri = ei) || null === Ri ? 0 : function(ii, ui, Ui) {
+ ... (43 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L206` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L313-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L313-L315) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L206)

```diff
-       return MV.get(VV)
+       Vi === ni.length && ni.push(ni.length + 1);
+       const ui = Vi;
+       return Vi = ni[ui], ni[ui] = ii, ui
```

#### 15. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L209-L242` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L318-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L318-L322) · [Before (L209-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L209-L242)

```diff
-     function AV(VV) {
-       let GV = performance.now();
-       const FV = XV.get(VV.name);
-       XV.delete(VV.name);
-       const kV = !0 === FV?.downloaded ? FV : void 0;
-       return void 0 !== FV && void 0 === kV && FV.cancel.abort(), (0, iV.k)(((FV, fV) => {
-         const KV = (kV, iV) => {
-             MV.set(VV.name, {
-               path: iV,
-               ms: performance.now() - GV
-             }), FV(kV)
-           },
-           yV = () => {
-             (0, iV.x)(cV(VV, "load", {}, (() => {
-               (0, lV.m)() && (GV = performance.now())
-             })), (VV => {
- ... (18 more removed lines; see GitHub link above)
+     function di(ii, ui) {
+       ii >>>= 0;
+       const Ui = ti(),
+         ei = [];
+       for (let Ri = ii; Ri < ii + 4 * ui; Ri += 4) ei.push(fi(Ui.getUint32(Ri, !0)));
```

#### 16. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L245-L267` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L325-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L325-L327) · [Before (L245-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L245-L267)

```diff
-     async function cV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         kV = arguments.length > 3 ? arguments[3] : void 0;
-       const iV = () => (kV?.(), (0, yV.d)(VV, (0, fV.e)(VV.name, GV), FV));
-       return await ("optional" === GV ? (0, lV.i)(iV) : (0, lV.e)(iV))
-     }
-   },
-   44042: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       f: () => kV
-     });
-     const kV = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new FV.U(FV(44051))
- ... (7 more removed lines; see GitHub link above)
+ 
+     function si(ii, ui) {
+       return ii >>>= 0, ki().subarray(ii / 1, ii / 1 + ui)
```

#### 17. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L281-L298` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L332) · [Before (L281-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L281-L298)

```diff
-       if (null === iV) {
-         const VV = (0, kV.k)((VV => {
-           VV()
-         }));
-         iV = {
-           core: VV,
-           optional: VV
-         }
-       }
-     }
- 
-     function fV(VV) {
-       return (0, kV.k)((GV => {
-         const FV = () => {
-           GV()
-         };
- ... (2 more removed lines; see GitHub link above)
+       return null !== Oi && Oi.buffer === xi.memory.buffer || (Oi = new DataView(xi.memory.buffer)), Oi
```

#### 18. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L302-L312` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L336-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L336-L342) · [Before (L302-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L302-L312)

```diff
-       return (0, kV.k)(((FV, iV) => {
-         const lV = () => {
-           let VV;
-           try {
-             VV = GV()
-           } catch (lV) {
-             return void iV(lV)
-           }(0, kV.x)(VV, FV, iV)
-         };
-         (0, kV.x)(VV, lV, lV)
-       }))
+       return function(ii, ui) {
+         Ki += ui, Ki >= yi && (Ni = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), Ni.decode(), Ki = ui);
+         return Ni.decode(ki().subarray(ii, ii + ui))
+       }(ii >>> 0, ui)
```

#### 19. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L315-L318` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L348-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L348-L349) · [Before (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L315-L318)

```diff
-     function yV(VV) {
-       if (null === iV) return VV();
-       const GV = KV(iV.core, VV);
-       return iV.core = fV(GV), GV
+     function ki() {
+       return null !== ri && 0 !== ri.byteLength || (ri = new Uint8Array(xi.memory.buffer)), ri
```

#### 20. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L322-L343` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L353) · [Before (L322-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L322-L343)

```diff
-       if (null === iV) return VV();
-       const GV = iV.optional,
-         FV = KV((0, kV.k)((VV => {
-           const FV = () => {
-               VV()
-             },
-             lV = () => {
-               (0, kV.x)((0, kV.k)((VV => {
-                 const GV = () => {
-                   const FV = iV?.core;
-                   if (void 0 === FV) return void VV();
-                   const lV = () => {
-                     iV?.core === FV ? VV() : GV()
-                   };
-                   (0, kV.x)(FV, lV, lV)
-                 };
- ... (6 more removed lines; see GitHub link above)
+       return ni[ii]
```

#### 21. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L346-L347` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L359-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L359-L361) · [Before (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L346-L347)

```diff
-     function dV() {
-       return null !== iV
+     function Hi(ii, ui) {
+       const Ui = ui(4 * ii.length, 4) >>> 0;
+       return (null !== gi && 0 !== gi.byteLength || (gi = new Uint32Array(xi.memory.buffer)), gi).set(ii, Ui / 4), ai = ii.length, Ui
```

#### 22. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L372-L382` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L365-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L365-L368) · [Before (L372-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L372-L382)

```diff
-       const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
-       if (void 0 !== FV) return {
-         sha256: FV,
-         onMismatch: () => {
-           (0, lV.k)(VV, GV)
-         },
-         onReloaded: () => {
-           (0, lV.k)(VV, "reload")
-         }
-       };
-       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
+       const Ui = ui(4 * ii.length, 4) >>> 0,
+         ei = ti();
+       for (let Ri = 0; Ri < ii.length; Ri++) ei.setUint32(Ui + 4 * Ri, Yi(ii[Ri]), !0);
+       return ai = ii.length, Ui
```

#### 23. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L399-L403` → after: `L372-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L372-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L372-L375) · [Before (L399-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L399-L403)

```diff
-       const GV = VV.url();
-       fV.set(GV.href, {
-         url: GV,
-         replace: !0 === fV.get(GV.href)?.replace
-       })
+       const ui = ji(ii);
+       return function(ii) {
+         ii < 1028 || (ni[ii] = Vi, Vi = ii)
+       }(ii), ui
```

#### 24. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L406-L411` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L394-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L394-L395) · [Before (L406-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L406-L411)

```diff
-     function IV(VV) {
-       const GV = VV.url();
-       (0, lV.k)(GV), fV.set(GV.href, {
-         url: GV,
-         replace: !0
-       })
+     function Ai(ii, ui) {
+       return Fi = ii, xi = ii.exports, oi = ui, Oi = null, qi = null, gi = null, ri = null, xi.jh6C(), xi
```

#### 25. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L414-L418` → after: `L398-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L398-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L398-L441) · [Before (L414-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L414-L418)

```diff
-     function dV() {
-       let VV = 0;
-       for (const {
-           url: GV,
-           replace: FV
+     function Mi(ii) {
+       if (void 0 !== xi) return xi;
+       void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
+         module: ii
+       } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const ui = Qi();
+       ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
+       return Ai(new WebAssembly.Instance(ii, ui), ii)
+     }
+     async function bi(ii) {
+       if (void 0 !== xi) return xi;
+       void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
+         module_or_path: ii
+       } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const ui = Qi();
+       ("string" === typeof ii || "function" === typeof Request && ii instanceof Request || "function" === typeof URL && ii instanceof URL) && (ii = fetch(ii));
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L420-L423` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L443-L453) · [Before (L420-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L420-L423)

```diff
-         of fV.values())(0, lV.g)(GV, FV) && VV++;
-       return {
-         due: fV.size - VV,
-         filledBefore: VV
+       }(await ii, ui);
+       return Ai(Ui, ei)
+     }
+     var Ji = Ui(3395),
+       wi = Ui(10615);
+     class Bi extends Error {
+       stage;
+       constructor(ii, ui) {
+         super((0, Ji.A)(ii, ui), {
+           cause: ui
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ii
```

#### 27. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L428-L451` → after: `L460-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L460-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L460-L475) · [Before (L428-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L428-L451)

```diff
-       return KV ??= async function() {
-         const VV = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [FV, {
-             url: KV,
-             replace: yV
-           }] of [...fV])
-           if ((0, lV.g)(KV, yV)) fV.delete(FV);
-           else {
-             try {
-               await (0, iV.L)(KV, {
-                 priority: "low",
-                 cache: yV ? "reload" : "default",
-                 keep: !1
- ... (8 more removed lines; see GitHub link above)
+       return Li ? Promise.resolve(Li) : (Ci || (Ci = async function() {
+         let ii;
+         try {
+           ii = await (0, Ji.E)(new Ui.U(Ui(10624)), (0, wi.d)("bloxd_wasm_shader_pack", "optional"))
+         } catch (ui) {
+           throw new Bi((0, Ji.M)(ui), ui)
+         }
+         try {
+           await bi({
+             module_or_path: ii
+           })
+         } catch (ui) {
+           throw new Bi("instantiate", ui)
+         }
+         return Li = ei, Li
+       }(), Ci.then(void 0, (() => {
```

#### 28. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L453` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L477) · [Before (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L453)

```diff
-       })), KV
+       }))), Ci)
```

#### 29. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L455-L466` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L479) · [Before (L455-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L455-L466)

```diff
-   },
-   44078: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => XV,
-       g: () => RV,
-       k: () => LV,
-       n: () => MV,
-       r: () => eV
-     });
-     const kV = "bloxd-wasmDownloaded",
-       iV = "bloxd-wasmFilled",
-       lV = 12;
+     var uu = Ui(10636);
```

#### 30. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L469` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L482-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L482-L488) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L469)

```diff
-       return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
+       let [ui, Ui, ei, Ri] = ii;
+       const Wi = {
+         file: ui,
+         line: Ui,
+         message: ei
+       };
+       return Ri && (Wi.variants = Ri.map(uu.h)), Wi
```

#### 31. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L473-L487` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L492) · [Before (L473-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L473-L487)

```diff
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const GV = JSON.parse(localStorage.getItem(VV) ?? "[]");
-         return Array.isArray(GV) ? GV.filter((VV => "string" === typeof VV)) : []
-       } catch (GV) {
-         return console.warn(`Bloxd wasm: the record ${VV} could not be read: taking it as empty`, GV), null
-       }
-     }
- 
-     function yV(VV, GV, FV) {
-       try {
-         localStorage.setItem(VV, JSON.stringify(GV.slice(-lV)))
-       } catch (kV) {
-         console.warn(`Bloxd wasm: ${FV}`, kV)
-       }
+       return JSON.parse(ii).map(Uu)
```

#### 32. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L491-L496` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L496-L497) · [Before (L491-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L491-L496)

```diff
-       return VV.filter((VV => VV !== GV))
-     }
- 
-     function dV(VV, GV, FV) {
-       const kV = KV(VV);
-       null !== kV && yV(VV, [...IV(kV, GV), GV], FV)
+       if (!Number.isInteger(ii) || ii < 0 || ii > 4294967295) throw new Error(`${ui} ${ii} is not a whole number from 0 to 4294967295`);
+       return ii
```

#### 33. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L500-L502` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L501) · [Before (L500-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L500-L502)

```diff
-       return function(VV, GV) {
-         return KV(VV)?.includes(fV(GV)) ?? !1
-       }(kV, VV)
+       return [ii.named.map((ii => ii.name)), Uint32Array.from(ii.named, (ii => Ru(ii.id, "Texture ID")))]
```

#### 34. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L505-L506` → after: `L507-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L507-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L507-L513) · [Before (L505-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L505-L506)

```diff
-     function MV(VV) {
-       dV(kV, fV(VV), `${fV(VV)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+     function Iu(ii, ui) {
+       if (Gu.has(ii)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return ui()
+       } catch (Ui) {
+         throw Ui instanceof WebAssembly.RuntimeError && Gu.add(ii), Ui
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L510-L512` → after: `L517-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L517-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L517-L579) · [Before (L510-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L510-L512)

```diff
-       const GV = KV(kV),
-         FV = fV(VV);
-       !0 === GV?.includes(FV) && yV(kV, IV(GV, FV), `${FV} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+       let ui = lu.get(ii);
+       if (!ui) {
+         let Ui, ei;
+         ui = {
+           JF: (ui, Ui) => Iu(ii, (() => function(ii, ui, Ui) {
+             const ei = ii.JF(ui.map((ii => ii.path)), ui.map((ii => ii.source)), ...Wu(Ui), Ui.aliases.map((ii => ii.name)), Ui.aliases.map((ii => ii.texture)), Ui.aliases.map((ii => ii.kind)));
+             let Ri = !1;
+             try {
+               const ii = ei.validationModuleCodes,
+                 ui = Array.from(ei.validationModuleKeys, ((ui, Ui) => ({
+                   key: (0, uu.h)(ui),
+                   code: ii[Ui]
+                 }))),
+                 Ui = {
+                   errors: eu(ei.fui),
+                   offInStrict: eu(ei.Nui),
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L515-L516` → after: `L587-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L587-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L587-L602) · [Before (L515-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L515-L516)

```diff
-     function jV(VV, GV) {
-       return GV ? `${fV(VV)}#replace` : fV(VV)
+     function Qu() {
+       return Xu ??= async function() {
+         if ("undefined" === typeof WebAssembly) return zu("unsupported", "This browser has no WebAssembly"), null;
+         const ii = (0, Du.b)().then((() => !0), (ii => (console.error("Could not load the shader pack textures, so shader packs can't run", ii), !1)));
+         try {
+           await (0, Pu.i)();
+           const ui = await async function() {
+             let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iu;
+             return vu(await ii())
+           }();
+           return await ii ? ui : null
+         } catch (ui) {
+           const ii = ui instanceof Error ? ui.message : String(ui);
+           return zu(Su.d[ui instanceof Bi ? ui.stage : "instantiate"], ii), null
+         }
+       }(), Xu
```

#### 37. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L520` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L606) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L520)

```diff
-       return KV(iV)?.includes(jV(VV, GV)) ?? !1
+       (0, Su.i)(Zu, `Shader pack wasm ${ii}, so shader packs can't run: ${ui}`, ui, `shader_pack_${ii}`)
```

#### 38. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L524` → after: `L634-L644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L634-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L634-L644) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L524)

```diff
-       dV(iV, jV(VV, GV), `${fV(VV)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), MV(VV)
+       const Ui = Object.prototype.hasOwnProperty.call(Ri, ii) ? Ri[ii]() : void 0;
+       if (void 0 !== Ui) return {
+         sha256: Ui,
+         onMismatch: () => {
+           (0, Wi.l)(ii, ui)
+         },
+         onReloaded: () => {
+           (0, Wi.l)(ii, "reload")
+         }
+       };
+       throw new ei.g(`${ii} has no release digest, so this build refuses it`)
```

#### 39. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L527` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L647) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L527)

```diff
-   44064: (VV, GV, FV) => {
+   10636: (ii, ui, Ui) => {
```

#### 40. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L530` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L650) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L530)

```diff
-       c: () => vV,
+       e: () => ji,
```

#### 41. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L532` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L652) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L532)

```diff
-       g: () => UV
+       h: () => Ti
```

#### 42. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L534-L554` → after: `L654-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L654-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L654-L671) · [Before (L534-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L534-L554)

```diff
-     var kV = FV(3379),
-       iV = FV(3376),
-       lV = FV(3382),
-       fV = FV(44073),
-       KV = FV(44078),
-       yV = FV(7670);
-     const IV = Reflect.apply,
-       dV = "undefined" === typeof Worker ? void 0 : Worker,
-       XV = dV?.prototype.postMessage,
-       MV = dV?.prototype.terminate,
-       LV = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       jV = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       RV = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       eV = function() {
-         try {
-           return (0, yV.e)(dV, "Worker", !0) && (0, yV.e)(XV, "postMessage") && (0, yV.e)(MV, "terminate") && (0, yV.e)(RV, "buffer") && void 0 !== LV && void 0 !== jV
- ... (5 more removed lines; see GitHub link above)
+     var ei = Ui(6185);
+     const Ri = 8,
+       Wi = 3,
+       mi = 1,
+       li = 2,
+       Gi = 4,
+       Ii = 8,
+       vi = 16,
+       Si = 32,
+       Pi = 64,
+       Di = 128,
+       Zi = 256,
+       Xi = 512,
+       Qi = 1024,
+       zi = 2048,
+       Yi = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L556-L632` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L673-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L673-L677) · [Before (L556-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L556-L632)

```diff
-     function YV() {
-       return eV && !gV
-     }
-     class wV {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (YV()) try {
-           this.worker = OV(), IV(LV, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
-         }
-       }
-       take() {
- ... (61 more removed lines; see GitHub link above)
+     function Oi(ii) {
+       if (!ii) return 0;
+       const ui = si.indexOf(ii);
+       if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
+       return ui
```

#### 44. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L635-L796` → after: `L680-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L680-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L680-L684) · [Before (L635-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L635-L796)

```diff
-     function OV() {
-       if (globalThis.Worker !== dV) throw new Error("Worker is not the one the page loaded with");
-       return new Worker(new URL(FV.p + FV.u(93), FV.b), {
-         name: "wasmZstdDecoder",
-         type: "module"
-       })
-     }
-     const tV = Reflect.apply,
-       qV = ArrayBuffer,
-       AV = "undefined" === typeof Response ? void 0 : Response,
-       TV = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       cV = function() {
-         let VV;
-         void 0 !== TV && new TV({
-           __proto__: null,
-           start(GV) {
- ... (146 more removed lines; see GitHub link above)
+     function ti(ii) {
+       if (0 === ii) return null;
+       const ui = si[ii];
+       if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
+       return ui
```

#### 45. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L800-L802` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L688-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L688-L692) · [Before (L800-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L800-L802)

```diff
-       try {
-         (0, iV.W)(VV.cancel())
-       } catch {}
+       const ui = ei.e.length;
+       return {
+         strict: ii >= ui,
+         program: ei.e[ii % ui]
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L808-L809` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L695-L696) · [Before (L808-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L808-L809)

```diff
-     function UV() {
-       CV = !0
+     function qi(ii) {
+       return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
```

#### 47. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L814-L891` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L700) · [Before (L814-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L814-L891)

```diff
-       return JV ??= function() {
-         const VV = new Map,
-           GV = "bloxd_wasm_webgpu:6383019,bloxd_wasm_webgl:6893413,bloxd_wasm_webgl1:5569024,bloxd_wasm_workers:513989,bloxd_wasm_models:481206,bloxd_wasm_client:4090058";
-         for (const FV of GV?.split(",") ?? []) {
-           const [GV = "", kV] = FV.split(":"), iV = Number(kV);
-           Number.isInteger(iV) && iV > 0 && VV.set(GV, iV)
-         }
-         return VV
-       }(), JV.get(VV)
-     }
-     async function uV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const yV = EV(VV.name);
-       if (void 0 === yV) return WV(await vV(VV, GV, FV), "cold-wasm");
-       const IV = pV && !CV ? new wV : null;
-       let dV;
- ... (62 more removed lines; see GitHub link above)
+       return "" === ii ? [] : ii.split(" ")
```

#### 48. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L895` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L704-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L704-L707) · [Before (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L895)

```diff
-       return !CV && pV && YV() ? `${VV.url().href}${mV}` : null
+       if (null === ii) return 0;
+       if (ii === ei.o) return Zi;
+       if (ii === ei.k) return Xi;
+       throw new Error(`"${ii}" is not what bloxdSky calls`)
```

#### 49. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L898-L902` → after: `L710-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L710-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L710-L720) · [Before (L898-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L898-L902)

```diff
-     function WV(VV, GV) {
-       return {
-         __proto__: null,
-         module: VV,
-         path: GV
+     function ki(ii) {
+       const ui = {
+         variantFlags: new Uint16Array(Ri),
+         hooks: new Uint8Array(Ri * Wi),
+         moduleCodes: Array(Ri).fill(""),
+         reads: Array(2 * Ri).fill("")
+       };
+       for (const Ui of ii) {
+         const ii = qi(Ui.key),
+           ei = (ii, ui) => null === Ui.hooks.surface || Ui.reads.fragment.includes(ii) ? 0 : ui;
+         ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.st … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L906-L911` → after: `L730-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L730-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L730-L764) · [Before (L906-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L906-L911)

```diff
-     function vV(VV, GV, FV) {
-       return void 0 === EV(VV.name) ? (0, iV.I)(VV.url(), GV, FV) : (0, iV.I)(VV.url(), GV, {
-         ...FV,
-         hideThen: !0,
-         onDownloaded: () => {
-           (0, KV.n)(VV.url()), FV.onDownloaded?.()
+     function ji(ii) {
+       const {
+         hooks: ui,
+         moduleCodes: Ui,
+         reads: Si
+       } = ii;
+       return Array.from(ii.variantFlags, ((ii, Pi) => {
+         const Di = Pi * Wi,
+           si = Ui[Ri + Pi];
+         return {
+           key: Ti(Pi),
+           hooks: {
+             vertex: ti(ui[Di]),
+             surface: ti(ui[Di + 1]),
+             light: ti(ui[Di + 2])
+           },
+ ... (19 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L913-L922` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L766) · [Before (L913-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/201.js#L913-L922)

```diff
-       })
-     }
-     async function SV(VV, GV, FV, lV) {
-       const fV = ZV(VV);
-       if (null === fV) return null;
-       try {
-         return await (0, iV.ab)(fV, ((VV, kV, iV) => aV(fV, GV, VV, kV, iV, FV, lV)))
-       } catch (KV) {
-         return console.warn(`${(0,kV.g)(KV)}: loading ${VV.url().href} instead`), null
-       }
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202];
+ export const ids = [202, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L4-L426) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   10393: (VV, GV, FV) => {
+   41544: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       CAPPED_COUNTS_VISIT_CAP: () => Wi,
+       reportCappedWasmFailure: () => Gi,
+       reportUncappedWasmFailure: () => li,
+       reportWasmCrash: () => Ri,
+       reportWasmFailure: () => mi
+     });
+     var ei = Ui(2396);
+ 
+     function Ri(ii) {
+       (0, ei.reportClientError)("wasm_load", ii.message, ii.code)
+     }
+     const Wi = ei.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function mi(ii, ui, Ui, Ri) {
+ ... (407 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L7` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L429-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L429-L431) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/202.js#L7)

```diff
-       shaderPackTextures: () => KV
+       f: () => Ii,
+       h: () => vi,
+       j: () => Wi
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L9-L11` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L433-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L433-L434) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/202.js#L9-L11)

```diff
-     var kV = FV(8124);
-     let iV = null,
-       lV = null;
+     var ei = Ui(3409);
+     let Ri = null;
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L14-L21` → after: `L437-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L437-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L437-L499) · [Before (L14-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/202.js#L14-L21)

```diff
-       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: GV,
-           textureNameToIndex: FV,
-           textureAnimationData: lV
-         } = VV;
-         return iV ??= (0, kV.o)(FV, lV, GV), iV
-       })), lV
+       if (null === Ri) {
+         const ii = (0, ei.j)((ii => {
+           ii()
+         }));
+         Ri = {
+           core: ii,
+           optional: ii
+         }
+       }
+     }
+ 
+     function mi(ii) {
+       return (0, ei.j)((ui => {
+         const Ui = () => {
+           ui()
+         };
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L25-L26` → after: `L503-L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L503-L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/202.js#L503-L538) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/202.js#L25-L26)

```diff
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
+       return null !== Ri
+     }
+   },
+   10615: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(3395);
+     const Ri = {
+       bloxd_wasm: () => "7273cec2333aa5aa6a83d9b3e8a837fd0198183210cd84b1fc4fccc4ac29b3b9",
+       bloxd_wasm_client: () => "64c6e5da8987777f7fc71323a390b1fef12004cbc1eeaded25bb2c1325cb0a5a",
+       bloxd_wasm_workers: () => "1a3bab9ae7bb68c71e3c0754935268a6b245ebd328fea2af324f30e8f74fc0b2",
+       bloxd_wasm_models: () => "930e058839bef5b3119dca1d77fce7d3d396f8d107e18cc6c55184d468b11a9e",
+       bloxd_wasm_webgpu: () => "0d599a89ab41b5baada28e683a6c05b4bec0702d22b24b47a579af57d66b6639",
+       bloxd_wasm_webgl: () => "66902d6ffb10d3b11604eb175f45f8ad2bc23b3e119dfeab05a79e6e332252d6",
+       bloxd_wasm_webgl1: () => "397fd6225c6c62442e3f510e4fcd7936146b3ae83262e43283c4e7a6b0c3cdd3",
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [202, 203, 207];
+ export const ids = [203];
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L22` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L4-L7) · [Before (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L4-L22)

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
- ... (3 more removed lines; see GitHub link above)
+   44031: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => li,
+       c: () => Gi
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L24-L177` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L9-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L9-L19) · [Before (L24-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L24-L177)

```diff
-     var kV = FV(8124),
-       iV = FV(8120),
-       lV = FV(36),
-       fV = FV(5868),
-       KV = FV(1114),
-       yV = FV(5822),
-       IV = FV(10419),
-       dV = FV(10393);
-     const XV = "shaderPackOwn";
-     let MV = null;
- 
-     function LV(VV, GV, FV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, kV.v)(VV.files),
-         validation: GV,
- ... (138 more removed lines; see GitHub link above)
+     var ei = Ui(41566),
+       Ri = Ui(44040),
+       Wi = Ui(6256),
+       mi = Ui(3144);
+ 
+     function li() {
+       (0, mi.i)() && (0, ei.j)()
+     }
+ 
+     function Gi() {
+       (0, Wi.i)() && (0, Ri.h)()
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L180` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L22) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L180)

```diff
-   10393: (VV, GV, FV) => {
+   44055: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L183` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L25) · [Before (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L183)

```diff
-       shaderPackTextures: () => KV
+       f: () => vi
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L185` → after: `L27-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L27-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L27-L65) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L185)

```diff
-     var kV = FV(8124);
+     var ei = Ui(44058),
+       Ri = Ui(44012),
+       Wi = Ui(7160),
+       mi = Ui(1004),
+       li = Ui(41820),
+       Gi = Ui(44031);
+     async function Ii(ii, ui) {
+       return await Promise.all([(0, Wi.g)(void 0, !0), (0, mi.i)()]), (0, Gi.b)(), (0, Gi.c)(), (0, ei.o)(ii, Ri.f, {
+         ...ui,
+         memoryMaximumBytes: (0, li.r)()
+       })
+     }
+     async function vi() {
+       return await (0, Wi.g)(void 0, !0), (0, ei.s)((0, li.r)())
+     }
+   },
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L187-L196` → after: `L67-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L67-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L67-L452) · [Before (L187-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L187-L196)

```diff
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
+       vi = !1;
+     const Si = new Map,
+       Pi = new Map;
+     let Di = null;
+ 
+     function Zi(ii) {
+       const ui = ui => ii.filter((ii => Si.get(ii)?.state === ui)).length,
+         Ui = ui("compiled");
+       return Ui > 0 && Ui === ii.length ? "compiled" : Ui + ui("compiling") > 0 ? "compiling" : "none"
+     }
+ 
+     function Xi() {
+       return Di ?? Zi([...Si.keys()])
+     }
+ 
+     function Qi(ii, ui, Ui) {
+ ... (370 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L199-L202` → after: `L455-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L455-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/203.js#L455-L922) · [Before (L199-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/203.js#L199-L202)

```diff
- 
-     function KV() {
-       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return iV
+   },
+   44046: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Si,
+       h: () => Xi,
+       k: () => Di,
+       n: () => Pi,
+       q: () => Qi
+     });
+     const ei = "bloxd-wasmDownloaded",
+       Ri = "bloxd-wasmFilled",
+       Wi = 12;
+ 
+     function mi(ii) {
+       return ii.pathname.slice(ii.pathname.lastIndexOf("/") + 1)
+     }
+ ... (452 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   13126: (VV, GV, FV) => {
+   10630: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L7-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L7) · [Before (L7-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L7-L12)

```diff
-       f: () => yV,
-       i: () => fV,
-       m: () => dV,
-       p: () => XV,
-       t: () => LV,
-       v: () => MV
+       shaderPackTextures: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L14-L3341` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L9-L11) · [Before (L14-L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L14-L3341)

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
- ... (3312 more removed lines; see GitHub link above)
+     var ei = Ui(8383);
+     let Ri = null,
+       Wi = null;
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3344-L3784` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L14) · [Before (L3344-L3784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L3344-L3784)

```diff
-       const VV = (0, IV.u)(),
-         GV = null === VV ? void 0 : function(VV) {
-           return "adreno_6" === VV ? (0, XV.g)() ? .1 : 1 : "adreno_7" === VV ? .1 : void 0
-         }(VV);
-       return void 0 !== GV && function() {
-         const VV = dV.j.getItem(MV);
-         if ("number" === typeof VV && VV >= 0 && VV < 1) return VV;
-         const GV = Math.random();
-         return dV.j.setItem(MV, GV), GV
-       }() >= GV
-     }
-     var jV = FV(7867),
-       RV = FV(41852),
-       eV = FV(41860),
-       gV = FV(10397);
- 
- ... (425 more removed lines; see GitHub link above)
+       return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3786` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L16-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L16-L18) · [Before (L3786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L3786)

```diff
-           texture: FV
+           FORMER_BLOCK_IMAGE_NAMES: ui,
+           textureNameToIndex: Ui,
+           textureAnimationData: Wi
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3788-L4315` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L20-L21) · [Before (L3788-L4315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L3788-L4315)

```diff
-         KV[2 * GV] = FV.width, KV[2 * GV + 1] = FV.height
-       }));
-       return {
-         handOver: {
-           names: fV.map((VV => {
-             let {
-               name: GV
-             } = VV;
-             return GV
-           })),
-           textures: fV.map((VV => {
-             let {
-               texture: GV
-             } = VV;
-             return GV.pixels
-           })),
- ... (512 more removed lines; see GitHub link above)
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+       })), Wi
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4319-L4323` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/204.js#L25) · [Before (L4319-L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/204.js#L4319-L4323)

```diff
-       const VV = new Uint8Array(XV * XV * 4);
-       for (let GV = 0; GV < VV.length; GV++) {
-         let FV = GV ^ GV >>> 16;
-         FV = Math.imul(FV, 2146121005), FV ^= FV >>> 15, FV = Math.imul(FV, 2221713035), VV[GV] = (FV ^ FV >>> 16) >>> 24
-       }
+       if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205];
+ export const ids = [204, 205, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L4-L180) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   10397: (VV, GV, FV) => {
+   10652: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       forgetOwnShaderPack: () => Oi,
+       forgetShaderPackActiveHint: () => fi,
+       isOtherApiVersion: () => ni,
+       isShaderPackActive: () => ki,
+       loadOwnShaderPack: () => si,
+       pageShaderPackValidationVersion: () => Vi,
+       reconcileStoredShaderPackHint: () => Ei,
+       removeShaderPack: () => gi,
+       removeShaderPackIf: () => ri,
+       replaceShaderPack: () => ti,
+       restoreOwnShaderPack: () => di,
+       saveShaderPack: () => zi,
+       shaderPackNeedsCheck: () => Hi,
+       storedPackOutcome: () => ji,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L9` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L182-L183) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/205.js#L6-L9)

```diff
-       d: () => pV,
-       g: () => aV,
-       i: () => AV,
-       l: () => qV
+       b: () => mi,
+       shaderPackTextures: () => li
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L11-L33` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L185-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/205.js#L185-L201) · [Before (L11-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/205.js#L11-L33)

```diff
-     var kV = FV(5888);
-     const iV = 8,
-       lV = 3,
-       fV = 1,
-       KV = 2,
-       yV = 4,
-       IV = 8,
-       dV = 16,
-       XV = 32,
-       MV = 64,
-       LV = 128,
-       jV = 256,
-       RV = 512,
-       eV = 1024,
-       gV = 2048,
-       YV = 16384,
- ... (7 more removed lines; see GitHub link above)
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
+         return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
+       })), Wi
+     }
+ 
+     function li() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L8` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L4-L12) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L4-L8)

```diff
-   54396: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       compilePagePack: () => dV,
-       prefetchCompiler: () => yV,
-       reconcileHint: () => IV
+   13429: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       h: () => Gi,
+       k: () => mi,
+       l: () => vi,
+       m: () => Si,
+       p: () => Di,
+       r: () => Pi
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L10-L14` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L14-L29) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L10-L14)

```diff
-     var kV = FV(10375),
-       iV = FV(10411),
-       lV = FV(10393),
-       fV = FV(10405),
-       KV = FV(10409);
+     var ei = Ui(914),
+       Ri = Ui(7387);
+ 
+     function Wi(ii) {
+       return mi(ii) === ei.d.gameOrPluginOnPlayerAuthRejected.code
+     }
+ 
+     function mi(ii) {
+       return "object" === typeof ii && null !== ii ? ii.code : void 0
+     }
+     const li = new Set([ei.d.failedConnectionArgs.code, ei.d.failedConnectionArgs2.code, ei.d.failedConnectionArgs4.code, ei.d.failedConnectionArgs5.code]);
+ 
+     function Gi(ii) {
+       return "refused" === (null === ii || void 0 === ii ? void 0 : ii.at) && li.has(ii.code)
+     }
+     let Ii = 0;
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L17` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L32) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L17)

```diff
-       (0, kV.loadPageShaderPackCompiler)()
+       return Ii++, 1 === Ii ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L19-L21` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L34-L37) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L19-L21)

```diff
-     async function IV() {
-       const VV = await (0, kV.loadPageShaderPackCompiler)();
-       await (VV ? (0, iV.reconcileStoredShaderPackHint)(VV) : (0, iV.forgetShaderPackActiveHint)())
+ 
+     function Si(ii) {
+       var ui;
+       return null !== (ui = Object.keys(Ri.c).find((ui => Ri.c[ui] === ii))) && void 0 !== ui ? ui : null
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L23` → after: `L39-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L39-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L39-L166) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L23)

```diff
-     async function dV(VV) {
+ 
+     function Pi(ii) {
+       return "notWhitelisted" === ii ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Di = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   41878: (ii, ui, Ui) => {
+     function ei(ii) {
+       return String(ii).replace(/\d/g, (ii => String.fromCharCode(97 + Number(ii))))
+     }
+     Ui.d(ui, {
+ ... (112 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L25-L44` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L168-L176) · [Before (L25-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L25-L44)

```diff
-       const FV = await (0, kV.loadPageShaderPackCompiler)();
-       if (!FV) return {
-         status: "none"
-       };
-       const yV = await (0, KV.withCurrentPreset)(VV, FV);
-       let IV = null;
-       const dV = () => IV ??= FV.eW((0, iV.storedShaderPackFiles)(yV), (0, lV.shaderPackTextures)()),
-         XV = await (0, fV.e)(yV, FV, dV),
-         MV = (0, iV.storedPackOutcome)(XV, FV);
-       if ("none" === MV.kind || void 0 !== (null === (GV = VV.validation) || void 0 === GV ? void 0 : GV.failedInGame)) return {
-         status: "none"
-       };
-       const LV = dV();
-       if ("blocked" === MV.kind) return {
-         status: "blocked",
-         messageKey: MV.messageKey,
- ... (4 more removed lines; see GitHub link above)
+       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Wi = null !== (ui = Object.keys(ei.d).find((ui => ei.d[ui].code === ii))) && void 0 !== ui ? ui : null;
+       if (null === Wi) return {
+         code: ii,
+         name: Wi,
+         reason: null !== Ui && void 0 !== Ui ? Ui : `${mi}\nCode: ${ii}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
```

#### 7. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L47-L49` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L179-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L179-L181) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L47-L49)

```diff
-         name: jV,
-         keepCircleShadows: RV
-       } = XV.manifest, eV = (0, KV.shippedPresetOf)(XV);
+         text: li,
+         canReconnect: Ii = !1
+       } = ei.d[Wi], vi = ii === ei.d.outdatedVersion.code || ii === ei.d.loadRecaptchaError.code;
```

#### 8. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L51-L60` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L183-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L183-L188) · [Before (L51-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L51-L60)

```diff
-         status: "active",
-         pack: {
-           name: jV,
-           variants: LV.variants,
-           keepCircleShadows: !0 === RV,
-           ...eV && {
-             preset: eV,
-             presetCopy: XV
-           }
-         }
+         code: ii,
+         name: Wi,
+         reason: "" !== li ? li : null !== Ui && void 0 !== Ui ? Ui : ii === ei.d.gameOrPluginKick.code ? Gi : `Code: ${ii}`,
+         canReconnect: Ii,
+         automaticallyReconnect: (0, Ri.r)(ii),
+         requiresRefresh: vi
```

#### 9. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L64` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L192) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L64)

```diff
-   10405: (VV, GV, FV) => {
+   41884: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L66-L68` → after: `L194-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L194-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L194-L199) · [Before (L66-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L66-L68)

```diff
-       b: () => dV,
-       e: () => LV,
-       h: () => XV
+       d: () => ei,
+       f: () => vi,
+       h: () => mi,
+       i: () => Ri,
+       l: () => li,
+       m: () => Ii
```

#### 11. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L70-L76` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L201-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L201-L210) · [Before (L70-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L70-L76)

```diff
-     var kV = FV(5868),
-       iV = FV(10409),
-       lV = FV(10411),
-       fV = FV(10393),
-       KV = FV(817);
-     const yV = 100,
-       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     class ei extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function Ri(ii) {
+       return ii instanceof RangeError && /call stack/i.test(ii.message) || ii instanceof Error && "InternalError" === ii.name && /recursion/i.test(ii.message)
+     }
+     const Wi = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
```

#### 12. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L80-L89` → after: `L214-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L214-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L214-L273) · [Before (L80-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L80-L89)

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
+       return ii instanceof WebAssembly.RuntimeError || ii instanceof ei || Ri(ii) && Wi.test(null !== (ui = ii.stack) && void 0 !== ui ? ui : "")
+     }
+ 
+     function li(ii, ui) {
+       if (mi(ii)) throw ii;
+       console.error(ui, ii)
+     }
+ 
+     function Gi(ii, ui, Ui, Ri, Wi) {
+       if (ui % Ri !== 0 || ui + Ui > ii.byteLength) throw new ei(`${Wi}: ${Ui} bytes at ${ui}, ${Ri}-aligned, outside ${ii.byteLength} bytes of memory`)
+     }
+ 
+     function Ii(ii, ui, Ui, ei, Ri) {
+       return 0 === Ui ? null : (Gi(ui, Ui, ei * ii.BYTES_PER_ELEMENT, ii.BYTES_PER_ELEMENT, Ri), new ii(ui, Ui, ei))
+     }
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L93-L95` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L277-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L277-L286) · [Before (L93-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L93-L95)

```diff
-     function XV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
+     function vi() {
+       if (null === mi) {
+         const ii = Wi();
+         mi = ii, ii.then((ui => {
+           mi === ii && (li = ui)
+         }), (() => {
+           mi === ii && (mi = null)
+         }))
+       }
+       return mi
```

#### 14. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L97-L115` → after: `L288-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L288-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L288-L321) · [Before (L97-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L97-L115)

```diff
-     async function MV(VV, GV, FV, iV) {
-       if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
-       const lV = await
-       function(VV) {
-         return (0, KV.b)(VV, "validate the shader pack")
-       }(iV);
-       if (!lV) return null;
-       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
-       const fV = await async function(VV) {
-         try {
-           return await VV.requestDevice()
-         } catch (GV) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", GV), null
-         }
-       }(lV);
-       if (!fV) return null;
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Si() {
+       vi().catch((() => {}))
+     }
+ 
+     function Pi() {
+       Gi.resolve()
+     }
+ 
+     function Di(ii, ui, Ui, ei) {
+       if (null === ii) return {
+         errorKind: ui,
+         fingerprint: Ri,
+         dedupe: `${ui}|${ei}`
+       };
+       const {
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L118-L139` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L324-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L324-L326) · [Before (L118-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L118-L139)

```diff
-         const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
-           GV.pushErrorScope("validation");
-           const kV = GV.createShaderModule({
-               code: FV.code
-             }),
-             iV = GV.popErrorScope(),
-             {
-               messages: lV
-             } = await kV.getCompilationInfo(),
-             fV = lV.filter((VV => "error" === VV.type)).map((GV => VV.mapValidationMessage(FV, GV))),
-             KV = await iV;
-           KV && 0 === fV.length && fV.push({
-             file: null,
-             line: 0,
-             message: KV.message,
-             variants: [FV.key]
- ... (6 more removed lines; see GitHub link above)
+         return Di(await Promise.race([vi(), Wi, Gi.promise]), ii, ui, Ui)
+       } catch {
+         return Di(null, ii, ui, Ui)
```

#### 16. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L141` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L328) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L141)

```diff
-         fV.destroy()
+         clearTimeout(Ri)
```

#### 17. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L144` → after: `L331-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L331-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L331-L500) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L144)

```diff
-     async function LV(VV, GV) {
+   },
+   41858: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       BUILT_IN_ANIMATIONS_SITE: () => Yu,
+       CAMERA_DIRECTOR_SITE: () => qu,
+       CORE_ERRORS_SITE: () => Gu,
+       EVENT_OVERFLOW_SITE: () => zu,
+       FIRST_VIEW_SITE: () => Ou,
+       GraphicsLostError: () => nU,
+       HIDDEN_KILL_RETRY_WORDS: () => je,
+       HIDDEN_RESTORE_FALLBACK_WORDS: () => ke,
+       JOIN_SITE: () => vu,
+       LEAVE_SITE: () => Su,
+       MAIN_THREAD_SITE: () => tu,
+       MODEL_FEED_SITE: () => Pu,
+       MODEL_POOL_SITE: () => Du,
+ ... (154 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L146-L153` → after: `L502-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L502-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L502-L898) · [Before (L146-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L146-L153)

```diff
-       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
-       if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
-       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
-       if (!IV) return VV;
-       const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
-         XV = {
-           ...VV,
-           validation: dV ? IV : {
+       if (ii !== ti.Z.CameraCmdBad) return;
+       const Ri = 65535 & ui,
+         Wi = ui >>> 16;
+       return {
+         lastErrorDetail: `${null!==(Ui=Fi.get(Ri))&&void 0!==Ui?Ui:`cmd_${Ri}`}:${null!==(ei=xi.get(Wi))&&void 0!==ei?ei:`kind_${Wi}`}`
+       }
+     }
+     var Ai = Ui(41921),
+       Mi = Ui(41929),
+       bi = Ui(41840),
+       Ji = Ui(3390),
+       wi = Ui(3395),
+       Bi = Ui(41962),
+       Li = Ui(41903),
+       Ci = Ui(41984),
+       iu = Ui(41995),
+ ... (381 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L155` → after: `L900-L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L900-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L900-L1043) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L155)

```diff
-             fromRecheck: !0
+             ...ji
+           };
+         if ((0, Ti.y)(Si, Pi) && (0, vi.g)(), (0, Ti.v)(Si, Pi)) {
+           const ii = (0, Ti.Q)(Si, Pi, Ti.c);
+           null !== ii && (0, vi.d)(ii);
+           const ui = (0, Ti.Q)(Si, Pi, Ti.f);
+           null !== ui && (0, vi.f)(ui), SU((() => {
+             console.info(`${lu} coreError ${Xi}: ${gi} (not sent: a session's underwater twins note, no failure)`, Hi);
+             const ii = (0, Ti.U)(Si, Pi);
+             null !== ii && (0, mi.R)({
+               path: ii,
+               atMs: performance.now()
+             })
+           }))
+         } else null !== Qi && (0, Ti.J)(Qi) ? SU((() => {
+           console.warn(`${lu} coreError ${Xi}: ${gi} (not sent: the session's render warnings of its kind went)`, Hi)
+ ... (128 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L157-L158` → after: `L1045-L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1045-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L1045-L1048) · [Before (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L157-L158)

```diff
-         };
-       return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
+         },
+         error: ii.error,
+         screen: Pi ? HU("graphicsLost") : void 0 !== mi ? HU("memory") : void 0
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L163-L168` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1074-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/206.js#L1074-L1076) · [Before (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/206.js#L163-L168)

```diff
-         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === GV.length,
-         errors: GV.slice(0, yV),
-         moreErrors: Math.max(0, GV.length - yV),
-         offInStrict: FV.offInStrict,
-         warnings: FV.warnings
+         text: ui && "noContext" === ii ? (0, uu.q)(ii, Ui) : ei,
+         reload: "general:tryAgain" === ei.confirm,
+         stillBlocked: Ri
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/207.js#L4-L245) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   10411: (VV, GV, FV) => {
+   10636: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ki,
+       e: () => ji,
+       f: () => qi,
+       h: () => Ti
+     });
+     var ei = Ui(6185);
+     const Ri = 8,
+       Wi = 3,
+       mi = 1,
+       li = 2,
+       Gi = 4,
+       Ii = 8,
+       vi = 16,
+       Si = 32,
+ ... (226 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L6-L22` → after: `L247-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L247-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/207.js#L247-L278) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/207.js#L6-L22)

```diff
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
-       storedShaderPackFiles: () => jV,
-       switchShaderPack: () => YV,
- ... (1 more removed lines; see GitHub link above)
+       SHADER_PACK_BUILT_IN_PRESETS: () => Ri.b,
+       SHADER_PACK_INPUTS_BINDING: () => mi.b,
+       SHADER_PACK_INPUTS_GROUP: () => mi.d,
+       SHADER_PACK_INPUTS_SIZE: () => mi.e,
+       SHADER_PACK_INPUTS_VAR: () => mi.h,
+       SHADER_PACK_MODES: () => mi.l,
+       SHADER_PACK_NOISE_BINDINGS: () => mi.o,
+       SHADER_PACK_NOISE_SIZE: () => mi.s,
+       SHADER_PACK_PROGRAMS: () => ei.e,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => mi.t,
+       SHADER_PACK_SKY_BINDINGS: () => mi.x,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => mi.A,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => mi.E,
+       SHADER_PACK_TEXTURES_BINDING: () => mi.F,
+       SKY_ACCESSOR: () => ei.h,
+       SKY_DEFAULT_ACCESSOR: () => ei.k,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L24-L178` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/207.js#L280-L283) · [Before (L24-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/207.js#L24-L178)

```diff
-     var kV = FV(8124),
-       iV = FV(8120),
-       lV = FV(36),
-       fV = FV(5868),
-       KV = FV(1114),
-       yV = FV(5822),
-       IV = FV(10419),
-       dV = FV(10393);
-     const XV = "shaderPackOwn";
-     let MV = null;
- 
-     function LV(VV, GV, FV) {
-       return {
-         manifest: VV.manifest,
-         files: (0, kV.v)(VV.files),
-         validation: GV,
- ... (139 more removed lines; see GitHub link above)
+     var ei = Ui(6185),
+       Ri = Ui(6183),
+       Wi = Ui(10636),
+       mi = Ui(41954)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L374` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L4-L8) · [Before (L4-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L4-L374)

```diff
-   13017: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => KV
-     });
-     var kV = FV(21),
-       iV = FV(1565),
-       lV = FV(10440),
-       fV = FV(1444);
- 
-     function KV(VV) {
-       let {
-         note: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, iV.D)(), {
- ... (355 more removed lines; see GitHub link above)
+   54673: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       compilePagePack: () => vi,
+       prefetchCompiler: () => Gi,
+       reconcileHint: () => Ii
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L376-L534` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L10-L14) · [Before (L376-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L376-L534)

```diff
- 
-     function LG(VV) {
-       let {
-         id: GV,
-         slot: FV,
-         icon: kV,
-         label: lV,
-         hidden: fV,
-         className: KV,
-         face: IV
-       } = VV;
-       const dV = (0, iV.useRef)(null);
-       return (0, iV.useLayoutEffect)((() => {
-         IV && dV.current && (0, dG.r)(dV.current, IV)
-       }), [IV]), (0, OV.jsxs)("div", {
-         className: yV()("TouchKeyHit", `TouchSlot${FV}`, KV, {
- ... (143 more removed lines; see GitHub link above)
+     var ei = Ui(10607),
+       Ri = Ui(10652),
+       Wi = Ui(10630),
+       mi = Ui(10641),
+       li = Ui(10646);
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L537-L582` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L17) · [Before (L537-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L537-L582)

```diff
-       return (0, OV.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, OV.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, OV.jsx)("div", {
-             className: "SocialBar",
-             children: (0, OV.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, OV.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, OV.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, OV.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, OV.jsx)("div", {
-                       className: "CondensedSectionValue",
- ... (30 more removed lines; see GitHub link above)
+       (0, ei.loadPageShaderPackCompiler)()
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L584-L647` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L19-L21) · [Before (L584-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L584-L647)

```diff
-     const oG = [{
-       icon: "person-running",
-       labelKey: "hudLayout:previewEffectSpeed",
-       level: 2,
-       leftMs: 45e3
-     }, {
-       icon: "angles-up",
-       labelKey: "hudLayout:previewEffectJump",
-       level: 1,
-       leftMs: 9e4
-     }, {
-       icon: "paw",
-       labelKey: "hudLayout:previewEffectBunnyHop",
-       level: 3,
-       leftMs: null
-     }];
- ... (48 more removed lines; see GitHub link above)
+     async function Ii() {
+       const ii = await (0, ei.loadPageShaderPackCompiler)();
+       await (ii ? (0, Ri.reconcileStoredShaderPackHint)(ii) : (0, Ri.forgetShaderPackActiveHint)())
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L649-L671` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L23-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L23-L27) · [Before (L649-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L649-L671)

```diff
-     var tG = FV(6920),
-       qG = FV(6669);
-     const AG = {
-         J: "JumpKey",
-         C: "CrouchKey"
-       },
-       TG = {
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
-         }
-       },
- ... (7 more removed lines; see GitHub link above)
+     async function vi(ii) {
+       var ui;
+       const Ui = await (0, ei.loadPageShaderPackCompiler)();
+       if (!Ui) return {
+         status: "none"
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L673-L1063` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L29) · [Before (L673-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L673-L1063)

```diff
- 
-     function aG(VV) {
-       let {
-         presence: GV,
-         portraitPhone: FV,
-         hidden: iV,
-         actionButtons: lV,
-         joystickFixed: fV,
-         keysAbove: KV,
-         auraBar: dV,
-         moved: XV,
-         newHud: LV = !1
-       } = VV;
-       const {
-         t: jV
-       } = (0, kV.D)(), {
- ... (375 more removed lines; see GitHub link above)
+       const Gi = await (0, li.withCurrentPreset)(ii, Ui);
```

#### 7. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1065-L1260` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L31-L35) · [Before (L1065-L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1065-L1260)

```diff
-       const IV = () => {
-           yV !== (0 === lV.size) && (yV = 0 === lV.size, null === kV || void 0 === kV || kV(yV))
-         },
-         dV = VV => {
-           const GV = VV.cloneNode(!0);
-           if ("LINK" === GV.tagName) {
-             lV.add(GV);
-             const VV = () => {
-               lV.delete(GV), IV()
-             };
-             GV.addEventListener("load", VV), GV.addEventListener("error", VV), FV && GV.addEventListener("load", FV)
-           }
-           return GV
-         },
-         XV = () => {
-           const kV = function(VV) {
- ... (180 more removed lines; see GitHub link above)
+       const vi = () => Ii ??= Ui.JF((0, Ri.storedShaderPackFiles)(Gi), (0, Wi.shaderPackTextures)()),
+         Si = await (0, mi.g)(Gi, Ui, vi),
+         Pi = (0, Ri.storedPackOutcome)(Si, Ui);
+       if ("none" === Pi.kind || void 0 !== (null === (ui = ii.validation) || void 0 === ui ? void 0 : ui.failedInGame)) return {
+         status: "none"
```

#### 8. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1262-L1326` → after: `L37-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L37-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L37-L49) · [Before (L1262-L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1262-L1326)

```diff
- 
-     function XF(VV) {
-       let {
-         preview: GV,
-         stageRef: FV,
-         ringRef: kV,
-         centreLineRef: lV,
-         snapCentre: fV,
-         ready: KV,
-         measure: yV,
-         k: IV,
-         viewport: dV,
-         boxes: XV,
-         pieces: MV,
-         selected: LV,
-         insets: jV,
- ... (49 more removed lines; see GitHub link above)
+       const Di = vi();
+       if ("blocked" === Pi.kind) return {
+         status: "blocked",
+         messageKey: Pi.messageKey,
+         variants: 0 === Di.errors.length ? Di.variants : null
+       };
+       if (Di.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", Di.errors), {
+         status: "none"
+       };
+       const {
+         name: Zi,
+         keepCircleShadows: Xi
+       } = Si.manifest, Qi = (0, li.shippedPresetOf)(Si);
```

#### 9. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1328-L1464` → after: `L51-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L51-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L51-L58) · [Before (L1328-L1464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1328-L1464)

```diff
-         busy: OV,
-         handlers: {
-           onPointerDown: VV => {
-             var GV;
-             if (!KV || oV.current || !VV.target.closest(".HudPreviewHandle")) return;
-             const kV = FV.current.getBoundingClientRect(),
-               iV = {
-                 x: (VV.clientX - kV.left) / IV,
-                 y: (VV.clientY - kV.top) / IV
-               },
-               lV = (0, NV.C)(iV, MV, GF / IV),
-               fV = null !== LV ? uV.m.get(LV) : void 0,
-               yV = void 0 !== fV && null !== (0, NV.C)(iV, MV.filter((VV => {
-                 let {
-                   id: GV
-                 } = VV;
- ... (121 more removed lines; see GitHub link above)
+         status: "active",
+         pack: {
+           name: Zi,
+           variants: Di.variants,
+           keepCircleShadows: !0 === Xi,
+           ...Qi && {
+             preset: Qi,
+             presetCopy: Si
```

#### 10. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1469-L1484` → after: `L63-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L63-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L63-L76) · [Before (L1469-L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1469-L1484)

```diff
-     var MF = FV(10465),
-       LF = FV(13062),
-       jF = FV(13092),
-       RF = FV(13094),
-       eF = FV(13100);
-     const gF = "<!DOCTYPE html><html><head></head><body></body></html>";
- 
-     function YF(VV) {
-       return VV.map((VV => {
-         let {
-           id: GV,
-           box: FV
-         } = VV;
-         return `${GV}:${FV.left},${FV.top},${FV.right},${FV.bottom}`
-       })).join(";")
-     }
+   },
+   10641: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => vi,
+       g: () => Di,
+       i: () => Si
+     });
+     var ei = Ui(6174),
+       Ri = Ui(10646),
+       Wi = Ui(10652),
+       mi = Ui(10630),
+       li = Ui(792);
+     const Gi = 100,
+       Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 11. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1487-L1520` → after: `L79-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L79-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L79-L89) · [Before (L1487-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1487-L1520)

```diff
-       const GV = [],
-         FV = GV => (0, cV.M)(GV) && !VV.documentElement.classList.contains((0, fG.L)(GV));
-       for (const KV of VV.querySelectorAll(`[${uV.f}]`)) {
-         if (KV.matches(".TouchInventoryKey.Hidden")) continue;
-         const VV = FV(KV.getAttribute(uV.f)) ? KV.querySelector(".ScaleOnHover") : null,
-           kV = (null !== VV && void 0 !== VV ? VV : KV).getBoundingClientRect();
-         (kV.width > 0 || kV.height > 0) && GV.push({
-           id: KV.getAttribute(uV.f),
-           box: (0, NV.d)(kV)
-         })
-       }
-       const kV = VV => (0, NV.N)(GV.filter((GV => {
-           let {
-             id: FV
-           } = GV;
-           return VV(FV)
- ... (18 more removed lines; see GitHub link above)
+       var ui;
+       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
+         ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
+       return ei ? {
+         forWarnings: ei,
+         errors: Ui,
+         warnings: []
+       } : {
+         forWarnings: ei,
+         errors: ii.errors,
+         warnings: Ui
```

#### 12. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1525-L1562` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L94-L95) · [Before (L1525-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1525-L1562)

```diff
-       const kV = GV.right - GV.left,
-         iV = GV.bottom - GV.top;
-       return xG(VV, "cluster", (GV => {
-         const lV = FV => {
-             GV(FV);
-             const kV = [...VV.querySelectorAll(`[${uV.f}]:not(.HudPreviewGhost)`)].filter((VV => uV.e.has(VV.getAttribute(uV.f)))).map((VV => (0, NV.d)(VV.getBoundingClientRect()))),
-               iV = (0, NV.N)(kV);
-             return iV ? {
-               w: iV.right - iV.left,
-               h: iV.bottom - iV.top
-             } : null
-           },
-           fV = VV => !VV || VV.w <= kV && VV.h <= iV,
-           KV = lV(1),
-           yV = lV(cV.d);
-         if (!KV || fV(yV)) return cV.d;
- ... (22 more removed lines; see GitHub link above)
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
+       return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
```

#### 13. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1564-L1587` → after: `L97-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L97-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L97-L105) · [Before (L1564-L1587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1564-L1587)

```diff
- 
-     function AF(VV, GV) {
-       let {
-         layout: FV,
-         orientation: kV,
-         viewport: lV,
-         replicaKey: fV,
-         joystickFixed: KV,
-         newHud: yV = !1,
-         busy: IV
-       } = GV;
-       const [dV, XV] = (0, iV.useState)(null), [MV, LV] = (0, iV.useState)({
-         boxes: {},
-         pieces: []
-       }), [jV, RV] = (0, iV.useState)({
-         top: 0,
- ... (8 more removed lines; see GitHub link above)
+     async function Pi(ii, ui, Ui, Ri) {
+       if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
+       const Wi = await
+       function(ii) {
+         return (0, li.d)(ii, "validate the shader pack")
+       }(Ri);
+       if (!Wi) return null;
+       if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
+       const mi = await async function(ii) {
```

#### 14. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1589-L1892` → after: `L107-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L107-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L107-L115) · [Before (L1589-L1892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1589-L1892)

```diff
-           FV.open(), FV.write(gF), FV.close()
-         } catch {
-           const FV = () => {
-             const kV = VV.contentDocument;
-             "about:srcdoc" === (null === kV || void 0 === kV ? void 0 : kV.URL) && "complete" === kV.readyState && (VV.removeEventListener("load", FV), GV(kV))
-           };
-           return VV.addEventListener("load", FV), VV.srcdoc = gF, () => {
-             VV.removeEventListener("load", FV)
-           }
-         }
-         return GV(FV), () => {}
-       }(VV.current, XV)), [VV]);
-       const AV = (0, iV.useCallback)((() => {
-           dV && ((0, lG.v)(dV), function(VV) {
-             const GV = VV.querySelector(`.${qG.m}`),
-               FV = GV ? `${GV.offsetHeight}px` : "",
- ... (288 more removed lines; see GitHub link above)
+           return await ii.requestDevice()
+         } catch (ui) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
+         }
+       }(Wi);
+       if (!mi) return null;
+       let Gi = !1;
+       mi.lost.then((() => {
+         Gi = !0
```

#### 15. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L1894-L2279` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L117-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L117-L121) · [Before (L1894-L2279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L1894-L2279)

```diff
-       const CG = (0, iV.useRef)({
-           layout: null,
-           input: "",
-           caps: {}
-         }),
-         UG = [YF(SV), oV.width, oV.height, PV.top, PV.right, PV.bottom, PV.left, nV, ZV].join("|");
-       (0, iV.useEffect)((() => {
-         const VV = pG ? pG.split(",") : [],
-           GV = () => {
-             var GV;
-             null === (GV = DG.current) || void 0 === GV || GV.call(DG, vV, VV, CG.current.caps)
-           };
-         let FV;
-         const kV = () => {
-           const VV = MG.current;
-           if (!WV || VV === CG.current.layout && UG === CG.current.input) return !1;
- ... (370 more removed lines; see GitHub link above)
+       try {
+         const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
+           ui.pushErrorScope("validation");
+           const ei = ui.createShaderModule({
+               code: Ui.code
```

#### 16. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2281-L2409` → after: `L123-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L123-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L123-L142) · [Before (L2281-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L2281-L2409)

```diff
-             children: [(0, OV.jsxs)("div", {
-               className: "HudElementRowHead",
-               children: [(0, OV.jsx)("button", {
-                 type: "button",
-                 className: "HudElementRowName",
-                 "aria-expanded": oV,
-                 onClick: () => {
-                   KV(FV.id)
-                 },
-                 children: (0, OV.jsxs)("span", {
-                   className: "HudElementRowLabel",
-                   children: [(0, uV.v)(FV.id, MV, GV, LV), 1 !== kV[2] && !oV && (0, OV.jsxs)(OV.Fragment, {
-                     children: [" ", (0, OV.jsx)("span", {
-                       className: "HudElementRowSize",
-                       children: rF(kV[2])
-                     })]
- ... (113 more removed lines; see GitHub link above)
+             Ri = ui.popErrorScope(),
+             {
+               messages: Wi
+             } = await ei.getCompilationInfo(),
+             mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
+             li = await Ri;
+           li && 0 === mi.length && mi.push({
+             file: null,
+             line: 0,
+             message: li.message,
+             variants: [Ui.key]
+           });
+           return mi
+         }(ii, mi, ui))));
+         return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
+       } catch (Ii) {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2411-L2505` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L144-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L144-L150) · [Before (L2411-L2505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L2411-L2505)

```diff
-     const NF = 50;
-     const zF = {
-       cluster: "hudLayout:clusterNote",
-       inventory: "hudLayout:inventoryNote",
-       menu: "hudLayout:menuNote",
-       menuRow: "hudLayout:menuNote",
-       sprint: "hudLayout:sprintNote",
-       effects: "hudLayout:effectsNote",
-       zoom: "hudLayout:zoomNote",
-       drop: "hudLayout:dropNote"
-     };
- 
-     function bF(VV) {
-       let {
-         onClose: GV
-       } = VV;
- ... (79 more removed lines; see GitHub link above)
+     async function Di(ii, ui) {
+       var Ui, ei;
+       let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
+       if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
+       const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
+       if (!Ii) return ii;
+       const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
```

#### 18. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2507-L2577` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L152-L155) · [Before (L2507-L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L2507-L2577)

```diff
-           present: bV,
-           actionButtons: JV,
-           keyNames: EV,
-           scaleCaps: qV,
-           elements: IV.hudElements,
-           selected: MV,
-           onSelect: gV,
-           rowIconsOpen: RV,
-           onRowIconsOpen: eV,
-           newHud: yV,
-           onScalePreview: (VV, GV) => {
-             var FV;
-             null === (FV = DV.current) || void 0 === FV || FV.setScale(VV, GV)
-           },
-           onScale: (VV, GV) => {
-             sV(VV, {
- ... (55 more removed lines; see GitHub link above)
+           ...ii,
+           validation: vi ? Ii : {
+             ...Ii,
+             fromRecheck: !0
```

#### 19. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2580-L2723` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L158) · [Before (L2580-L2723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L2580-L2723)

```diff
-       return (0, OV.jsxs)(BF, {
-         layout: lV,
-         orientation: KV,
-         selected: MV,
-         onSelect: gV,
-         onMove: function(VV, GV, FV) {
-           arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? ZV.amend((() => sV(VV, {
-             dx: GV,
-             dy: FV
-           }))) : (sV(VV, {
-             dx: GV,
-             dy: FV
-           }), (0, AV.reportAnalyticsClick)({
-             id: "hud_layout.edit",
-             value: `move:${VV}`
-           }))
- ... (128 more removed lines; see GitHub link above)
+       return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
```

#### 20. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L2726-L3010` → after: `L161-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/208.js#L161-L168) · [Before (L2726-L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/208.js#L2726-L3010)

```diff
-     function QF() {
-       const {
-         t: VV
-       } = (0, kV.D)(), [GV, FV] = (0, iV.useState)(!1), lV = (0, iV.useCallback)((() => {
-         FV(!1)
-       }), []);
-       return (0, OV.jsxs)(OV.Fragment, {
-         children: [(0, OV.jsx)(CV.e, {
-           icon: "arrows-up-down-left-right",
-           title: VV("hudLayout:title"),
-           sub: VV("hudLayout:entrySub"),
-           onClick: () => {
-             FV(!0)
-           }
-         }), GV && (0, OV.jsx)(bF, {
-           onClose: lV
- ... (269 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       return {
+         headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
+         ok: 0 === ui.length,
+         errors: ui.slice(0, Gi),
+         moreErrors: Math.max(0, ui.length - Gi),
+         offInStrict: Ui.offInStrict,
+         warnings: Ui.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209, 292];
+ export const ids = [209];
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4-L8` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L4-L22) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L4-L8)

```diff
-   41930: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => eV,
-       g: () => LV,
-       i: () => RV
+   10652: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       forgetOwnShaderPack: () => Oi,
+       forgetShaderPackActiveHint: () => fi,
+       isOtherApiVersion: () => ni,
+       isShaderPackActive: () => ki,
+       loadOwnShaderPack: () => si,
+       pageShaderPackValidationVersion: () => Vi,
+       reconcileStoredShaderPackHint: () => Ei,
+       removeShaderPack: () => gi,
+       removeShaderPackIf: () => ri,
+       replaceShaderPack: () => ti,
+       restoreOwnShaderPack: () => di,
+       saveShaderPack: () => zi,
+       shaderPackNeedsCheck: () => Hi,
+       storedPackOutcome: () => ji,
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L10-L18` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L24-L33) · [Before (L10-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L10-L18)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(4497),
-       fV = FV(41940),
-       KV = FV(41970),
-       yV = FV(1565),
-       IV = FV(41933),
-       dV = FV(41961),
-       XV = FV(1444);
+     var ei = Ui(8383),
+       Ri = Ui(8378),
+       Wi = Ui(45),
+       mi = Ui(6174),
+       li = Ui(1085),
+       Gi = Ui(6131),
+       Ii = Ui(10660),
+       vi = Ui(10630);
+     const Si = "shaderPackOwn";
+     let Pi = null;
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L20-L39` → after: `L35-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L35-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L35-L43) · [Before (L20-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L20-L39)

```diff
-     function MV(VV) {
-       let {
-         achievementKey: GV,
-         unlockedAt: FV
-       } = VV;
-       const {
-         t: kV,
-         selectedLanguage: iV
-       } = (0, yV.D)(), KV = (0, lV.n)(GV), MV = fV.e.getDefinition(GV);
-       if (!KV || !MV) return null;
-       const LV = null === FV ? MV.title : `${MV.title}\n${kV("achievements:unlockedOn",{date:(0,dV.e)(iV.code,FV)})}`;
-       return (0, XV.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: LV,
-         children: (0, XV.jsx)(IV.d, {
-           scope: KV.scope,
- ... (4 more removed lines; see GitHub link above)
+     function Di(ii, ui, Ui) {
+       return {
+         manifest: ii.manifest,
+         files: (0, ei.z)(ii.files),
+         validation: ui,
+         ...Ui && {
+           listing: Ui
+         }
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L43-L68` → after: `L47-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L47-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L47-L70) · [Before (L43-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L43-L68)

```diff
-       var GV;
-       let {
-         unlock: FV,
-         onPick: kV
-       } = VV;
-       const {
-         t: iV
-       } = (0, yV.D)(), lV = null === FV.achKey ? null : fV.e.getDefinition(FV.achKey);
-       if (null !== FV.achKey && !lV) return null;
-       const KV = null !== FV.achKey ? (0, XV.jsx)(MV, {
-         achievementKey: FV.achKey,
-         unlockedAt: FV.achUnlockedAt
-       }) : (0, XV.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: iV("achievements:secretTitle"),
-         children: (0, XV.jsx)(jV, {
- ... (10 more removed lines; see GitHub link above)
+       return Object.keys(ii.files).map((ui => ({
+         path: ui,
+         source: ii.files[ui]
+       })))
+     }
+     let Xi = Promise.resolve();
+ 
+     function Qi(ii) {
+       const ui = Xi.then(ii);
+       return Xi = ui.catch((() => {})), ui
+     }
+ 
+     function zi(ii, ui) {
+       return Qi((async () => {
+         const Ui = await Ti(ii, ui);
+         return Ui && void 0 === ii.preset && await Wi.g.removeItem(Si), Ui
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L72-L80` → after: `L74-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L74-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L74-L103) · [Before (L72-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L72-L80)

```diff
-       let {
-         scope: GV
-       } = VV;
-       return (0, XV.jsx)(IV.d, {
-         scope: GV,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+       return Qi((async () => {
+         var ui;
+         const Ui = null !== (ui = await Wi.g.getItem(Si)) && void 0 !== ui ? ui : null;
+         return null !== Ui && await Ti(Ui, ii) ? (await Wi.g.removeItem(Si), Ui) : null
+       }))
+     }
+     async function si() {
+       var ii;
+       return null !== (ii = await Wi.g.getItem(Si)) && void 0 !== ii ? ii : null
+     }
+ 
+     function Oi() {
+       return Qi((async () => {
+         await Wi.g.removeItem(Si)
+       }))
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L84` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L107-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L107-L110) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L84)

```diff
-       return fV.e.getKnownKeys(VV)
+       return Qi((async () => {
+         const ui = await (0, Ii.g)(!0);
+         return !(null === ui || !ii(ui)) && (await qi(), !0)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L87-L412` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L113-L114) · [Before (L87-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L87-L412)

```diff
-     function eV(VV) {
-       let {
-         showcase: GV,
-         compact: FV = !1,
-         showsEmptySlots: kV = !1,
-         onPick: lV
-       } = VV;
-       const yV = RV(GV);
-       return (0, XV.jsx)("div", {
-         className: iV()("AchievementShowcaseBanner", {
-           Compact: FV
-         }),
-         children: Array.from({
-           length: kV ? KV.i : yV.length
-         }, ((VV, GV) => {
-           const kV = GV < yV.length ? yV[GV] : null,
- ... (310 more removed lines; see GitHub link above)
+     function ki(ii, ui) {
+       return "active" === ji(ii, ui).kind
```

#### 9. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L417-L435` → after: `L119-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L119-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L119-L146) · [Before (L417-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L417-L435)

```diff
-       return GV || (null !== (FV = VV.achXp) && void 0 !== FV ? FV : 0) > 0 || fV(VV)
-     }
- 
-     function yV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kV.e;
-       const fV = [],
-         KV = [];
-       let yV = 0;
-       for (const kV of VV) {
-         const VV = FV.getDefinition(kV);
-         VV && FV.givesClaimAt(kV, GV) && (FV.isClaimableIn(kV, []) ? (fV.push(kV), yV += (0, iV.Q)(VV)) : KV.push((0, lV.n)(kV).scope))
-       }
-       if (0 === fV.length && 0 === KV.length) return null;
-       const IV = new Set(KV);
-       return {
-         keys: fV,
- ... (3 more removed lines; see GitHub link above)
+       if (null === ii) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, mi.k)(ii)) return {
+         kind: "active"
+       };
+       if (ni(ii)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.ok) && (ii.validation.failedInGame || !ii.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === ui) return {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L440-L445` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L151) · [Before (L440-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L440-L445)

```diff
-       return VV.achSets.filter((VV => VV.achScope !== iV.V && VV.achUnlocked > 0)).sort(((VV, GV) => GV.achUnlocked - VV.achUnlocked || GV.achUnlocked / GV.achTotal - VV.achUnlocked / VV.achTotal))
-     }
-     const dV = 4;
- 
-     function XV(VV) {
-       return VV > dV + 1 ? dV : VV
+       return !(0, Ri.i)(ii.manifest.apiVersion)
```

#### 11. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L449` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L155) · [Before (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L449)

```diff
-       return VV.achRecent.filter((GV => null === GV.achKey || !VV.achShowcase.includes(GV.achKey)))
+       return Pi ??= ii.Py((0, vi.shaderPackTextures)()), Pi
```

#### 12. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L471-L600` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L158-L160) · [Before (L471-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L471-L600)

```diff
-     function gV(VV) {
-       let {
-         tabs: GV,
-         value: FV,
-         onChange: kV,
-         ariaLabel: gV,
-         reselectable: YV,
-         rowRef: wV,
-         swipeable: oV = !1,
-         dropdown: OV = !1
-       } = VV;
-       const tV = (0, lV.useRef)(null),
-         qV = null !== wV && void 0 !== wV ? wV : tV,
-         {
-           tabs: AV,
-           body: TV,
- ... (114 more removed lines; see GitHub link above)
+     function Hi(ii, ui) {
+       var Ui;
+       return (null === (Ui = ii.validation) || void 0 === Ui ? void 0 : Ui.headerVersion) !== Vi(ui)
```

#### 13. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L604-L609` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L164-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L164-L167) · [Before (L604-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L604-L609)

```diff
-       const GV = (0, kV.useContext)(fV);
-       (0, kV.useLayoutEffect)((() => {
-         if (VV) return GV((VV => VV + 1)), () => {
-           GV((VV => VV - 1))
-         }
-       }), [VV, GV])
+       return Qi((async () => {
+         const ui = await (0, Ii.g)(!0);
+         (null !== ii || null !== ui && null !== (0, mi.n)(ui)) && Ni(ui, ii)
+       }))
```

#### 14. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L746` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L171-L173) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L746)

```diff
-       return (0, lV.isMobile)() && "function" === typeof navigator.vibrate
+       return Qi((async () => {
+         (0, li.j)(null)
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L748-L773` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L175-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/209.js#L175-L178) · [Before (L748-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/209.js#L748-L773)

```diff
-     const yV = new class {
-       constructor(VV) {
-         this.deps = VV, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(VV, GV) {
-         var FV;
-         if (!this.deps.enabled()) return;
-         const kV = fV[VV],
-           iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
-         if (null === iV) return void console.warn("No vibration pattern for", VV);
-         const lV = this.deps.now();
-         lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this … [truncated]
-       }
-     }({
-       vibrate: VV => {
-         navigator.vibrate([...VV])
- ... (10 more removed lines; see GitHub link above)
+ 
+     function Ni(ii, ui) {
+       null !== ii && ki(ii, ui) && !(0, Gi.shaderPackPresetTestStopsForcing)(ii) ? (0, li.j)(null !== (0, mi.n)(ii) ? "builtIn" : "active") : (0, li.j)(null)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/210.js#L4)

```diff
-   10470: (VV, GV, FV) => {
+   13396: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/210.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => iV
+       c: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/210.js#L8)

```diff
-     var kV = FV(3447);
+     var ei = Ui(22),
+       Ri = Ui(1470),
+       Wi = Ui(10690),
+       mi = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L11` → after: `L14-L3860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L14-L3860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/210.js#L14-L3860) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/210.js#L11)

```diff
-       return kV.j.toBuffer(VV)
+       let {
+         note: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Ri.H)(), {
+         clientEscMenuOptions: li
+       } = (0, ei.j)(["clientEscMenuOptions"]);
+       return (0, mi.jsx)(Wi.d, {
+         label: Ui("touchSettings:actionButtons"),
+         checked: li.touchActionButtons,
+         onClick: ii => {
+           ei.c.setClientEscMenuOptions({
+             touchActionButtons: ii
+           })
+         },
+ ... (3831 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L2)

```diff
- export const ids = [211];
+ export const ids = [211, 293];
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L4-L131) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   10496: (VV, GV, FV) => {
+   42026: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Qi,
+       f: () => Di,
+       i: () => Xi
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(4724),
+       mi = Ui(42039),
+       li = Ui(42062),
+       Gi = Ui(1470),
+       Ii = Ui(42034),
+       vi = Ui(42056),
+       Si = Ui(1366);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L13` → after: `L133-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L133-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L133-L456) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L6-L13)

```diff
-       BloxdDiscordSDK: () => eV,
-       DiscordLoginCancelledError: () => RV,
-       discordPopupTimeoutMs: () => jV
-     });
-     var kV = FV(453),
-       iV = FV(790),
-       lV = FV(1475),
-       fV = FV(1493),
+       PlayerProfileAchievements: () => ri,
+       default: () => gi
+     });
+     Ui(42023);
+     var ei = Ui(80),
+       Ri = Ui(41650),
+       Wi = Ui(1470),
+       mi = Ui(44448),
+       li = Ui(44454),
+       Gi = Ui(44463),
+       Ii = Ui(1803),
+       vi = Ui(44376),
+       Si = Ui(44484),
+       Pi = Ui(1590),
+       Di = Ui(42068),
+       Zi = Ui(1366);
+ ... (308 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L15-L24` → after: `L458-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L458-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L458-L741) · [Before (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L15-L24)

```diff
-       yV = FV(1572),
-       IV = FV(36),
-       dV = FV(472),
-       XV = FV(2546),
-       MV = FV(1863),
-       LV = FV(1578);
-     const jV = 6e5;
-     class RV extends Error {
-       constructor() {
-         super(...arguments), this.name = lV.discordLoginCancelledErrorName
+       Wi = Ui(80),
+       mi = Ui(96),
+       li = Ui(39107),
+       Gi = Ui(39089),
+       Ii = Ui(10719),
+       vi = Ui(5583),
+       Si = Ui(5328),
+       Pi = Ui(1390),
+       Di = Ui(39110),
+       Zi = Ui(1148),
+       Xi = Ui(5591),
+       Qi = Ui(1366);
+ 
+     function zi(ii) {
+       let {
+         tabs: ui,
+ ... (268 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L26-L37` → after: `L743-L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L743-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L743-L750) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L26-L37)

```diff
-     }
-     class eV {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const VV = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (GV => {
-           var FV;
-           if (GV.origin !== VV || "oauth_authentication_discord" !== (null === (FV = GV.data) || void 0 === FV ? void 0 : FV.type)) return;
-           if ("string" !== typeof GV.data.code || !GV.data.code) return void this.failPopup(new RV("Discord authentication was cancelled on Discord"));
-           const kV = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === kV || void 0 === kV || kV(GV.data.code)
-         }))
+     };
+ 
+     function li() {
+       return (0, Wi.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const Gi = new class {
+       constructor(ii) {
+         this.deps = ii, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L39-L40` → after: `L752-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L752-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L752-L759) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       play(ii, ui) {
+         var Ui;
+         if (!this.deps.enabled()) return;
+         const ei = mi[ii],
+           Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
+         if (null === Ri) return void console.warn("No vibration pattern for", ii);
+         const Wi = this.deps.now();
+         Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L42-L145` → after: `L761-L773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L761-L773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/211.js#L761-L773) · [Before (L42-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/211.js#L42-L145)

```diff
-       failPopup(VV) {
-         var GV;
-         const FV = this.popupWindowPromiseReject;
-         null === (GV = this.popupWindow) || void 0 === GV || GV.close(), this.resetPopupState(), null === FV || void 0 === FV || FV(VV)
-       }
-       openDiscordOAuthWindow() {
-         const VV = LV.d.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${VV}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((VV, GV) => {
-           MV.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
- ... (88 more removed lines; see GitHub link above)
+     }({
+       vibrate: ii => {
+         navigator.vibrate([...ii])
+       },
+       now: () => performance.now(),
+       enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
+     })
+   },
+   39455: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+     const ei = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   10505: (VV, GV, FV) => {
+   10727: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/212.js#L6-L7)

```diff
-       d: () => fV,
-       e: () => KV
+       encodeBinaryMessageWithMetricsCookies: () => Ri
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L9-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L8) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/212.js#L9-L11)

```diff
-     var kV = FV(116);
-     const iV = "AW-16469618203",
-       lV = !(0, kV.isMobileApp)();
+     var ei = Ui(3465);
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L13-L180` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/212.js#L10-L11) · [Before (L13-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/212.js#L13-L180)

```diff
-     function fV() {
-       lV && window.gtag("config", iV)
-     }
- 
-     function KV() {
-       lV && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10501: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       BloxdFirebaseSdk: () => LV
-     });
-     var kV = FV(1227),
-       iV = FV(5778),
- ... (152 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       return ei.h.toBuffer(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L4)

```diff
-   10512: (VV, GV, FV) => {
+   10755: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => qV
+       BloxdDiscordSDK: () => Qi,
+       DiscordLoginCancelledError: () => Xi,
+       discordPopupTimeoutMs: () => Zi
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L8-L89` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L10-L24) · [Before (L8-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L8-L89)

```diff
-     var kV = FV(10517),
-       iV = FV(790),
-       lV = FV(472),
-       fV = FV(2423),
-       KV = FV(1837),
-       yV = FV(21),
-       IV = FV(1578),
-       dV = FV(146),
-       XV = FV(1565),
-       MV = FV(1623),
-       LV = FV(3122);
-     const jV = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (66 more removed lines; see GitHub link above)
+     var ei = Ui(433),
+       Ri = Ui(771),
+       Wi = Ui(1399),
+       mi = Ui(1407),
+       li = Ui.n(mi),
+       Gi = Ui(1478),
+       Ii = Ui(45),
+       vi = Ui(458),
+       Si = Ui(2503),
+       Pi = Ui(1803),
+       Di = Ui(1482);
+     const Zi = 6e5;
+     class Xi extends Error {
+       constructor() {
+         super(...arguments), this.name = Wi.discordLoginCancelledErrorName
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L94-L95` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L28-L37) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L94-L95)

```diff
-       constructor(VV, GV, FV) {
-         this.fetchCount = VV, this.subscribeToCount = GV, this.onChange = FV, this.count = null
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const ii = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (ui => {
+           var Ui;
+           if (ui.origin !== ii || "oauth_authentication_discord" !== (null === (Ui = ui.data) || void 0 === Ui ? void 0 : Ui.type)) return;
+           if ("string" !== typeof ui.data.code || !ui.data.code) return void this.failPopup(new Xi("Discord authentication was cancelled on Discord"));
+           const ei = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === ei || void 0 === ei || ei(ui.data.code)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L97-L101` → after: `L39-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L39-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L39-L67) · [Before (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L97-L101)

```diff
-       async start() {
-         this.subscribeToCount((VV => {
-           this.set(VV)
-         })).catch((VV => {
-           console.error("Failed to follow the Discord Activity's participants:", VV)
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(ii) {
+         var ui;
+         const Ui = this.popupWindowPromiseReject;
+         null === (ui = this.popupWindow) || void 0 === ui || ui.close(), this.resetPopupState(), null === Ui || void 0 === Ui || Ui(ii)
+       }
+       openDiscordOAuthWindow() {
+         const ii = Di.c.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ii}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((ii, ui) => {
+           Pi.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L104-L105` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L114-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L114-L128) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L104-L105)

```diff
-           const VV = await this.fetchCount();
-           null === this.count && (this.count = VV)
+           const ei = await li()((async () => {
+             try {
+               return await (0, Wi.postJsonWithMetricsCookiesAndJsonResponse)(`${Gi.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: ui
+               }, {
+                 retries: 0
+               }, ii.getMetricsCookies())
+             } catch (Ui) {
+               if (zi(Ui)) throw new(li().AbortError)(Ui);
+               (0, Si.f)(Ui)
+             }
+           }), {
+             retries: 3
+           });
+           Ui = ei.accessToken, Ii.c.setItem(this.bloxdDiscordRefreshTokenKey, ei.refreshToken)
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L107` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L130-L135) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", VV)
+           if (zi(ei)) return Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, Si.c)(ei)) throw ei;
+           return console.error("Failed to refresh Discord access token:", ei), null
+         }
+         return {
+           accessToken: Ui
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L110-L114` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L138-L139) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L110-L114)

```diff
-       getCount() {
-         return this.count
-       }
-       set(VV) {
-         VV !== this.count && (this.count = VV, this.onChange())
+       signOut() {
+         this.failPopup(new Xi("Signed out of Discord during login")), Ii.c.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L117-L389` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/213.js#L142-L144) · [Before (L117-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/213.js#L117-L389)

```diff
-     var wV = FV(2551);
-     class oV {
-       constructor(VV) {
-         this.discordSdk = VV
-       }
-       async getSkus() {
-         const {
-           skus: VV
-         } = await (0, wV.h)("getSkus", this.discordSdk.commands.getSkus()), GV = MV.f.get().getCurrentLanguageCode();
-         return VV.map((VV => {
-           let {
-             id: FV,
-             price: iV
-           } = VV;
-           return {
-             id: FV,
- ... (257 more removed lines; see GitHub link above)
+ 
+     function zi(ii) {
+       return ii instanceof ei.d && 435 === ii.httpCode && !(0, Si.c)(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   10517: (VV, GV, FV) => {
+   10770: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L7-L4190` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L7) · [Before (L7-L4190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L7-L4190)

```diff
-       c: () => hF,
-       g: () => wf,
-       k: () => NF
-     });
-     var kV = {};
-     FV.r(kV), FV.d(kV, {
-       e: () => rk,
-       j: () => vk,
-       i: () => Wk,
-       k: () => pk,
-       o: () => ck,
-       q: () => di,
-       t: () => Dk,
-       s: () => Ck,
-       u: () => Li,
-       v: () => ii,
- ... (4168 more removed lines; see GitHub link above)
+       f: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4193-L4201` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L13-L14) · [Before (L4193-L4201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L4193-L4201)

```diff
-     function Vk(VV) {
-       return pF((GV => {
-         var FV;
-         const [kV] = null !== (FV = Object.entries(VV).find((VV => {
-           let [, FV] = VV;
-           return FV === GV
-         }))) && void 0 !== FV ? FV : [];
-         return null != GV && void 0 === kV ? VV.UNHANDLED : GV
-       }), NG().or(zG()))
+     function mi() {
+       Wi && window.gtag("config", Ri)
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4204-L4209` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L17-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L17-L20) · [Before (L4204-L4209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L4204-L4209)

```diff
-     function Gk(VV) {
-       const GV = nG().transform((GV => {
-         const FV = VV.safeParse(GV);
-         return FV.success ? FV.data : VV._def.defaultValue()
-       }));
-       return GV.overlayType = VV, GV
+     function li() {
+       Wi && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Ri}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4211-L4945` → after: `L22-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L22-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L22-L33) · [Before (L4211-L4945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L4211-L4945)

```diff
-     const Fk = CF.object({
-         image_url: CF.string()
-       }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
-       kk = CF.object({
-         mediaUrl: CF.string().max(1024)
-       }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
-       ik = CF.object({
-         access_token: CF.union([CF.string(), CF.null()]).optional()
-       }).describe('Request for "AUTHENTICATE" Command'),
-       lk = CF.object({
-         access_token: CF.string(),
-         user: CF.object({
-           username: CF.string(),
-           discriminator: CF.string(),
-           id: CF.string(),
-           avatar: CF.union([CF.string(), CF.null()]).optional(),
- ... (719 more removed lines; see GitHub link above)
+   },
+   10764: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       BloxdFirebaseSdk: () => Di
+     });
+     var ei = Ui(1182),
+       Ri = Ui(6083),
+       Wi = Ui(10770),
+       mi = Ui(135),
+       li = Ui(121),
+       Gi = Ui(2319),
+       Ii = Ui(2833);
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4947-L5404` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L35-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L35-L40) · [Before (L4947-L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L4947-L5404)

```diff
-       [Ri.READY]: {
-         payload: ei.extend({
-           evt: oF(Ri.READY),
-           data: IF({
-             v: zG(),
-             config: IF({
-               cdn_host: NG().optional(),
-               api_endpoint: NG(),
-               environment: NG()
-             }),
-             user: IF({
-               id: NG(),
-               username: NG(),
-               discriminator: NG(),
-               avatar: NG().optional()
-             }).optional()
- ... (442 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
```

#### 7. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5406-L5431` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L42-L43) · [Before (L5406-L5431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5406-L5431)

```diff
-     let ml;
-     const Dl = new Uint8Array(16);
-     const Cl = [];
-     for (let tf = 0; tf < 256; ++tf) Cl.push((tf + 256).toString(16).slice(1));
- 
-     function Ul(VV, GV, FV) {
-       if (Bl.randomUUID && !GV && !VV) return Bl.randomUUID();
-       const kV = (VV = VV || {}).random ?? VV.rng?.() ?? function() {
-         if (!ml) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           ml = crypto.getRandomValues.bind(crypto)
-         }
-         return ml(Dl)
-       }();
-       if (kV.length < 16) throw new Error("Random bytes length must be >= 16");
-       return kV[6] = 15 & kV[6] | 64, kV[8] = 63 & kV[8] | 128,
- ... (10 more removed lines; see GitHub link above)
+     var Si = Ui(2396),
+       Pi = Ui(2345);
```

#### 8. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5433-L5558` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L45-L48) · [Before (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5433-L5558)

```diff
-       getTransfer(VV) {
-         var GV;
-         switch (VV.cmd) {
-           case pk.SUBSCRIBE:
-           case pk.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (GV = VV.transfer) && void 0 !== GV ? GV : void 0
-         }
-       }
-       constructor(VV, GV) {
-         var FV;
-         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new XV, this.pendingCommands = new Map, this.sendCommand = VV => {
-             var GV;
-             if (null == this.source) throw new Error("Attempting to send message before initialization");
-             const FV = Ul();
- ... (110 more removed lines; see GitHub link above)
+       constructor() {}
+       static async setup() {
+         try {
+           return await Di.setupInternal()
```

#### 9. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5560` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L50) · [Before (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5560)

```diff
-           return -1
+           return console.error("Failed to setup Firebase SDK:", ii), null
```

#### 10. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5564-L5565` → after: `L53-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L53-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L53-L82) · [Before (L5564-L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5564-L5565)

```diff
-       handshake() {
-         var VV;
+       static async setupInternal() {
+         const ii = await Promise.all([Ui.e(340), Ui.e(339)]).then((() => Ui(43874))),
+           ui = await Promise.all([Ui.e(340), Ui.e(341)]).then((() => Ui(43903))),
+           Zi = await Promise.all([Ui.e(340), Ui.e(342)]).then((() => Ui(43907))),
+           Xi = ii.initializeApp({
+             ...vi,
+             measurementId: Ri.bloxdGa4MeasurementId
+           });
+         (0, Ri.setUpGtag)(), window.gtag("config", Ri.bloxdGa4MeasurementId), (0, Ri.markBloxdGa4Configured)(), (0, Wi.b)();
+         const Qi = ui.getAnalytics(Xi),
+           zi = {
+             portal: mi.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         ui.setUserProperties(Qi, zi);
+         const Yi = Zi.initializeAuth(Xi, {
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5567-L5586` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L84-L86) · [Before (L5567-L5586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5567-L5586)

```diff
-             v: 1,
-             encoding: "json",
-             client_id: this.clientId,
-             frame_id: this.frameId
-           },
-           FV = this.parseMajorMobileVersion();
-         (this.platform === hF.DESKTOP || FV >= 250) && (GV.sdk_version = this.sdkVersion), null === (VV = this.source) || void 0 === VV || VV.postMessage([Jl.HANDSHAKE, GV], this.sourceOrigin)
-       }
-       addOnReadyListener() {
-         this.eventBus.once(Ri.READY, (() => {
-           this.overrideConsoleLogging(), this.isReady = !0
-         }))
-       }
-       overrideConsoleLogging() {
-         if (this.configuration.disableConsoleLogOverride) return;
-         const VV = (VV, GV) => {
- ... (4 more removed lines; see GitHub link above)
+           [ei.d.GOOGLE]: di,
+           [ei.d.APPLE]: si,
+           [ei.d.MICROSOFT]: Oi
```

#### 12. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5588-L5616` → after: `L88-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L88-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L88-L107) · [Before (L5588-L5616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5588-L5616)

```diff
-         al.forEach((GV => {
-           ! function(VV, GV, FV) {
-             const kV = VV[GV],
-               iV = VV;
-             kV && (VV[GV] = function() {
-               const VV = [].slice.call(arguments),
-                 lV = "" + VV.join(" ");
-               FV(GV, lV), kV.apply(iV, VV)
-             })
-           }(console, GV, VV)
-         }))
-       }
-       handleClose(VV) {
-         ni.parse(VV)
-       }
-       handleHandshake() {}
- ... (13 more removed lines; see GitHub link above)
+         window.gtag("set", {
+           cookie_flags: "SameSite=None;Secure"
+         }), await new Promise((ii => {
+           const ui = Zi.onIdTokenChanged(Yi, (Ui => {
+             ui(), ii()
+           }))
+         }));
+         const Ti = async ii => {
+           const ui = Yi.currentUser;
+           return null !== ui && (await ui.getIdTokenResult(!1)).signInProvider === ei.m[ii] ? ui : null
+         }, qi = async ii => {
+           var ui;
+           const Ui = await Ti(ii);
+           if (null === Ui) return null;
+           const Ri = Ui.providerData.find((ui => ui.providerId === ei.m[ii]));
+           return null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.email) && void 0 !== ui ? ui : Ui.email
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5618-L5948` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L109-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L109-L110) · [Before (L5618-L5948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5618-L5948)

```diff
-           if (null == kV.nonce) return void console.error("Missing nonce", VV);
-           null === (FV = this.pendingCommands.get(kV.nonce)) || void 0 === FV || FV.resolve(kV), this.pendingCommands.delete(kV.nonce)
-         }
-       }
-       _getSearch() {
-         return "undefined" === typeof window ? "" : window.location.search
-       }
-     }
-     var rl, Zl = 1e9,
-       Wl = !0,
-       vl = "[DecimalError] ",
-       Sl = vl + "Invalid argument: ",
-       Pl = vl + "Exponent out of range: ",
-       Hl = Math.floor,
-       nl = Math.pow,
-       xl = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
- ... (315 more removed lines; see GitHub link above)
+           onIdTokenChanged(ii) {
+             Zi.onIdTokenChanged(Yi, ii)
```

#### 14. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5950-L6021` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L112-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L112-L127) · [Before (L5950-L6021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L5950-L6021)

```diff
-           if (XV[dV] += lV, XV[dV] != sl) break;
-           XV[dV--] = 0, lV = 1
-         }
-       for (kV = XV.length; 0 === XV[--kV];) XV.pop();
-       if (Wl && (VV.e > zl || VV.e < -zl)) throw Error(Pl + kf(VV));
-       return VV
-     }
- 
-     function df(VV, GV) {
-       var FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV = VV.constructor,
-         LV = MV.precision;
-       if (!VV.s || !GV.s) return GV.s ? GV.s = -GV.s : GV = new MV(VV), Wl ? If(GV, LV) : GV;
-       if (yV = VV.d, XV = GV.d, kV = GV.e, IV = VV.e, yV = yV.slice(), fV = IV - kV) {
-         for ((dV = fV < 0) ? (FV = yV, fV = -fV, KV = XV.length) : (FV = XV, kV = IV, KV = yV.length), fV > (iV = Math.max(Math.ceil(LV / 7), KV) + 2) && (fV = iV, FV.length = 1), FV.reverse(), iV = fV; iV--;) FV.push(0);
-         FV.reverse()
-       } else {
- ... (56 more removed lines; see GitHub link above)
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(ii) {
+             var ui;
+             const Ui = await Zi.signInWithPopup(Yi, ti[ii]);
+             return null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.user) && void 0 !== ui ? ui : null
+           }
+           async getCurrentUser(ii) {
+             return await Ti(ii)
+           }
+           async getCurrentUserEmail(ii) {
+             return await qi(ii)
+           }
+           async signOut(ii) {
+             null !== await this.getCurrentUser(ii) && await Zi.signOut(Yi)
```

#### 15. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6482-L6487` → after: `L130-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L130-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L130-L136) · [Before (L6482-L6487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6482-L6487)

```diff
-         return FV.set(VV, GV), this
-       };
-       var BG = function(VV, GV, FV) {
-         for (var kV = -1, iV = Object(VV), lV = FV(VV), fV = lV.length; fV--;) {
-           var KV = lV[++kV];
-           if (!1 === GV(iV[KV], KV, iV)) break
+         async function ri(ii, ui) {
+           const Ui = await Gi.appBridge.request(`${ii}.${ui}`, {});
+           if (null === Ui) return null;
+           const ei = "google" === ii ? Zi.GoogleAuthProvider.credential(Ui.idToken) : si.credential({
+             idToken: Ui.idToken
+           });
+           return (await Zi.signInWithCredential(Yi, ei)).user
```

#### 16. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6489-L6553` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L138-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L138-L140) · [Before (L6489-L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6489-L6553)

```diff
-         return VV
-       };
- 
-       function mG(VV, GV) {
-         return VV && BG(VV, GV, IF)
-       }
- 
-       function DG(VV, GV) {
-         for (var FV = 0, kV = (GV = HG(GV, VV) ? [GV] : rG(GV)).length; null != VV && FV < kV;) VV = VV[NG(GV[FV++])];
-         return FV && FV == kV ? VV : void 0
-       }
- 
-       function CG(VV, GV) {
-         return null != VV && GV in Object(VV)
-       }
- 
- ... (49 more removed lines; see GitHub link above)
+         class ki extends Di {
+           setUserProperties(ii) {
+             ui.setUserProperties(Qi, ii)
```

#### 17. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6555-L6639` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L142-L143) · [Before (L6555-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6555-L6639)

```diff
-           return !!cV && (dV || (dV = new cG), function(VV, GV, FV, kV, iV, lV) {
-             var fV = 2 & iV,
-               KV = IF(VV),
-               yV = KV.length,
-               IV = IF(GV),
-               dV = IV.length;
-             if (yV != dV && !fV) return !1;
-             for (var XV = yV; XV--;) {
-               var MV = KV[XV];
-               if (!(fV ? MV in GV : hV.call(GV, MV))) return !1
-             }
-             var LV = lV.get(VV);
-             if (LV && lV.get(GV)) return LV == GV;
-             var jV = !0;
-             lV.set(VV, GV), lV.set(GV, VV);
-             for (var RV = fV; ++XV < yV;) {
- ... (69 more removed lines; see GitHub link above)
+           onIdTokenChanged(ii) {
+             Zi.onIdTokenChanged(Yi, ii)
```

#### 18. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6641-L6646` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L145-L155) · [Before (L6641-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6641-L6646)

```diff
-         }(VV) : function(VV) {
-           return HG(VV) ? (GV = NG(VV), function(VV) {
-             return null == VV ? void 0 : VV[GV]
-           }) : function(VV) {
-             return function(GV) {
-               return DG(GV, VV)
+           canSignIn(ii) {
+             return null !== (0, Ii.e)(ii)
+           }
+           async signInWithPopup(ii) {
+             const ui = (0, Ii.e)(ii);
+             if (null === ui) return console.warn(`The app can't sign in with ${ii}; check canSignIn first`), null;
+             try {
+               return await ri(ui, "signIn")
+             } catch (Ui) {
+               if (Ui instanceof Pi.d && "timeout" === Ui.code) return null;
+               throw (0, Si.reportClientError)("login_failed", Ui, `app_${ui}`), Ui
```

#### 19. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6688-L6693` → after: `L158-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L158-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L158-L166) · [Before (L6688-L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6688-L6693)

```diff
-           if (MV) {
-             if (!WV(GV, (function(VV, GV) {
-                 if (!MV.has(GV) && (LV === VV || FV(LV, VV, kV, iV, lV))) return MV.add(GV)
-               }))) {
-               XV = !1;
-               break
+           async getCurrentUser(ii) {
+             const ui = await Ti(ii);
+             if (null !== ui) return ui;
+             const Ui = (0, Ii.e)(ii);
+             if (null === Ui) return null;
+             try {
+               return await ri(Ui, "getCurrentUser")
+             } catch (ei) {
+               return console.error(`Failed to get the current ${ii} user from the app:`, ei), null
```

#### 20. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6695-L6697` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L168-L176) · [Before (L6695-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6695-L6697)

```diff
-           } else if (LV !== jV && !FV(LV, jV, kV, iV, lV)) {
-             XV = !1;
-             break
+           }
+           async getCurrentUserEmail(ii) {
+             return await qi(ii)
+           }
+           async signOut(ii) {
+             const ui = (0, Ii.e)(ii);
+             null !== ui && Gi.appBridge.request(`${ui}.signOut`, {}).catch((ui => {
+               console.error(`Failed to sign out of ${ii} in the app:`, ui)
+             })), null !== await Ti(ii) && await Zi.signOut(Yi)
```

#### 21. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6700-L6815` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L179) · [Before (L6700-L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6700-L6815)

```diff
-         return lV.delete(VV), lV.delete(GV), XV
-       }
- 
-       function WG(VV, GV) {
-         var FV = VV.__data__;
-         return function(VV) {
-           var GV = typeof VV;
-           return "string" == GV || "number" == GV || "symbol" == GV || "boolean" == GV ? "__proto__" !== VV : null === VV
-         }(GV) ? FV["string" == typeof GV ? "string" : "hash"] : FV.map
-       }
- 
-       function vG(VV, GV) {
-         var FV = function(VV, GV) {
-           return null == VV ? void 0 : VV[GV]
-         }(VV, GV);
-         return JG(FV) ? FV : void 0
- ... (100 more removed lines; see GitHub link above)
+         return (0, li.isMobileApp)() ? (await Gi.appBridge.ready, new ki) : new gi
```

#### 22. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6817-L6867` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/214.js#L181) · [Before (L6817-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/214.js#L6817-L6867)

```diff
- 
-       function FF(VV) {
-         var GV = iF(VV) ? QV.call(VV) : "";
-         return GV == dV || "[object GeneratorFunction]" == GV
-       }
- 
-       function kF(VV) {
-         return "number" == typeof VV && VV > -1 && VV % 1 == 0 && VV <= kV
-       }
- 
-       function iF(VV) {
-         var GV = typeof VV;
-         return !!VV && ("object" == GV || "function" == GV)
-       }
- 
-       function lF(VV) {
- ... (35 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   10519: (VV, GV, FV) => {
+   10777: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => XV,
-       MsnSdkAdaptor: () => RV
+       BloxdDiscordActivitySdk: () => Ti
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L9-L96` → after: `L8-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L8-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L8-L49) · [Before (L9-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L9-L96)

```diff
-     var kV = FV(1835),
-       iV = FV(1526),
-       lV = FV(6499),
-       fV = FV(472),
-       KV = FV(2404);
-     const yV = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let IV = null;
- 
-     function dV() {
-       return IV ??= async function() {
-         await (0, iV.e)(yV, {}, !1);
-         for (let VV = 0; VV < 50 && !window.$msstart; VV++) await (0, fV.J)(100)
-       }(), IV
-     }
-     class XV {
-       constructor() {}
- ... (72 more removed lines; see GitHub link above)
+     var ei = Ui(10783),
+       Ri = Ui(771),
+       Wi = Ui(458),
+       mi = Ui(2365),
+       li = Ui(1771),
+       Gi = Ui(22),
+       Ii = Ui(1482),
+       vi = Ui(143),
+       Si = Ui(1470),
+       Pi = Ui(1521),
+       Di = Ui(3120);
+     const Zi = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L99-L108` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L52-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L52-L55) · [Before (L99-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L99-L108)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L110-L112` → after: `L57-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L57-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L57-L179) · [Before (L110-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L110-L112)

```diff
-     class RV extends kV.c {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     async function Qi() {
+       const ii = (0, li.b)(),
+         {
+           verb: ui,
+           title: Ui
+         } = await async function(ii) {
+           var ui;
+           const Ui = "Playing";
+           if ((0, Wi.C)(ii)) return {
+             verb: Ui,
+             title: "Bloxd"
+           };
+           const ei = (0, vi.t)(ii);
+           var Ri;
+           if (null !== ei) return {
+             verb: null !== (Ri = Xi[ii]) && void 0 !== Ri ? Ri : Zi[ei.type],
+ ... (107 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L115-L154` → after: `L182-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L182-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L182-L243) · [Before (L115-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L115-L154)

```diff
-         return await dV(), new RV
-       }
-       playVideoAd(VV, GV) {
-         this.playVideoOrRewarded("video", VV, VV)
-       }
-       playRewarded(VV, GV) {
-         this.playVideoOrRewarded("rewarded", VV, GV)
-       }
-       canShowBloxdAd(VV) {
-         for (const GV in jV)
-           if (VV.adId in jV[GV]) return !1;
-         return !0
-       }
-       async renderBanner(VV) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,lV.b)(VV)}: msn placement is already showing so not requesting`);
-         const GV = jV[VV.adType][VV.adId];
- ... (24 more removed lines; see GitHub link above)
+         console.log("Setting up Discord SDK with client id", Ii.c.discordClientID);
+         const ii = new ei.d(Ii.c.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let ui = !1;
+         setTimeout((() => {
+           ui || (console.warn("Discord SDK took too long to initialize"), (0, mi.reloadBloxd)())
+         }), 15e3), await ii.ready(), ui = !0;
+         const Ui = new Ti(ii);
+         return Ui.isMobilePlatform() ? (Ui.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           Ui.applyDiscordSafeAreaNotch()
+         }))) : await Ui.encourageHardwareAcceleration(), Ui
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L156-L161` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L245-L249) · [Before (L156-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L156-L161)

```diff
-         } else console.warn(`AD ${(0,lV.b)(VV)}: couldn't find an msn unit that fit screen size`)
-       }
-       async clearBanner(VV) {
-         null !== this.currentlyShowingBannerPlacement && (0, lV.b)(VV) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,lV.b)(VV)}: Attempting to clear msn banner ads for banner`, VV), await this.clearAllBannerAds())
-       }
-       async clearAllBannerAds() {
+         })).catch((ui => {
+           console.error(`Failed to update Discord activity rich presence with description="${ii}":`, ui)
+         }))
+       }
+       async invite(ii, ui) {
```

#### 8. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L163-L164` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L251) · [Before (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L163-L164)

```diff
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+           return await (0, di.f)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 9. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L166-L184` → after: `L253-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L253-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L253-L379) · [Before (L166-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L166-L184)

```diff
-           console.log("AD: Error while clearing all msn banner ads", VV)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-         }
-       }
-       playVideoOrRewarded(VV, GV, FV) {
-         const kV = GV => {
-           console.error(`AD: Error while playing MSN ${VV} ad: `, GV), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), FV()
-         };
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const FV = async () => {
-             try {
-               const FV = await window.$msstart.loadAdsAsync("rewarded" === VV),
-                 kV = await window.$msstart.showAdsAsync(FV.instanceId);
-               this.clearAllBannerAds(), await kV.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${VV} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), GV()
- ... (3 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", ei)
+         }
+         const {
+           success: Ui
+         } = await (0, di.f)("shareLink", this.discordSdk.commands.shareLink({
+           message: ui,
+           custom_id: null !== ii && void 0 !== ii ? ii : void 0
+         }));
+         return Ui ? "share_link" : "share_link_closed"
+       }
+       getLaunchCustomId() {
+         return this.discordSdk.customId
+       }
+       getCurrentChannelType() {
+         const {
+           channelId: ii,
+ ... (111 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L186-L216` → after: `L381-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L381-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/215.js#L381-L389) · [Before (L186-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/215.js#L186-L216)

```diff
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), FV()
-         } else kV(`AD: Can't play MSN ${VV} ad because sdk is not loaded`)
-       }
-     }
- 
-     function eV(VV) {
-       let GV, FV;
-       switch (VV.placement) {
-         case "top":
-           GV = (window.innerWidth - VV.width) / 2, FV = MV;
-           break;
-         case "right":
-           GV = window.innerWidth - VV.width - MV, FV = window.innerHeight / 2 - VV.height / 2 - 10;
-           break;
- ... (15 more removed lines; see GitHub link above)
+         Gi.c.set({
+           notchSize: {
+             top: ui("top", window.innerHeight),
+             right: Math.max(ui("right", window.innerWidth), 7),
+             bottom: 0,
+             left: ui("left", window.innerWidth)
+           }
+         })
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   10521: (VV, GV, FV) => {
+   10783: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => NW,
+       g: () => ie,
+       k: () => Ym,
+       l: () => pU
+     });
+     var ei = {};
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L13-L32) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => lV
+       b: () => ce,
+       g: () => xe,
+       f: () => Fe,
+       j: () => ke,
+       l: () => re,
+       o: () => SR,
+       v: () => He,
+       r: () => Ee,
+       x: () => ZR,
+       y: () => WR,
+       z: () => DR,
+       C: () => je,
+       G: () => ne,
+       I: () => lR,
+       J: () => vR,
+       L: () => PR,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L33` → after: `L34-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L34-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L34-L108) · [Before (L8-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L8-L33)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
-     class lV extends kV.c {
-       constructor(VV) {
-         super(), this.setOnEndCb = VV, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let VV;
-         let GV;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: FV => {
-             const kV = () => {
-               GV && (window.adCompleteSoResume(), GV = !1), VV && (VV(), VV = null)
-             };
-             switch (FV.name) {
- ... (10 more removed lines; see GitHub link above)
+     var Ri = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
+ 
+     function Wi(ii) {
+       return ii && ii.__esModule && Object.prototype.hasOwnProperty.call(ii, "default") ? ii.default : ii
+     }
+     var mi, li = {
+       exports: {}
+     };
+     var Gi, Ii, vi = (mi || (mi = 1, function(ii) {
+         var ui = Object.prototype.hasOwnProperty,
+           Ui = "~";
+ 
+         function ei() {}
+ 
+         function Ri(ii, ui, Ui) {
+           this.fn = ii, this.context = ui, this.once = Ui || !1
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L35-L37` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L110-L111) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L35-L37)

```diff
-               case "SDK_GDPR_TRACKING":
-               case "SDK_GDPR_TARGETING":
-               default:
+               case 2:
+                 vi[Ii].fn.call(vi[Ii].context, ui);
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L39-L40` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L113-L114) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L39-L40)

```diff
-               case "AD_ERROR":
-                 console.error("Gamedis AD_ERROR fired"), kV();
+               case 3:
+                 vi[Ii].fn.call(vi[Ii].context, ui, ei);
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L42-L43` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L116-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L116-L117) · [Before (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L42-L43)

```diff
-               case "AD_IS_ALREADY_RUNNING":
-                 console.error("Gamedis AD_IS_ALREADY_RUNNING fired"), kV();
+               case 4:
+                 vi[Ii].fn.call(vi[Ii].context, ui, ei, Ri);
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L45-L46` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L119-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L119-L122) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L45-L46)

```diff
-               case "DISPLAYAD_ERROR":
-                 console.error("Gamedis DISPLAYAD_ERROR fired"), console.error(FV)
+               default:
+                 if (!Gi)
+                   for (Pi = 1, Gi = new Array(Si - 1); Pi < Si; Pi++) Gi[Pi - 1] = arguments[Pi];
+                 vi[Ii].fn.apply(vi[Ii].context, Gi)
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L49-L52` → after: `L125-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L125-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L125-L616) · [Before (L49-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L49-L52)

```diff
-         }, await (0, iV.e)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new lV((GV => {
-           VV = GV
+           return !0
+         }, li.prototype.on = function(ii, ui, Ui) {
+           return Wi(this, ii, ui, Ui, !1)
+         }, li.prototype.once = function(ii, ui, Ui) {
+           return Wi(this, ii, ui, Ui, !0)
+         }, li.prototype.removeListener = function(ii, ui, ei, Ri) {
+           var Wi = Ui ? Ui + ii : ii;
+           if (!this._events[Wi]) return this;
+           if (!ui) return mi(this, Wi), this;
+           var li = this._events[Wi];
+           if (li.fn) li.fn !== ui || Ri && !li.once || ei && li.context !== ei || mi(this, Wi);
+           else {
+             for (var Gi = 0, Ii = [], vi = li.length; Gi < vi; Gi++)(li[Gi].fn !== ui || Ri && !li[Gi].once || ei && li[Gi].context !== ei) && Ii.push(li[Gi]);
+             Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
+           }
+           return this
+ ... (476 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L55-L56` → after: `L619-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L619-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L619-L1136) · [Before (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L55-L56)

```diff
-       playVideoAd(VV, GV) {
-         this.setOnEndCb(VV), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       refinement(ii, ui) {
+         return this._refinement(((Ui, ei) => !!ii(Ui) || (ei.addIssue("function" === typeof ui ? ui(Ui, ei) : ui), !1)))
+       }
+       _refinement(ii) {
+         return new yu({
+           schema: this,
+           typeName: Bu.ZodEffects,
+           effect: {
+             type: "refinement",
+             refinement: ii
+           }
+         })
+       }
+       superRefine(ii) {
+         return this._refinement(ii)
+       }
+ ... (502 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L58-L59` → after: `L1138-L1612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L1138-L1612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L1138-L1612) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+     }
+ 
+     function Wu(ii, ui) {
+       const Ui = (ii.toString().split(".")[1] || "").length,
+         ei = (ui.toString().split(".")[1] || "").length,
+         Ri = Ui > ei ? Ui : ei;
+       return parseInt(ii.toFixed(Ri).replace(".", "")) % parseInt(ui.toFixed(Ri).replace(".", "")) / Math.pow(10, Ri)
+     }
+     Ru.create = ii => {
+       var ui;
+       return new Ru({
+         checks: [],
+         typeName: Bu.ZodString,
+         coerce: null !== (ui = null === ii || void 0 === ii ? void 0 : ii.coerce) && void 0 !== ui && ui,
+         ...Ki(ii)
+       })
+ ... (459 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L61-L64` → after: `L1614-L2162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR1614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L1614-L2162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/216.js#L1614-L2162) · [Before (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/216.js#L61-L64)

```diff
-       renderBanner(VV) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(VV.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, VV.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: VV.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((VV => console.info(VV)))) : console.error("window.gdsdk.AdType.Display is undefined")
+     }
+     Du.create = ii => new Du({
+       typeName: Bu.ZodAny,
+       ...Ki(ii)
+     });
+     class Zu extends ci {
+       constructor() {
+         super(...arguments), this._unknown = !0
+       }
+       _parse(ii) {
+         return qi(ii.data)
+       }
+     }
+     Zu.create = ii => new Zu({
+       typeName: Bu.ZodUnknown,
+       ...Ki(ii)
+ ... (533 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   10528: (VV, GV, FV) => {
+   10787: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => lV
+       BloxdMsnAccountSdk: () => Si,
+       MsnSdkAdaptor: () => Xi
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L10` → after: `L9-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L9-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L9-L110) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L8-L10)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
-     class lV extends kV.c {
+     var ei = Ui(1764),
+       Ri = Ui(1442),
+       Wi = Ui(6790),
+       mi = Ui(458),
+       li = Ui(2356);
+     const Gi = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let Ii = null;
+ 
+     function vi() {
+       return Ii ??= async function() {
+         await (0, Ri.b)(Gi, {}, !1);
+         for (let ii = 0; ii < 50 && !window.$msstart; ii++) await (0, mi.I)(100)
+       }(), Ii
+     }
+     class Si {
+       constructor() {}
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L12-L24` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L112) · [Before (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L12-L24)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const VV = document.getElementsByClassName("ads-popup");
-         for (const GV of VV) GV instanceof HTMLElement && (GV.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L27` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L115) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L27)

```diff
-         return await (0, iV.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, iV.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new lV
+         return await vi(), new Xi
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L30-L31` → after: `L118-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L118-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L118-L186) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L30-L31)

```diff
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+         this.playVideoOrRewarded("video", ii, ii)
+       }
+       playRewarded(ii, ui) {
+         this.playVideoOrRewarded("rewarded", ii, ui)
+       }
+       canShowBloxdAd(ii) {
+         for (const ui in Zi)
+           if (ii.adId in Zi[ui]) return !1;
+         return !0
+       }
+       async renderBanner(ii) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Wi.e)(ii)}: msn placement is already showing so not requesting`);
+         const ui = Zi[ii.adType][ii.adId];
+         if ((0, mi.C)(ui)) return void console.warn(`AD ${(0,Wi.e)(ii)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const Ui = [];
+         for (const ei of ui)
+ ... (53 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L33-L53` → after: `L188-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L188-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/217.js#L188-L216) · [Before (L33-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/217.js#L33-L53)

```diff
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), VV()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
-       }
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
- ... (5 more removed lines; see GitHub link above)
+           }), Ui()
+         } else ei(`AD: Can't play MSN ${ii} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function Qi(ii) {
+       let ui, Ui;
+       switch (ii.placement) {
+         case "top":
+           ui = (window.innerWidth - ii.width) / 2, Ui = Pi;
+           break;
+         case "right":
+           ui = window.innerWidth - ii.width - Pi, Ui = window.innerHeight / 2 - ii.height / 2 - 10;
+           break;
+         case "left":
+           ui = Pi, Ui = window.innerHeight / 2 - ii.height / 2 - 10
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   10536: (VV, GV, FV) => {
+   10793: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L6)

```diff
-       AdMobSdkAdaptor: () => UV
+       GameDistributionSdkAdaptor: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L31` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L8-L12) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L8-L31)

```diff
-     var kV = FV(1835),
-       iV = FV(21),
-       lV = FV(7234),
-       fV = FV(2366),
-       KV = FV(2394),
-       yV = FV(940),
-       IV = FV(10541),
-       dV = FV(2005),
-       XV = FV(2013),
-       MV = FV(2008);
- 
-     function LV(VV, GV, FV) {
-       try {
-         (0, XV.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: VV,
- ... (8 more removed lines; see GitHub link above)
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     class Wi extends ei.b {
+       constructor(ii) {
+         super(), this.setOnEndCb = ii, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L33-L195` → after: `L14-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L14-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L14-L52) · [Before (L33-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L33-L195)

```diff
-     }
-     const jV = new Set(["busy", "unsupported", "notInApp"]);
-     const RV = [];
-     let eV = !1;
- 
-     function gV(VV) {
-       const GV = RV.find((GV => GV.requestName === VV));
-       void 0 === GV || GV.opened || (GV.opened = !0, LV("app_ad_opened", performance.now() - GV.requestedAtMs))
-     }
- 
-     function YV(VV, GV, FV, kV, iV) {
-       const lV = performance.now();
-       queueMicrotask((() => {
-         ! function(VV, GV, FV, kV, iV, lV) {
-           LV("app_ad_requested", FV, VV), eV || (eV = !0, (0, fV.observeAppRequestProgress)(gV));
-           const yV = {
- ... (147 more removed lines; see GitHub link above)
+       static async setup() {
+         let ii;
+         let ui;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Ui => {
+             const ei = () => {
+               ui && (window.adCompleteSoResume(), ui = !1), ii && (ii(), ii = null)
+             };
+             switch (Ui.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), ui = !1, ii ? (ii(), ii = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L198-L200` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L55-L56) · [Before (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L198-L200)

```diff
-       static async setup() {
-         const VV = "mobileIos" === oV.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${VV}`), new UV(VV)
+       playVideoAd(ii, ui) {
+         this.setOnEndCb(ii), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L202-L273` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L58-L59) · [Before (L202-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L202-L273)

```diff
-       muteGameDuring(VV) {
-         return this.fullScreenAdsInFlight++, iV.e.set({
-           soundOnFromAd: !1
-         }), VV.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (iV.e.set({
-             soundOnFromAd: !0
-           }), lV.b.recoverAudio())
-         }))
-       }
-       playRewarded(VV, GV) {
-         const FV = this.adUnitIds.rewarded,
-           kV = fV.appBridge.request("ads.showRewarded", {
-             placementId: FV
-           });
-         YV("rewarded", "ads.showRewarded", kV, this.muteGameDuring(kV).then((FV => {
-           let {
- ... (56 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L276-L326` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/218.js#L62-L64) · [Before (L276-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/218.js#L276-L326)

```diff
-         var GV;
-         const FV = (0, OV.b)(VV),
-           kV = this.adUnitIds.banners[FV];
-         if (void 0 === kV) return;
-         const iV = document.getElementById(VV.divId);
-         if (!iV) return console.warn(`AD ${FV}: AdMob renderBanner called but div ${VV.divId} is not in DOM`), void this.clearKeptBanner(VV);
-         const lV = iV.getBoundingClientRect(),
-           KV = window.innerWidth,
-           yV = window.innerHeight;
-         if (0 === KV || 0 === yV) return console.warn(`AD ${FV}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(VV);
-         const IV = (0, aV.f)(VV.alias, lV.width, lV.height);
-         if (0 === IV.length) {
-           console.log(`AD ${FV}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${lV.width}x${lV.height} slot`);
-           const VV = this.bannerPlacementByBloxdId.get(FV);
-           return void(void 0 !== VV && this.dropBanner(FV, VV))
-         }
- ... (35 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ii.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ii.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: ii.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ii => console.info(ii)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   10553: (VV, GV, FV) => {
+   10798: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => lV
+       CoolMathGamesSdkAdaptor: () => Wi
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/219.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/219.js#L8-L10)

```diff
-     var kV = FV(1835),
-       iV = FV(1526);
-     class lV extends kV.c {
+     var ei = Ui(1764),
+       Ri = Ui(1442);
+     class Wi extends ei.b {
```
